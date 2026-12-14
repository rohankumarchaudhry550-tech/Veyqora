import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Sparkles, Check, Zap, Shield, ArrowRight, CreditCard, 
  HelpCircle, ChevronDown, CheckCircle2, Lock, Smartphone, RefreshCw,
  Sliders, Award, QrCode, Copy, Clock, Layers, CheckCheck, TrendingDown
} from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import AnimatedBackground from '../components/AnimatedBackground';
import confetti from 'canvas-confetti';
import { apiFetch, initiateCheckoutOrder } from '../utils/api';

export default function PricingPage({ 
  tokens, 
  onOpenTokens, 
  user, 
  onOpenAuth, 
  onRefillTokens,
  onTokenUpdate
}) {
  const navigate = useNavigate();
  const [billingCycle, setBillingCycle] = useState('monthly'); // 'monthly' | 'yearly'
  const [isRazorpayModalOpen, setIsRazorpayModalOpen] = useState(false);
  const [razorpayMethod, setRazorpayMethod] = useState('upi'); // 'upi' | 'card' | 'netbanking'
  const [paymentSuccessToast, setPaymentSuccessToast] = useState(null);
  const [paymentError, setPaymentError] = useState(null);
  const [isProcessingCheckout, setIsProcessingCheckout] = useState(false);
  const [activeOrder, setActiveOrder] = useState(null);
  const [openFaq, setOpenFaq] = useState(null);
  const [calculatorScreens, setCalculatorScreens] = useState(6);
  const [calculatorApps, setCalculatorApps] = useState(2);
  const [copiedVpa, setCopiedVpa] = useState(false);

  const proMonthlyPrice = billingCycle === 'yearly' ? 639 : 799;
  const proCheckoutInr = billingCycle === 'yearly' ? 7668 : 799;
  const proTokensGranted = billingCycle === 'yearly' ? 120000 : 10000;

  const completePaymentUI = (data) => {
    setIsRazorpayModalOpen(false);
    setActiveOrder(null);
    setIsProcessingCheckout(false);
    confetti({ particleCount: 90, spread: 70, origin: { y: 0.6 } });
    localStorage.setItem('veyqora_tokens', String(data.tokens));
    if (onTokenUpdate) onTokenUpdate(data.tokens);
    setPaymentSuccessToast(data.message || `Payment Verified! ${proTokensGranted.toLocaleString()} Pro Tokens Activated.`);
    setTimeout(() => setPaymentSuccessToast(null), 5000);
  };

  // Launch real Razorpay Checkout (or open sandbox checkout preview when keys aren't configured)
  const handleStartUpgradeCheckout = async () => {
    setPaymentError(null);
    setIsProcessingCheckout(true);
    await initiateCheckoutOrder({
      isSubscription: true,
      billingCycle,
      user,
      onSuccess: completePaymentUI,
      onSandboxOrder: (order) => {
        setIsProcessingCheckout(false);
        setActiveOrder(order);
        setIsRazorpayModalOpen(true);
      },
      onError: (msg) => {
        setIsProcessingCheckout(false);
        setPaymentError(msg);
      },
    });
  };

  const handleConfirmSandboxPayment = async () => {
    if (!activeOrder) return;
    setIsProcessingCheckout(true);
    setPaymentError(null);
    try {
      const res = await apiFetch('/api/tokens/razorpay/verify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          orderId: activeOrder.orderId,
          paymentId: `pay_sandbox_${Date.now()}`,
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.error || 'Payment verification failed.');
      }
      completePaymentUI(data);
    } catch (err) {
      setIsProcessingCheckout(false);
      setPaymentError(err.message);
    }
  };

  const faqs = [
    {
      q: 'What are Veyqora Tokens and how do they work?',
      a: 'Tokens are computational inference units used by the 4-Agent Mesh to decompose user prompts, compile Flutter 3.24 widget trees, and scaffold Express REST backends. Every new user receives 100 Free Tokens with no credit card required.'
    },
    {
      q: 'Do I own the generated Flutter & Express source code?',
      a: 'Yes, 100%! All generated Dart code, Express routes, and SQLite schema migrations are completely yours with zero vendor lock-in. You can push them to GitHub or download full standalone zip archives.'
    },
    {
      q: 'Which payment methods are supported via Razorpay?',
      a: 'Our production Razorpay integration supports all major Indian & international payment methods including UPI (Google Pay, PhonePe, Paytm, CRED), RuPay/Visa/MasterCard credit & debit cards, and NetBanking across 50+ banks.'
    },
    {
      q: 'Can I connect my own AI API Keys (BYOK)?',
      a: 'Yes! Pro and Enterprise users can configure custom API keys for OpenAI (GPT-4o), Anthropic (Claude 3.5 Sonnet), or Google Gemini directly in the Studio Settings drawer with zero token deductions.'
    }
  ];

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-800 flex flex-col font-sans relative selection:bg-indigo-500 selection:text-white">
      <AnimatedBackground variant="landing" className="fixed inset-0 pointer-events-none z-0 opacity-40" />
      
      {/* Top Navigation */}
      <Navbar 
        tokens={tokens} 
        onOpenTokens={onOpenTokens} 
        user={user} 
        onOpenAuth={onOpenAuth} 
      />

      {/* Main Content */}
      <div className="relative z-10 pt-12 pb-16 px-4 sm:px-6 max-w-7xl mx-auto w-full space-y-16">
        
        {/* Header */}
        <div className="text-center space-y-4 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold bg-amber-50 text-amber-800 border border-amber-200/80 shadow-2xs">
            <Zap size={13} className="text-amber-500 fill-amber-500" />
            <span>TRANSPARENT TOKEN ECONOMICS</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight">
            Simple Pricing for <span className="bg-gradient-to-r from-amber-600 via-orange-500 to-indigo-600 bg-clip-text text-transparent">Ambitious Developers</span>
          </h1>
          <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
            Start completely free with 100 tokens. Upgrade seamlessly with Razorpay when you're ready for unlimited production scale and direct GitHub sync.
          </p>

          {/* Billing Cycle Toggle */}
          <div className="inline-flex items-center p-1 rounded-2xl bg-white border border-slate-200 shadow-2xs mt-4">
            <button
              onClick={() => setBillingCycle('monthly')}
              className={`px-4 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                billingCycle === 'monthly' ? 'bg-indigo-600 text-white shadow-2xs' : 'text-slate-500 hover:text-slate-900'
              }`}
            >
              Monthly Billing
            </button>
            <button
              onClick={() => setBillingCycle('yearly')}
              className={`px-4 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
                billingCycle === 'yearly' ? 'bg-indigo-600 text-white shadow-2xs' : 'text-slate-500 hover:text-slate-900'
              }`}
            >
              <span>Annual Billing</span>
              <span className="px-1.5 py-0.2 rounded-full text-[9px] bg-emerald-100 text-emerald-700 font-extrabold">Save 20%</span>
            </button>
          </div>
        </div>

        {/* Pricing Tier Cards (Light Theme) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
          
          {/* Card 1: Free Starter */}
          <div className="rounded-3xl bg-white border border-slate-200/90 p-8 flex flex-col justify-between space-y-6 shadow-2xs hover:shadow-md transition-shadow">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Free Starter</span>
                <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-slate-100 text-slate-700 border border-slate-200">
                  Instant Access
                </span>
              </div>
              <div className="flex items-baseline gap-1">
                <span className="text-4xl font-black text-slate-900">₹0</span>
                <span className="text-xs text-slate-500">/ forever</span>
              </div>
              <p className="text-xs text-slate-500 leading-relaxed">
                Ideal for testing mobile ideas and generating prototypes with 6-screen routing.
              </p>

              <div className="pt-4 border-t border-slate-100 space-y-3 text-xs text-slate-700">
                <div className="flex items-center gap-2">
                  <Check size={14} className="text-emerald-600 shrink-0" />
                  <span><strong>100 Free Starter Tokens</strong> included</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check size={14} className="text-emerald-600 shrink-0" />
                  <span>Unlimited 3D Phone Emulation</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check size={14} className="text-emerald-600 shrink-0" />
                  <span>6-Screen Flutter Dart Widget Trees</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check size={14} className="text-emerald-600 shrink-0" />
                  <span>Express.js REST &amp; SQLite Scaffolding</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check size={14} className="text-emerald-600 shrink-0" />
                  <span>Instant Reset &amp; Refill to 100</span>
                </div>
              </div>
            </div>

            <button
              onClick={() => navigate('/studio')}
              className="w-full py-3 px-4 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold transition-all cursor-pointer"
            >
              Launch Free Sandbox
            </button>
          </div>

          {/* Card 2: Pro Developer (Highlighted Light Design) */}
          <div className="rounded-3xl bg-white border-2 border-indigo-600 p-8 flex flex-col justify-between space-y-6 relative shadow-lg shadow-indigo-500/10">
            <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full text-[10px] font-extrabold bg-gradient-to-r from-indigo-600 to-purple-600 text-white uppercase tracking-wider shadow-sm">
              Most Popular • Razorpay Ready
            </div>

            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-indigo-600 uppercase tracking-wider">Pro Developer</span>
                <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-indigo-50 text-indigo-700 border border-indigo-200">
                  Full Power
                </span>
              </div>
              <div className="flex items-baseline gap-2">
                <span className="text-4xl font-black text-slate-900">
                  ₹{proMonthlyPrice}
                </span>
                <span className="text-xs text-slate-500">/ month</span>
                {billingCycle === 'yearly' && (
                  <span className="text-[11px] font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded-full">
                    ₹7,668/yr (Save ₹1,920)
                  </span>
                )}
              </div>
              <p className="text-xs text-slate-500 leading-relaxed">
                For solo founders and engineers building real-world commercial mobile applications.
              </p>

              <div className="pt-4 border-t border-slate-100 space-y-3 text-xs text-slate-700">
                <div className="flex items-center gap-2">
                  <Check size={14} className="text-indigo-600 shrink-0" />
                  <span><strong>10,000 High-Speed Tokens</strong> / month</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check size={14} className="text-indigo-600 shrink-0" />
                  <span><strong>1-Click GitHub Push:</strong> Real private repos</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check size={14} className="text-indigo-600 shrink-0" />
                  <span><strong>Standalone APK Builder:</strong> Download binaries</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check size={14} className="text-indigo-600 shrink-0" />
                  <span><strong>Bring-Your-Own-Key (BYOK):</strong> Custom LLMs</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check size={14} className="text-indigo-600 shrink-0" />
                  <span>Priority 4-Agent Mesh Parallelism</span>
                </div>
              </div>
            </div>

            <button
              onClick={handleStartUpgradeCheckout}
              disabled={isProcessingCheckout}
              className="w-full py-3.5 px-4 rounded-2xl bg-gradient-to-r from-indigo-600 via-indigo-700 to-purple-600 hover:from-indigo-500 hover:to-purple-500 disabled:opacity-60 text-white text-xs font-bold shadow-md shadow-indigo-600/20 flex items-center justify-center gap-2 active:scale-95 transition-all cursor-pointer"
            >
              <span>{isProcessingCheckout ? 'Preparing Razorpay...' : 'Upgrade with Razorpay'}</span>
              <ArrowRight size={14} />
            </button>
            {paymentError && (
              <p className="text-[11px] text-rose-600 font-semibold text-center">{paymentError}</p>
            )}
          </div>

          {/* Card 3: Enterprise */}
          <div className="rounded-3xl bg-white border border-slate-200/90 p-8 flex flex-col justify-between space-y-6 shadow-2xs hover:shadow-md transition-shadow">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Enterprise Mesh</span>
                <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-slate-100 text-slate-700 border border-slate-200">
                  Custom
                </span>
              </div>
              <div className="flex items-baseline gap-1">
                <span className="text-4xl font-black text-slate-900">Custom</span>
              </div>
              <p className="text-xs text-slate-500 leading-relaxed">
                For organizations with private compliance standards, dedicated clusters, and SLA.
              </p>

              <div className="pt-4 border-t border-slate-100 space-y-3 text-xs text-slate-700">
                <div className="flex items-center gap-2">
                  <Check size={14} className="text-emerald-600 shrink-0" />
                  <span>Unlimited Team Members &amp; Multi-Seat</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check size={14} className="text-emerald-600 shrink-0" />
                  <span>Dedicated Private Inference Clusters</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check size={14} className="text-emerald-600 shrink-0" />
                  <span>Custom Model Fine-Tuning on Design System</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check size={14} className="text-emerald-600 shrink-0" />
                  <span>99.9% Uptime Guarantee &amp; SLA</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check size={14} className="text-emerald-600 shrink-0" />
                  <span>Dedicated 24/7 Slack Concierge</span>
                </div>
              </div>
            </div>

            <button
              onClick={() => alert('Enterprise Concierge: Contact us at enterprise@veyqora.ai')}
              className="w-full py-3 px-4 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold transition-all cursor-pointer"
            >
              Contact Enterprise Sales
            </button>
          </div>
        </div>

        {/* Interactive ROI & Agency Cost Calculator */}
        <div className="rounded-3xl bg-white border border-slate-200/90 p-6 sm:p-10 space-y-8 shadow-xs">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-6">
            <div className="space-y-1">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold bg-indigo-50 text-indigo-700 border border-indigo-200">
                <Sliders size={12} className="text-indigo-600" />
                <span>INTERACTIVE ROI CALCULATOR</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
                Veyqora vs. Traditional Development Agency
              </h2>
              <p className="text-xs sm:text-sm text-slate-500">
                Adjust app volume and screen density to compare production engineering costs and lead times.
              </p>
            </div>

            <div className="flex items-center gap-2 px-4 py-2 rounded-2xl bg-emerald-50 border border-emerald-200/80 text-emerald-800 shrink-0">
              <TrendingDown size={18} className="text-emerald-600" />
              <div className="text-right">
                <div className="text-[10px] font-bold uppercase tracking-wider text-emerald-600">Average Savings</div>
                <div className="text-lg font-black font-mono">98.5% Capital Saved</div>
              </div>
            </div>
          </div>

          {/* Sliders Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Slider 1: Number of Apps */}
            <div className="space-y-3 bg-slate-50/70 p-5 rounded-2xl border border-slate-200/70">
              <div className="flex items-center justify-between">
                <label className="text-xs font-bold text-slate-700 uppercase tracking-wider flex items-center gap-1.5">
                  <Smartphone size={14} className="text-indigo-600" />
                  <span>Number of Mobile Apps</span>
                </label>
                <span className="text-sm font-black font-mono px-3 py-1 rounded-xl bg-white border border-slate-200 text-indigo-600 shadow-2xs">
                  {calculatorApps} {calculatorApps === 1 ? 'App' : 'Apps'}
                </span>
              </div>
              <input
                type="range"
                min="1"
                max="10"
                step="1"
                value={calculatorApps}
                onChange={(e) => setCalculatorApps(parseInt(e.target.value, 10))}
                className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-indigo-600"
              />
              <div className="flex justify-between text-[10px] text-slate-400 font-mono">
                <span>1 MVP App</span>
                <span>5 Scale Apps</span>
                <span>10 Production Apps</span>
              </div>
            </div>

            {/* Slider 2: Screens per App */}
            <div className="space-y-3 bg-slate-50/70 p-5 rounded-2xl border border-slate-200/70">
              <div className="flex items-center justify-between">
                <label className="text-xs font-bold text-slate-700 uppercase tracking-wider flex items-center gap-1.5">
                  <Layers size={14} className="text-purple-600" />
                  <span>Screens &amp; Flows per App</span>
                </label>
                <span className="text-sm font-black font-mono px-3 py-1 rounded-xl bg-white border border-slate-200 text-purple-600 shadow-2xs">
                  {calculatorScreens} Screens
                </span>
              </div>
              <input
                type="range"
                min="3"
                max="20"
                step="1"
                value={calculatorScreens}
                onChange={(e) => setCalculatorScreens(parseInt(e.target.value, 10))}
                className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-purple-600"
              />
              <div className="flex justify-between text-[10px] text-slate-400 font-mono">
                <span>3 Screens (Micro)</span>
                <span>10 Screens (Standard)</span>
                <span>20 Screens (Enterprise)</span>
              </div>
            </div>
          </div>

          {/* Dynamic Comparison Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
            {/* Traditional Agency Card */}
            <div className="rounded-2xl border border-slate-200 p-6 bg-slate-50/50 space-y-4">
              <div className="flex items-center justify-between text-xs font-bold text-slate-500 uppercase tracking-wider">
                <span>Traditional Dev Agency</span>
                <span className="text-rose-600 bg-rose-50 px-2 py-0.5 rounded-full border border-rose-200">High Overhead</span>
              </div>
              <div>
                <div className="text-3xl font-black text-slate-900 font-mono">
                  ₹{((calculatorScreens * 32000 + 75000) * calculatorApps).toLocaleString('en-IN')}
                </div>
                <div className="text-xs text-slate-500 mt-1">
                  Estimated agency quotes at ₹2,500/hr + QA &amp; PM retainers
                </div>
              </div>
              <div className="pt-3 border-t border-slate-200 space-y-2 text-xs text-slate-600">
                <div className="flex items-center gap-2">
                  <Clock size={13} className="text-rose-500 shrink-0" />
                  <span>Delivery Time: <strong>~{Math.ceil((calculatorScreens * 1.2 + 3) * calculatorApps)} Weeks</strong></span>
                </div>
                <div className="flex items-center gap-2">
                  <Shield size={13} className="text-slate-400 shrink-0" />
                  <span>Manual Jira sprints, contract friction, design handoff delay</span>
                </div>
                <div className="flex items-center gap-2">
                  <RefreshCw size={13} className="text-slate-400 shrink-0" />
                  <span>Extra fee for every schema iteration &amp; API change</span>
                </div>
              </div>
            </div>

            {/* Veyqora Pro Card */}
            <div className="rounded-2xl border-2 border-indigo-600/80 p-6 bg-gradient-to-br from-indigo-50/60 via-purple-50/30 to-white space-y-4 shadow-sm relative overflow-hidden">
              <div className="flex items-center justify-between text-xs font-bold text-indigo-700 uppercase tracking-wider">
                <span className="flex items-center gap-1.5">
                  <Sparkles size={13} className="text-indigo-600" />
                  <span>Veyqora AI Engine</span>
                </span>
                <span className="text-emerald-700 bg-emerald-100/80 px-2.5 py-0.5 rounded-full border border-emerald-300 font-bold">
                  Instant Output
                </span>
              </div>
              <div>
                <div className="text-3xl font-black text-slate-900 font-mono">
                  ₹{billingCycle === 'yearly' ? '9,990' : '999'} <span className="text-xs font-normal text-slate-500">/ {billingCycle === 'yearly' ? 'yr' : 'mo'}</span>
                </div>
                <div className="text-xs text-indigo-700 font-semibold mt-1">
                  Total Saved: ₹{Math.max(0, ((calculatorScreens * 32000 + 75000) * calculatorApps) - (billingCycle === 'yearly' ? 9990 : 999)).toLocaleString('en-IN')}
                </div>
              </div>
              <div className="pt-3 border-t border-indigo-100 space-y-2 text-xs text-slate-700">
                <div className="flex items-center gap-2">
                  <CheckCheck size={14} className="text-emerald-600 shrink-0" />
                  <span>Delivery Time: <strong>&lt; {calculatorApps * 3} Minutes</strong> (Hot-Reloaded)</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCheck size={14} className="text-emerald-600 shrink-0" />
                  <span>Full Flutter 3.24 null-safe widgets + Express REST backend</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCheck size={14} className="text-emerald-600 shrink-0" />
                  <span>100% Code Ownership • Direct GitHub Push • Unlimited edits</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Razorpay Integration Gateway Modal (Clean Light Razorpay Style) */}
        {isRazorpayModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-xs p-4 animate-fade-in">
            <div className="max-w-md w-full bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 space-y-6 shadow-2xl relative text-slate-800">
              
              {/* Razorpay Brand Header */}
              <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-xl bg-blue-600 flex items-center justify-center text-white font-black text-sm">
                    R
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-slate-900">Razorpay Sandbox Checkout</h3>
                    <p className="text-[10px] text-slate-500">{activeOrder?.orderId || 'Test Order'} • Veyqora Technologies</p>
                  </div>
                </div>
                <button 
                  onClick={() => setIsRazorpayModalOpen(false)}
                  className="w-7 h-7 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-slate-500 cursor-pointer text-xs"
                >
                  ✕
                </button>
              </div>

              {/* Order Summary Box */}
              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 flex items-center justify-between">
                <div>
                  <div className="text-xs font-bold text-slate-900">
                    {activeOrder?.plan || `Pro Developer Plan (${billingCycle === 'yearly' ? 'Annual' : 'Monthly'})`}
                  </div>
                  <div className="text-[10px] text-indigo-600 font-medium">
                    {(activeOrder?.tokensGranted || proTokensGranted).toLocaleString()} High-Speed Tokens + GitHub Push
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-base font-black text-slate-900 font-mono">₹{activeOrder?.amountInr || proCheckoutInr}</div>
                  <div className="text-[9px] text-amber-700 font-bold">Sandbox Mode</div>
                </div>
              </div>

              {/* Payment Methods */}
              <div className="space-y-2">
                <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Select Payment Method</span>
                
                <div className="grid grid-cols-3 gap-2">
                  <button
                    onClick={() => setRazorpayMethod('upi')}
                    className={`p-3 rounded-2xl border text-center transition-all cursor-pointer ${
                      razorpayMethod === 'upi' ? 'bg-indigo-50 border-indigo-600 text-indigo-900 font-bold' : 'bg-slate-50 border-slate-200 text-slate-600'
                    }`}
                  >
                    <div className="text-sm">UPI</div>
                    <div className="text-[9px] text-slate-500 mt-0.5">GPay, PhonePe</div>
                  </button>

                  <button
                    onClick={() => setRazorpayMethod('card')}
                    className={`p-3 rounded-2xl border text-center transition-all cursor-pointer ${
                      razorpayMethod === 'card' ? 'bg-indigo-50 border-indigo-600 text-indigo-900 font-bold' : 'bg-slate-50 border-slate-200 text-slate-600'
                    }`}
                  >
                    <div className="text-sm">Cards</div>
                    <div className="text-[9px] text-slate-500 mt-0.5">Visa, RuPay</div>
                  </button>

                  <button
                    onClick={() => setRazorpayMethod('netbanking')}
                    className={`p-3 rounded-2xl border text-center transition-all cursor-pointer ${
                      razorpayMethod === 'netbanking' ? 'bg-indigo-50 border-indigo-600 text-indigo-900 font-bold' : 'bg-slate-50 border-slate-200 text-slate-600'
                    }`}
                  >
                    <div className="text-sm">NetBanking</div>
                    <div className="text-[9px] text-slate-500 mt-0.5">50+ Banks</div>
                  </button>
                </div>
              </div>

              {/* UPI ID Field & QR Code preview */}
              {razorpayMethod === 'upi' && (
                <div className="space-y-3 p-3.5 rounded-2xl bg-slate-50 border border-slate-200">
                  {/* QR Code and Scan info */}
                  <div className="flex items-center gap-3 bg-white p-3 rounded-xl border border-slate-200/80">
                    <div className="w-16 h-16 shrink-0 bg-white p-1 rounded-lg border border-slate-200 flex items-center justify-center relative">
                      {/* Realistic SVG QR Code Representation */}
                      <svg viewBox="0 0 100 100" className="w-full h-full text-slate-900 fill-current">
                        <rect x="0" y="0" width="28" height="28" fill="#1e293b" rx="2" />
                        <rect x="4" y="4" width="20" height="20" fill="#ffffff" rx="1" />
                        <rect x="8" y="8" width="12" height="12" fill="#4f46e5" rx="1" />
                        
                        <rect x="72" y="0" width="28" height="28" fill="#1e293b" rx="2" />
                        <rect x="76" y="4" width="20" height="20" fill="#ffffff" rx="1" />
                        <rect x="80" y="8" width="12" height="12" fill="#4f46e5" rx="1" />
                        
                        <rect x="0" y="72" width="28" height="28" fill="#1e293b" rx="2" />
                        <rect x="4" y="76" width="20" height="20" fill="#ffffff" rx="1" />
                        <rect x="8" y="80" width="12" height="12" fill="#4f46e5" rx="1" />

                        {/* QR Data Grid Matrix */}
                        <rect x="34" y="8" width="6" height="6" fill="#1e293b" />
                        <rect x="46" y="8" width="8" height="6" fill="#1e293b" />
                        <rect x="58" y="8" width="6" height="6" fill="#1e293b" />
                        <rect x="34" y="20" width="10" height="8" fill="#1e293b" />
                        <rect x="48" y="20" width="6" height="6" fill="#1e293b" />
                        
                        <rect x="8" y="34" width="8" height="8" fill="#1e293b" />
                        <rect x="20" y="34" width="6" height="6" fill="#1e293b" />
                        <rect x="34" y="34" width="14" height="14" fill="#4f46e5" rx="2" />
                        <rect x="54" y="34" width="8" height="6" fill="#1e293b" />
                        <rect x="68" y="34" width="8" height="8" fill="#1e293b" />
                        <rect x="82" y="34" width="10" height="6" fill="#1e293b" />

                        <rect x="34" y="54" width="8" height="10" fill="#1e293b" />
                        <rect x="48" y="54" width="12" height="6" fill="#1e293b" />
                        <rect x="66" y="54" width="8" height="8" fill="#1e293b" />
                        <rect x="80" y="54" width="12" height="12" fill="#1e293b" />

                        <rect x="34" y="72" width="12" height="6" fill="#1e293b" />
                        <rect x="50" y="72" width="6" height="12" fill="#1e293b" />
                        <rect x="62" y="72" width="10" height="6" fill="#1e293b" />
                        <rect x="34" y="84" width="6" height="8" fill="#1e293b" />
                        <rect x="46" y="84" width="12" height="8" fill="#1e293b" />
                        <rect x="66" y="84" width="8" height="8" fill="#1e293b" />
                      </svg>
                    </div>
                    <div className="space-y-0.5">
                      <div className="text-[11px] font-bold text-slate-800 flex items-center gap-1.5">
                        <QrCode size={12} className="text-indigo-600" />
                        <span>Scan &amp; Pay with any UPI App</span>
                      </div>
                      <div className="text-[10px] text-slate-500">
                        Google Pay • PhonePe • Paytm • CRED • BHIM
                      </div>
                      <div className="text-[9px] font-mono text-emerald-600 font-bold">
                        Instant auto-detection online
                      </div>
                    </div>
                  </div>

                  {/* VPA Input */}
                  <div className="space-y-1">
                    <div className="flex items-center justify-between text-[10px] font-mono text-slate-600">
                      <span>Virtual Payment Address (UPI ID)</span>
                      <button
                        type="button"
                        onClick={() => {
                          navigator.clipboard.writeText('veyqora@icici');
                          setCopiedVpa(true);
                          setTimeout(() => setCopiedVpa(false), 2000);
                        }}
                        className="text-indigo-600 hover:text-indigo-700 flex items-center gap-1 cursor-pointer font-bold"
                      >
                        {copiedVpa ? <Check size={11} className="text-emerald-600" /> : <Copy size={11} />}
                        <span>{copiedVpa ? 'Copied' : 'Copy VPA'}</span>
                      </button>
                    </div>
                    <input 
                      type="text" 
                      defaultValue="developer@okhdfcbank"
                      className="w-full bg-white border border-slate-300 rounded-lg px-3 py-1.5 text-xs text-slate-800 font-mono focus:outline-none focus:border-indigo-500"
                    />
                  </div>
                </div>
              )}

              {/* Card Details Mock */}
              {razorpayMethod === 'card' && (
                <div className="space-y-2 p-3.5 rounded-2xl bg-slate-50 border border-slate-200 text-xs">
                  <div>
                    <label className="text-[10px] font-mono text-slate-600">Card Number</label>
                    <input
                      type="text"
                      defaultValue="4532 •••• •••• 8892"
                      className="w-full bg-white border border-slate-300 rounded-lg px-3 py-1.5 text-xs text-slate-800 font-mono mt-0.5 focus:outline-none focus:border-indigo-500"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="text-[10px] font-mono text-slate-600">Expiry MM/YY</label>
                      <input
                        type="text"
                        defaultValue="08/29"
                        className="w-full bg-white border border-slate-300 rounded-lg px-3 py-1.5 text-xs text-slate-800 font-mono mt-0.5 focus:outline-none focus:border-indigo-500"
                      />
                    </div>
                    <div>
                      <label className="text-[10px] font-mono text-slate-600">CVV</label>
                      <input
                        type="password"
                        defaultValue="•••"
                        className="w-full bg-white border border-slate-300 rounded-lg px-3 py-1.5 text-xs text-slate-800 font-mono mt-0.5 focus:outline-none focus:border-indigo-500"
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* NetBanking Mock */}
              {razorpayMethod === 'netbanking' && (
                <div className="p-3 rounded-2xl bg-slate-50 border border-slate-200 space-y-2 text-xs">
                  <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Popular Banks</span>
                  <div className="grid grid-cols-2 gap-1.5">
                    {['HDFC Bank', 'ICICI Bank', 'State Bank of India', 'Axis Bank'].map((bank, i) => (
                      <div key={i} className="p-2 rounded-xl bg-white border border-slate-200 text-[11px] font-semibold text-slate-800 text-center cursor-pointer hover:border-indigo-500">
                        {bank}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Security Badge */}
              <div className="flex items-center justify-center gap-2 text-[10px] text-slate-500">
                <Lock size={12} className="text-emerald-600" />
                <span>256-bit SSL Encrypted • RBI Compliant Razorpay Gateway</span>
              </div>

              {/* Pay Action Button */}
              <button
                onClick={handleConfirmSandboxPayment}
                disabled={isProcessingCheckout}
                className="w-full py-3.5 px-4 rounded-2xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 disabled:opacity-60 text-white text-xs font-bold shadow-md flex items-center justify-center gap-2 active:scale-95 transition-all cursor-pointer"
              >
                <span>{isProcessingCheckout ? 'Verifying Order...' : `Confirm Sandbox ₹${activeOrder?.amountInr || proCheckoutInr} & Activate ${(activeOrder?.tokensGranted || proTokensGranted).toLocaleString()} Tokens`}</span>
                <ArrowRight size={14} />
              </button>
            </div>
          </div>
        )}

        {/* Payment Success Toast */}
        {paymentSuccessToast && (
          <div className="fixed bottom-8 right-8 z-50 bg-emerald-600 text-white text-xs font-bold px-5 py-3 rounded-2xl shadow-2xl border border-emerald-400 animate-fade-in flex items-center gap-2.5">
            <CheckCircle2 size={16} />
            <span>{paymentSuccessToast}</span>
          </div>
        )}

        {/* FAQ Section */}
        <div className="max-w-3xl mx-auto space-y-6 pt-8">
          <div className="text-center space-y-2">
            <h2 className="text-2xl font-bold text-slate-900">Frequently Asked Questions</h2>
            <p className="text-xs text-slate-500">Everything you need to know about Veyqora tokens and commercial licensing.</p>
          </div>

          <div className="space-y-3">
            {faqs.map((faq, idx) => (
              <div 
                key={idx}
                className="rounded-2xl bg-white border border-slate-200/90 overflow-hidden shadow-2xs"
              >
                <button
                  onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                  className="w-full p-4 text-left flex items-center justify-between text-xs sm:text-sm font-semibold text-slate-900 hover:text-indigo-600 cursor-pointer"
                >
                  <span>{faq.q}</span>
                  <ChevronDown size={14} className={`text-slate-400 transition-transform ${openFaq === idx ? 'rotate-180 text-indigo-600' : ''}`} />
                </button>
                {openFaq === idx && (
                  <div className="p-4 pt-0 text-xs text-slate-600 leading-relaxed border-t border-slate-100 animate-fade-in">
                    {faq.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* Footer */}
      <Footer />
    </div>
  );
}
