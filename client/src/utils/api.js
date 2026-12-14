// client/src/utils/api.js - Authenticated API Client & Razorpay Checkout Helper

export function getGuestId() {
  let id = localStorage.getItem('veyqora_guest_id');
  if (!id) {
    id = `guest_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 8)}`;
    localStorage.setItem('veyqora_guest_id', id);
  }
  return id;
}

export function getAuthToken() {
  return localStorage.getItem('veyqora_auth_token') || '';
}

export function setAuthToken(token) {
  if (token) {
    localStorage.setItem('veyqora_auth_token', token);
  } else {
    localStorage.removeItem('veyqora_auth_token');
  }
}

export function getAuthHeaders(extra = {}) {
  const token = getAuthToken();
  const headers = {
    'X-Guest-Id': getGuestId(),
    ...extra,
  };
  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }
  return headers;
}

export async function apiFetch(url, options = {}) {
  const headers = getAuthHeaders(options.headers || {});
  return fetch(url, {
    ...options,
    headers,
  });
}

/**
 * Initiates a real Razorpay Checkout flow (or returns a sandbox confirmation object
 * when RAZORPAY_KEY_ID is not configured on the backend).
 */
export async function initiateCheckoutOrder({
  packId = null,
  isSubscription = false,
  billingCycle = 'monthly',
  user = null,
  onSuccess,
  onSandboxOrder,
  onError,
}) {
  try {
    const res = await apiFetch('/api/tokens/razorpay/create-order', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ packId, isSubscription, billingCycle }),
    });
    const order = await res.json();
    if (!res.ok || !order.success) {
      throw new Error(order.error || 'Unable to initiate payment order.');
    }

    if (order.mode === 'live' && order.keyId) {
      if (typeof window === 'undefined' || !window.Razorpay) {
        throw new Error('Razorpay Checkout SDK is still loading. Please try again in a moment.');
      }

      const rzp = new window.Razorpay({
        key: order.keyId,
        amount: order.amount,
        currency: order.currency || 'INR',
        name: 'Veyqora AI Studio',
        description: order.plan,
        order_id: order.orderId,
        prefill: {
          name: user?.name || '',
          email: user?.email || '',
        },
        theme: { color: '#4F46E5' },
        handler: async (response) => {
          try {
            const verifyRes = await apiFetch('/api/tokens/razorpay/verify', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({
                razorpay_order_id: response.razorpay_order_id,
                razorpay_payment_id: response.razorpay_payment_id,
                razorpay_signature: response.razorpay_signature,
              }),
            });
            const verified = await verifyRes.json();
            if (!verifyRes.ok || !verified.success) {
              throw new Error(verified.error || 'Payment verification failed.');
            }
            if (onSuccess) onSuccess(verified);
          } catch (err) {
            if (onError) onError(err.message);
          }
        },
        modal: {
          ondismiss: () => {
            if (onError) onError('Payment cancelled by user.');
          },
        },
      });
      rzp.open();
      return;
    }

    // Sandbox / Dev Mode (requires explicit server-tracked order verification)
    if (onSandboxOrder) {
      onSandboxOrder(order);
    } else {
      const verifyRes = await apiFetch('/api/tokens/razorpay/verify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          orderId: order.orderId,
          paymentId: `pay_sandbox_${Date.now()}`,
        }),
      });
      const verified = await verifyRes.json();
      if (!verifyRes.ok || !verified.success) {
        throw new Error(verified.error || 'Sandbox verification failed.');
      }
      if (onSuccess) onSuccess(verified);
    }
  } catch (err) {
    if (onError) onError(err.message || 'Checkout failed.');
  }
}
