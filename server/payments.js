// server/payments.js - Production Razorpay Orders API, HMAC Signature Verification & Order Ledger
import crypto from 'crypto';
import fs from 'fs-extra';
import path from 'path';
import { fileURLToPath } from 'url';
import { TOP_UP_PACKS, PRO_SUBSCRIPTION, applyTopUp, applySubscription } from './tokensManager.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ORDERS_LEDGER_FILE = path.join(__dirname, 'data', 'payment_orders.json');

fs.ensureDirSync(path.dirname(ORDERS_LEDGER_FILE));

function loadLedger() {
  try {
    if (fs.existsSync(ORDERS_LEDGER_FILE)) {
      const data = fs.readJsonSync(ORDERS_LEDGER_FILE);
      if (data && typeof data === 'object') return data;
    }
  } catch (err) {
    console.warn('[Payments] Could not read payment_orders.json:', err.message);
  }
  return { orders: {}, verifiedPaymentIds: {} };
}

function saveLedger(ledger) {
  fs.ensureDirSync(path.dirname(ORDERS_LEDGER_FILE));
  fs.writeJsonSync(ORDERS_LEDGER_FILE, ledger, { spaces: 2 });
}

export function getPaymentGatewayConfig() {
  const keyId = (process.env.RAZORPAY_KEY_ID || '').trim();
  const keySecret = (process.env.RAZORPAY_KEY_SECRET || '').trim();
  const isLiveConfigured = Boolean(keyId && keySecret);
  const sandboxAllowed =
    process.env.NODE_ENV !== 'production' ||
    String(process.env.ALLOW_SANDBOX_PAYMENTS || '').toLowerCase() === 'true';

  return {
    provider: 'razorpay',
    keyId: isLiveConfigured ? keyId : null,
    mode: isLiveConfigured ? 'live' : 'sandbox',
    isLiveConfigured,
    sandboxAllowed,
    currency: 'INR',
  };
}

