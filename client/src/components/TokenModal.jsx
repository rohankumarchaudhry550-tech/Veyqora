import React, { useState, useEffect } from 'react';
import { 
  X, Zap, Shield, Sparkles, Check, ArrowRight, RefreshCw, 
  CreditCard, IndianRupee, AlertCircle, Cpu, Download, HelpCircle,
  Clock, Calendar, CheckCircle2, Lock, Flame, GitBranch, Package, Eye
} from 'lucide-react';
import { apiFetch, initiateCheckoutOrder } from '../utils/api';

export default function TokenModal({ 
  isOpen, 
  onClose, 
  tokens = 100, 
  maxTokens = 100, 
  onRefill,
  onTokenUpdate,
  user = null
}) {
  const [sandboxOrder, setSandboxOrder] = useState(null);
  const [isProcessingPayment, setIsProcessingPayment] = useState(false);
  const [paymentToast, setPaymentToast] = useState(null);
  const [paymentError, setPaymentError] = useState(null);
  const [vaultData, setVaultData] = useState(null);
  const [countdown, setCountdown] = useState({ hours: 23, minutes: 59, seconds: 59 });
  const [activeTab, setActiveTab] = useState('topup'); // 'topup' | 'subscription' | 'rates'

  // Fetch live token vault balance and 24-hr countdown from server
  const fetchVaultBalance = async () => {
    try {
      const res = await apiFetch('/api/tokens/balance');
      const data = await res.json();
      if (data.success) {
        setVaultData(data);
      }
    } catch (e) {
      console.warn('Could not fetch vault balance:', e);
    }
  };

  useEffect(() => {
    if (isOpen) {
      fetchVaultBalance();
    }
  }, [isOpen, tokens]);

  // Live 24-Hour Countdown Timer for Next Daily Free Refill
  useEffect(() => {
    if (!isOpen) return;
    const timer = setInterval(() => {
      if (vaultData?.nextRefillTime) {
        const diff = Math.max(0, vaultData.nextRefillTime - Date.now());
        const hours = Math.floor(diff / (1000 * 60 * 60));
        const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((diff % (1000 * 60)) / 1000);
        setCountdown({ hours, minutes, seconds });

        // If countdown hit 0 and user is within 5 days, auto refresh
        if (diff === 0 && vaultData.currentDay < 5) {
          fetchVaultBalance();
          if (onRefill) onRefill();
        }
      }
    }, 1000);

    return () => clearInterval(timer);
  }, [isOpen, vaultData?.nextRefillTime]);

  if (!isOpen) return null;

  const currentTokens = typeof vaultData?.tokens === 'number' ? vaultData.tokens : tokens;
  const currentMax = typeof vaultData?.maxTokens === 'number' ? vaultData.maxTokens : maxTokens;
  const currentDay = vaultData?.currentDay || 1;
  const totalFreeDays = vaultData?.totalFreeDays || 5;
  const isExhausted = currentTokens <= 0;
  const percentage = Math.min(100, Math.max(0, (currentTokens / currentMax) * 100));

  // Top Up Packs (₹49 -> 300 to ₹799 -> 10,000)
  const topUpPacks = [
    { id: 'topup_49', price: 49, tokens: 300, name: 'Starter Boost', badge: 'Entry Level', rate: '₹0.16/token' },
    { id: 'topup_99', price: 99, tokens: 750, name: 'Creator Pack', badge: '2.5x Value', rate: '₹0.13/token' },
    { id: 'topup_199', price: 199, tokens: 1800, name: 'Pro Builder Pack', badge: 'Most Popular', rate: '₹0.11/token', highlight: true },
    { id: 'topup_399', price: 399, tokens: 4500, name: 'Studio Power Pack', badge: 'Power User', rate: '₹0.08/token' },
    { id: 'topup_799', price: 799, tokens: 10000, name: 'Ultimate 10K Pack', badge: 'Best Value', rate: '₹0.07/token', bestValue: true },
  ];

  // Dynamic Task Cost Structure
  const taskEconomics = [
    { task: 'Prompt Edit / Tweak', tokens: 5, desc: 'Color, text, or single item modification', icon: Sparkles, color: 'text-purple-600', bg: 'bg-purple-50' },
    { task: 'Standard App Build', tokens: 10, desc: 'Full 4-Agent Mesh dynamic synthesis', icon: Cpu, color: 'text-indigo-600', bg: 'bg-indigo-50' },
    { task: 'Complex / Large App', tokens: 15, desc: 'Multi-screen architecture & deep state', icon: Flame, color: 'text-orange-600', bg: 'bg-orange-50' },
    { task: 'GitHub Repository Push', tokens: 15, desc: 'Automated Git commit, tree & repo push', icon: GitBranch, color: 'text-slate-800', bg: 'bg-slate-100' },
    { task: 'Headless Gradle APK Build', tokens: 25, desc: 'Compilation of Android 15 APK binary', icon: Package, color: 'text-emerald-600', bg: 'bg-emerald-50' },
    { task: 'AI 4K Image Asset', tokens: 8, desc: 'Commercial photorealistic banner or product', icon: Eye, color: 'text-blue-600', bg: 'bg-blue-50' },
    { task: 'Multi-Agent QA Code Audit', tokens: 12, desc: 'Comprehensive linter & security test suite', icon: Shield, color: 'text-teal-600', bg: 'bg-teal-50' },
    { task: 'Full Source ZIP Export', tokens: 5, desc: 'Flutter + Express backend bundle packaging', icon: Download, color: 'text-cyan-600', bg: 'bg-cyan-50' },
  ];

  const handlePaymentSuccess = (data) => {
    setVaultData(prev => ({
      ...prev,
      tokens: data.tokens,
      maxTokens: Math.max(prev?.maxTokens || 100, data.tokens),
      tier: data.tier || prev?.tier,
    }));
    if (onTokenUpdate) onTokenUpdate(data.tokens);
    localStorage.setItem('veyqora_tokens', data.tokens.toString());
    setSandboxOrder(null);
    setPaymentError(null);
    setPaymentToast(data.message || `Payment Verified! Balance updated to ${data.tokens.toLocaleString()} tokens.`);
    setTimeout(() => setPaymentToast(null), 5000);
  };

  // Handle Top-Up Purchase via Razorpay Checkout (Live or Tracked Sandbox)
  const handleBuyTopUp = async (pack) => {
    setIsProcessingPayment(true);
    setPaymentError(null);
    await initiateCheckoutOrder({
      packId: pack.id,
      isSubscription: false,
      user,
      onSuccess: (verified) => {
        setIsProcessingPayment(false);
        handlePaymentSuccess(verified);
      },
      onSandboxOrder: (order) => {
        setIsProcessingPayment(false);
        setSandboxOrder(order);
      },
      onError: (msg) => {
        setIsProcessingPayment(false);
        setPaymentError(msg);
      },
    });
  };

  // Handle Pro Subscription (₹799/month -> 10,000 tokens)
  const handleSubscribePro = async () => {
    setIsProcessingPayment(true);
    setPaymentError(null);
    await initiateCheckoutOrder({
      isSubscription: true,
      billingCycle: 'monthly',
      user,
      onSuccess: (verified) => {
        setIsProcessingPayment(false);
        handlePaymentSuccess(verified);
      },
      onSandboxOrder: (order) => {
        setIsProcessingPayment(false);
        setSandboxOrder(order);
      },
      onError: (msg) => {
        setIsProcessingPayment(false);
        setPaymentError(msg);
      },
    });
  };

  const handleConfirmSandboxOrder = async () => {
    if (!sandboxOrder) return;
    setIsProcessingPayment(true);
    setPaymentError(null);
    try {
      const res = await apiFetch('/api/tokens/razorpay/verify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          orderId: sandboxOrder.orderId,
          paymentId: `pay_sandbox_${Date.now()}`,
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.error || 'Verification failed.');
      }
      handlePaymentSuccess(data);
    } catch (err) {
      setPaymentError(err.message);
    } finally {
      setIsProcessingPayment(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-900/60 backdrop-blur-sm animate-fade-in select-none">
      <div 
        className="w-full max-w-3xl bg-white rounded-3xl border border-slate-200/90 shadow-2xl overflow-hidden flex flex-col max-h-[94vh] animate-scale-up"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header with Title and User Tier */}
        <div className="p-4 sm:p-6 border-b border-slate-100 flex items-center justify-between bg-gradient-to-r from-amber-50/70 via-indigo-50/40 to-white">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-amber-400 to-amber-600 text-white flex items-center justify-center shadow-md shadow-amber-500/20 shrink-0">
              <Zap size={22} className="fill-white" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-base sm:text-lg font-black text-slate-900 tracking-tight">Veyqora Token Vault</h3>
                <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase tracking-wide border ${
                  vaultData?.tier === 'pro' 
                    ? 'bg-purple-100 text-purple-800 border-purple-200' 
                    : isExhausted 
                    ? 'bg-rose-100 text-rose-700 border-rose-200 animate-pulse'
                    : 'bg-amber-100 text-amber-800 border-amber-200'
                }`}>
                  {vaultData?.tier === 'pro' ? 'PRO BUILDER' : isExhausted ? 'TOKENS EXHAUSTED' : `FREE TRIAL • DAY ${currentDay}/${totalFreeDays}`}
                </span>
              </div>
              <p className="text-xs text-slate-500">Autonomous synthesis balance, daily 24h refills & top-ups</p>
            </div>
          </div>
          <button 
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-slate-500 hover:text-slate-800 transition-colors cursor-pointer"
          >
            <X size={16} />
          </button>
        </div>

        {/* Modal Scrollable Body */}
        <div className="p-4 sm:p-6 space-y-5 overflow-y-auto">
          
          {/* Payment Success Notification Toast */}
          {paymentToast && (
            <div className="p-3.5 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-900 text-xs font-semibold flex items-center gap-2.5 shadow-sm animate-fade-in">
              <CheckCircle2 size={18} className="text-emerald-600 shrink-0" />
              <span>{paymentToast}</span>
            </div>
          )}

          {paymentError && (
            <div className="p-3.5 rounded-2xl bg-rose-50 border border-rose-200 text-rose-900 text-xs font-semibold flex items-center gap-2.5">
              <AlertCircle size={18} className="text-rose-600 shrink-0" />
              <span>{paymentError}</span>
            </div>
          )}

          {sandboxOrder && (
            <div className="p-4 rounded-2xl bg-indigo-50/90 border border-indigo-200 space-y-2.5">
              <div className="flex items-center justify-between text-xs font-bold text-indigo-950">
                <span>Razorpay Sandbox Test Order ({sandboxOrder.orderId})</span>
                <span className="font-mono">₹{sandboxOrder.amountInr}</span>
              </div>
              <p className="text-[11px] text-indigo-800">
                Running in Sandbox Mode because <code>RAZORPAY_KEY_ID</code> is not configured in <code>.env</code>. Confirm to simulate verified payment for <strong>{sandboxOrder.plan}</strong> (+{sandboxOrder.tokensGranted.toLocaleString()} tokens).
              </p>
              <div className="flex items-center gap-2">
                <button
                  onClick={handleConfirmSandboxOrder}
                  disabled={isProcessingPayment}
                  className="px-3.5 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold cursor-pointer"
                >
                  {isProcessingPayment ? 'Verifying...' : 'Confirm Sandbox Payment'}
                </button>
                <button
                  onClick={() => setSandboxOrder(null)}
                  className="px-3 py-1.5 rounded-xl bg-white border border-slate-200 text-slate-600 text-xs font-semibold cursor-pointer"
                >
                  Cancel
                </button>
              </div>
            </div>
          )}

          {/* Exhausted Alert Banner if tokens === 0 */}
          {isExhausted && (
            <div className="p-4 rounded-2xl bg-gradient-to-r from-rose-50 to-amber-50 border-2 border-rose-200 text-slate-800 space-y-2">
              <div className="flex items-center gap-2 text-rose-700 font-extrabold text-sm">
                <AlertCircle size={18} />
                <span>Working Paused: Free Daily 100 Tokens Exhausted!</span>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                App generation, APK packaging, and GitHub export require active tokens. You can wait for the <strong>24-hour auto-refill</strong> or get instant access with a <strong>Top-up pack from ₹49 (300 tokens)</strong> or <strong>Pro Subscription (10,000 tokens for ₹799)</strong>.
              </p>
              <div className="flex items-center gap-2 pt-1">
                <button
                  onClick={() => setActiveTab('topup')}
                  className="px-3.5 py-1.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs shadow-xs cursor-pointer transition-all"
                >
                  Buy Top-Up from ₹49
                </button>
                <button
                  onClick={() => setActiveTab('subscription')}
                  className="px-3.5 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs shadow-xs cursor-pointer transition-all"
                >
                  Get 10,000 Pro Tokens (₹799)
                </button>
              </div>
            </div>
          )}

          {/* Active Balance & 24-Hour Countdown Card */}
          <div className="p-4 sm:p-5 rounded-2xl bg-gradient-to-br from-slate-50 via-white to-amber-50/40 border-2 border-slate-200/80 shadow-2xs space-y-3.5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <span className="text-[10px] font-extrabold text-slate-400 uppercase tracking-wider">Active Token Balance</span>
                <div className="flex items-baseline gap-2 pt-0.5">
                  <span className={`text-3xl sm:text-4xl font-black font-mono tracking-tight ${
                    isExhausted ? 'text-rose-600' : 'text-slate-900'
                  }`}>
                    {currentTokens.toLocaleString()}
                  </span>
                  <span className="text-xs sm:text-sm font-bold text-slate-400 font-mono">
                    / {currentMax.toLocaleString()} {vaultData?.tier === 'pro' ? 'Pro Tokens' : 'Free Daily Tokens'}
                  </span>
                </div>
              </div>

              {/* 24-Hour Daily Refill Countdown Pill */}
              <div className="p-2.5 rounded-xl bg-white border border-slate-200 text-slate-700 shadow-2xs space-y-1 self-start sm:self-auto min-w-[200px]">
                <div className="flex items-center justify-between text-[10px] font-bold text-slate-500">
                  <span className="flex items-center gap-1">
                    <Clock size={11} className="text-amber-500" />
                    <span>Next 100 Free Tokens</span>
                  </span>
                  <span className="text-indigo-600 font-mono">Day {currentDay}/5</span>
                </div>
                <div className="text-xs font-black text-slate-800 font-mono flex items-center justify-between">
                  <span>Auto-Refill in:</span>
                  <span className="bg-slate-100 px-2 py-0.5 rounded text-amber-700">
                    {String(countdown.hours).padStart(2, '0')}h {String(countdown.minutes).padStart(2, '0')}m {String(countdown.seconds).padStart(2, '0')}s
                  </span>
                </div>
              </div>
            </div>

            {/* Meter Bar */}
            <div className="space-y-1.5">
              <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden p-0.5 border border-slate-200/60">
                <div 
                  className={`h-full rounded-full transition-all duration-500 ${
                    percentage > 40 
                      ? 'bg-gradient-to-r from-amber-400 via-amber-500 to-emerald-500' 
                      : percentage > 15 
                      ? 'bg-amber-500' 
                      : 'bg-rose-500 animate-pulse'
                  }`}
                  style={{ width: `${percentage}%` }}
                />
              </div>
              <div className="flex items-center justify-between text-[11px] text-slate-500 font-medium">
                <span>{percentage.toFixed(0)}% available balance</span>
                <span>Free 100 tokens refresh every 24 hours for 5 days</span>
              </div>
            </div>
          </div>

          {/* Navigation Tabs (Top-Up Packs, Pro Subscription, Task Rates) */}
          <div className="flex border-b border-slate-200 gap-1 text-xs font-bold text-slate-600">
            <button
              onClick={() => setActiveTab('topup')}
              className={`pb-2.5 px-3 border-b-2 transition-all cursor-pointer flex items-center gap-1.5 ${
                activeTab === 'topup' 
                  ? 'border-indigo-600 text-indigo-700 font-extrabold' 
                  : 'border-transparent hover:text-slate-900'
              }`}
            >
              <Zap size={14} className="text-amber-500" />
              <span>Token Top-Up Packs (₹49 - ₹799)</span>
            </button>
            <button
              onClick={() => setActiveTab('subscription')}
              className={`pb-2.5 px-3 border-b-2 transition-all cursor-pointer flex items-center gap-1.5 ${
                activeTab === 'subscription' 
                  ? 'border-indigo-600 text-indigo-700 font-extrabold' 
                  : 'border-transparent hover:text-slate-900'
              }`}
            >
              <Sparkles size={14} className="text-indigo-600" />
              <span>Pro Subscription (10,000 Tokens)</span>
            </button>
            <button
              onClick={() => setActiveTab('rates')}
              className={`pb-2.5 px-3 border-b-2 transition-all cursor-pointer flex items-center gap-1.5 ${
                activeTab === 'rates' 
                  ? 'border-indigo-600 text-indigo-700 font-extrabold' 
                  : 'border-transparent hover:text-slate-900'
              }`}
            >
              <HelpCircle size={14} className="text-slate-500" />
              <span>How Tokens Are Used</span>
            </button>
          </div>

          {/* TAB 1: TOP-UP PACKS (₹49 to ₹799) */}
          {activeTab === 'topup' && (
            <div className="space-y-3.5 animate-fade-in">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="text-xs font-black text-slate-800 uppercase tracking-wider">Instant Add-On Top-Up Packs</h4>
                  <p className="text-[11px] text-slate-500">One-time credits added immediately to your vault balance. Never expire.</p>
                </div>
                <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-200">
                  Instant Credit
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                {topUpPacks.map((pack) => (
                  <div 
                    key={pack.id}
                    className={`p-3.5 rounded-2xl border transition-all flex flex-col justify-between space-y-3 relative ${
                      pack.highlight 
                        ? 'bg-gradient-to-br from-indigo-50/50 to-white border-indigo-300 shadow-sm ring-1 ring-indigo-200' 
                        : pack.bestValue
                        ? 'bg-gradient-to-br from-amber-50/60 to-white border-amber-300 shadow-sm ring-1 ring-amber-200'
                        : 'bg-white border-slate-200 hover:border-slate-300 shadow-2xs'
                    }`}
                  >
                    {pack.badge && (
                      <span className={`absolute top-2.5 right-2.5 text-[9px] font-black uppercase px-2 py-0.5 rounded-full ${
                        pack.bestValue 
                          ? 'bg-amber-100 text-amber-800 border border-amber-300' 
                          : pack.highlight
                          ? 'bg-indigo-100 text-indigo-800 border border-indigo-200'
                          : 'bg-slate-100 text-slate-600'
                      }`}>
                        {pack.badge}
                      </span>
                    )}

                    <div>
                      <div className="text-xs font-extrabold text-slate-900">{pack.name}</div>
                      <div className="flex items-baseline gap-1.5 pt-1">
                        <span className="text-xl sm:text-2xl font-black text-slate-900 font-mono">₹{pack.price}</span>
                        <span className="text-[10px] text-slate-400 font-medium">({pack.rate})</span>
                      </div>
                      <div className="text-sm font-extrabold text-indigo-600 font-mono pt-0.5">
                        +{pack.tokens.toLocaleString()} Tokens
                      </div>
                    </div>

                    <button
                      onClick={() => handleBuyTopUp(pack)}
                      disabled={isProcessingPayment}
                      className={`w-full py-2 px-3 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer transition-all active:scale-95 shadow-2xs ${
                        pack.bestValue 
                          ? 'bg-amber-500 hover:bg-amber-600 text-white' 
                          : pack.highlight
                          ? 'bg-indigo-600 hover:bg-indigo-700 text-white'
                          : 'bg-slate-900 hover:bg-black text-white'
                      }`}
                    >
                      <CreditCard size={12} />
                      <span>{isProcessingPayment ? 'Processing...' : `Buy for ₹${pack.price}`}</span>
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 2: PRO SUBSCRIPTION (₹799/month -> 10,000 Tokens) */}
          {activeTab === 'subscription' && (
            <div className="space-y-3.5 animate-fade-in">
              <div className="p-5 rounded-2xl bg-gradient-to-br from-indigo-50 via-purple-50/40 to-white border-2 border-indigo-200 shadow-sm space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <span className="px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wide bg-indigo-100 text-indigo-800 border border-indigo-200">
                      FLAGSHIP PLAN
                    </span>
                    <h3 className="text-lg font-black text-slate-900 pt-1">Pro Builder Monthly Subscription</h3>
                    <p className="text-xs text-slate-600">Continuous power for solo developers, startup founders, and design studios.</p>
                  </div>
                  <div className="text-right sm:text-right">
                    <div className="text-3xl font-black text-slate-900 font-mono">₹799 <span className="text-xs font-bold text-slate-400">/ month</span></div>
                    <span className="text-xs font-extrabold text-indigo-600 font-mono">+10,000 High-Speed Tokens</span>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-700 pt-1">
                  <div className="flex items-center gap-2">
                    <Check size={14} className="text-emerald-600 shrink-0" />
                    <span><strong>10,000 Inference Tokens</strong> renewed every 30 days</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Check size={14} className="text-emerald-600 shrink-0" />
                    <span><strong>Priority Cloud Gradle APK builds</strong> with 0 queue wait</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Check size={14} className="text-emerald-600 shrink-0" />
                    <span><strong>Unlimited 1-Click GitHub Repository</strong> syncs & pushes</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Check size={14} className="text-emerald-600 shrink-0" />
                    <span><strong>All 18 Device Simulators</strong> & interactive Android 15 AVD</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Check size={14} className="text-emerald-600 shrink-0" />
                    <span><strong>Commercial Production Rights</strong> for all generated code</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Check size={14} className="text-emerald-600 shrink-0" />
                    <span><strong>Full Multi-Page Flutter 3.24 & Node.js</strong> source export</span>
                  </div>
                </div>

                <button
                  onClick={handleSubscribePro}
                  disabled={isProcessingPayment}
                  className="w-full py-3 px-4 rounded-xl bg-gradient-to-r from-indigo-600 via-purple-600 to-indigo-700 hover:from-indigo-500 hover:to-purple-500 text-white font-extrabold text-xs shadow-md shadow-indigo-300 flex items-center justify-center gap-2 cursor-pointer transition-all active:scale-98"
                >
                  <CreditCard size={14} />
                  <span>{isProcessingPayment ? 'Processing...' : 'Subscribe Now • ₹799 / month (10,000 Tokens)'}</span>
                </button>
              </div>
            </div>
          )}

          {/* TAB 3: DYNAMIC TASK-BASED TOKEN RATES */}
          {activeTab === 'rates' && (
            <div className="space-y-3 animate-fade-in">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="text-xs font-black text-slate-800 uppercase tracking-wider">Dynamic Task Token Pricing</h4>
                  <p className="text-[11px] text-slate-500">Transparent computational pricing based on complexity and cloud resource usage.</p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {taskEconomics.map((item, idx) => {
                  const Icon = item.icon;
                  return (
                    <div 
                      key={idx}
                      className="p-3 rounded-xl bg-slate-50/80 border border-slate-200/80 flex items-center justify-between gap-3 shadow-2xs"
                    >
                      <div className="flex items-center gap-2.5">
                        <div className={`w-8 h-8 rounded-lg ${item.bg} flex items-center justify-center shrink-0`}>
                          <Icon size={16} className={item.color} />
                        </div>
                        <div>
                          <div className="text-xs font-bold text-slate-800">{item.task}</div>
                          <div className="text-[10px] text-slate-500">{item.desc}</div>
                        </div>
                      </div>
                      <div className="text-right shrink-0">
                        <span className={`text-sm font-black font-mono ${item.color}`}>
                          {item.tokens} Tokens
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

        </div>

        {/* Footer */}
        <div className="p-3.5 sm:p-4 border-t border-slate-100 bg-slate-50 flex flex-col sm:flex-row items-center justify-between gap-2.5 text-xs text-slate-500">
          <div className="flex items-center gap-2">
            <Shield size={14} className="text-emerald-500 shrink-0" />
            <span>Secure Razorpay Gateway • Supports UPI, GPay, PhonePe, Cards &amp; NetBanking</span>
          </div>
          <button
            onClick={onClose}
            className="px-4 py-1.5 rounded-xl bg-white border border-slate-200 text-slate-700 font-bold hover:bg-slate-100 transition-colors cursor-pointer text-xs self-stretch sm:self-auto text-center"
          >
            Close Vault
          </button>
        </div>
      </div>
    </div>
  );
}