export async function createCheckoutOrder({ packId, isSubscription = false, billingCycle = 'monthly', userId = 'default' }) {
  const cfg = getPaymentGatewayConfig();
  if (!cfg.isLiveConfigured && !cfg.sandboxAllowed) {
    const err = new Error('Live payment gateway is not configured on the server. Set RAZORPAY_KEY_ID and RAZORPAY_KEY_SECRET.');
    err.statusCode = 503;
    throw err;
  }

  let amountInr = 0;
  let planName = '';
  let tokensGranted = 0;
  let resolvedPackId = packId || 'topup_49';
  let resolvedCycle = billingCycle === 'yearly' ? 'yearly' : 'monthly';

  if (isSubscription) {
    if (resolvedCycle === 'yearly') {
      amountInr = 7668; // 639 * 12 (20% annual discount)
      planName = 'Pro Builder Annual Subscription (20% Off)';
      tokensGranted = 120000;
    } else {
      amountInr = PRO_SUBSCRIPTION.price;
      planName = PRO_SUBSCRIPTION.name;
      tokensGranted = PRO_SUBSCRIPTION.tokens;
    }
  } else {
    const pack = TOP_UP_PACKS.find(p => p.id === resolvedPackId);
    if (!pack) {
      const err = new Error(`Invalid top-up pack "${packId}".`);
      err.statusCode = 400;
      throw err;
    }
    amountInr = pack.price;
    planName = pack.name;
    tokensGranted = pack.tokens;
  }

  const amountPaise = amountInr * 100;
  const receipt = `vq_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`;

  let orderId = '';
  let mode = cfg.mode;

  if (cfg.isLiveConfigured) {
    const basicAuth = Buffer.from(`${cfg.keyId}:${process.env.RAZORPAY_KEY_SECRET.trim()}`).toString('base64');
    const rzpRes = await fetch('https://api.razorpay.com/v1/orders', {
      method: 'POST',
      headers: {
        'Authorization': `Basic ${basicAuth}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        amount: amountPaise,
        currency: 'INR',
        receipt,
        notes: {
          userId,
          isSubscription: String(!!isSubscription),
          packId: isSubscription ? `pro_${resolvedCycle}` : resolvedPackId,
          tokensGranted: String(tokensGranted),
        },
      }),
    });

    if (!rzpRes.ok) {
      const errBody = await rzpRes.json().catch(() => ({}));
      const err = new Error(errBody?.error?.description || 'Failed to create Razorpay order.');
      err.statusCode = 502;
      throw err;
    }
    const rzpOrder = await rzpRes.json();
    orderId = rzpOrder.id;
  } else {
    orderId = `order_sandbox_${Date.now()}_${Math.random().toString(36).substring(2, 6)}`;
    mode = 'sandbox';
  }

  const ledger = loadLedger();
  ledger.orders[orderId] = {
    orderId,
    receipt,
    userId,
    isSubscription: !!isSubscription,
    billingCycle: resolvedCycle,
    packId: isSubscription ? `pro_${resolvedCycle}` : resolvedPackId,
    planName,
    amountInr,
    amountPaise,
    tokensGranted,
    currency: 'INR',
    mode,
    status: 'created',
    createdAt: new Date().toISOString(),
  };
  saveLedger(ledger);

  return {
    success: true,
    orderId,
    receipt,
    keyId: cfg.keyId,
    mode,
    amount: amountPaise,
    amountInr,
    currency: 'INR',
    plan: planName,
    tokensGranted,
    gateway: 'Razorpay',
  };
}

export function verifyAndFulfillOrder({ orderId, paymentId, signature, userId = 'default' }) {
  const cfg = getPaymentGatewayConfig();
  const ledger = loadLedger();
  const order = ledger.orders[orderId];

  if (!order) {
    const err = new Error('Order not found or expired.');
    err.statusCode = 404;
    throw err;
  }

  if (order.userId !== userId && order.userId !== 'default' && userId !== 'default') {
    const err = new Error('Order ownership mismatch.');
    err.statusCode = 403;
    throw err;
  }

  if (order.status === 'paid') {
    const err = new Error('This order has already been fulfilled.');
    err.statusCode = 409;
    throw err;
  }

  const cleanPaymentId = (paymentId || '').trim();
  if (!cleanPaymentId) {
    const err = new Error('Valid paymentId is required.');
    err.statusCode = 400;
    throw err;
  }

  if (ledger.verifiedPaymentIds[cleanPaymentId]) {
    const err = new Error('Duplicate paymentId detected.');
    err.statusCode = 409;
    throw err;
  }

  if (order.mode === 'live') {
    if (!cfg.isLiveConfigured || !signature) {
      const err = new Error('Missing Razorpay payment signature.');
      err.statusCode = 400;
      throw err;
    }
    const expectedSig = crypto
      .createHmac('sha256', process.env.RAZORPAY_KEY_SECRET.trim())
      .update(`${orderId}|${cleanPaymentId}`)
      .digest('hex');

    const sigBuf = Buffer.from(String(signature).trim(), 'utf8');
    const expBuf = Buffer.from(expectedSig, 'utf8');
    if (sigBuf.length !== expBuf.length || !crypto.timingSafeEqual(sigBuf, expBuf)) {
      const err = new Error('Invalid Razorpay cryptographic signature. Payment rejected.');
      err.statusCode = 400;
      throw err;
    }
  } else if (!cfg.sandboxAllowed) {
    const err = new Error('Sandbox payment verification is disabled in production.');
    err.statusCode = 403;
    throw err;
  }

  // Credit tokens via authoritative vault manager
  let vaultResult;
  if (order.isSubscription) {
    vaultResult = applySubscription(cleanPaymentId, userId, {
      tokensOverride: order.tokensGranted,
      amountInrOverride: order.amountInr,
      planNameOverride: order.planName,
    });
  } else {
    vaultResult = applyTopUp(order.packId, cleanPaymentId, userId);
  }

  order.status = 'paid';
  order.paymentId = cleanPaymentId;
  order.paidAt = new Date().toISOString();
  ledger.verifiedPaymentIds[cleanPaymentId] = { orderId, userId, paidAt: order.paidAt };
  saveLedger(ledger);

  return {
    ...vaultResult,
    orderId,
    paymentId: cleanPaymentId,
    receipt: order.receipt,
    mode: order.mode,
    invoiceAmountInr: order.amountInr,
  };
}

export function verifyWebhookSignature(rawBodyString, signatureHeader) {
  const secret = (process.env.RAZORPAY_WEBHOOK_SECRET || '').trim();
  if (!secret || !signatureHeader) return false;
  const expected = crypto.createHmac('sha256', secret).update(rawBodyString).digest('hex');
  const sigBuf = Buffer.from(String(signatureHeader).trim(), 'utf8');
  const expBuf = Buffer.from(expected, 'utf8');
  if (sigBuf.length !== expBuf.length) return false;
  return crypto.timingSafeEqual(sigBuf, expBuf);
}

export function getOrdersForUser(userId = 'default') {
  const ledger = loadLedger();
  return Object.values(ledger.orders)
    .filter(o => o.userId === userId)
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
}
