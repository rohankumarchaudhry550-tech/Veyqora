import React, { useState } from 'react';
import { Shield, FileText, RefreshCw, Mail, CheckCircle2, Send, AlertCircle } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import AnimatedBackground from '../components/AnimatedBackground';

export default function LegalPage({ section = 'privacy', tokens, onOpenTokens, user, onOpenAuth }) {
  const [name, setName] = useState(user?.name || '');
  const [email, setEmail] = useState(user?.email || '');
  const [subject, setSubject] = useState('Enterprise & Billing Inquiry');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [statusMsg, setStatusMsg] = useState(null);
  const [errorMsg, setErrorMsg] = useState(null);

  const handleContactSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setStatusMsg(null);
    setErrorMsg(null);
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, subject, message }),
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.error || 'Failed to send message.');
      }
      setStatusMsg(`Ticket #${data.ticketId} created! Our team will respond within 24 hours.`);
      setMessage('');
    } catch (err) {
      setErrorMsg(err.message || 'Could not submit inquiry.');
    } finally {
      setSubmitting(false);
    }
  };

  const titles = {
    privacy: { title: 'Privacy Policy', icon: Shield, updated: 'December 13, 2026' },
    terms: { title: 'Terms of Service', icon: FileText, updated: 'December 13, 2026' },
    refund: { title: 'Refund & Cancellation Policy', icon: RefreshCw, updated: 'December 13, 2026' },
    contact: { title: 'Contact & Enterprise Support', icon: Mail, updated: '24-Hour SLA' },
  };
  const current = titles[section] || titles.privacy;
  const Icon = current.icon;

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-800 flex flex-col font-sans relative">
      <AnimatedBackground variant="landing" className="fixed inset-0 pointer-events-none z-0 opacity-35" />
      <Navbar tokens={tokens} onOpenTokens={onOpenTokens} user={user} onOpenAuth={onOpenAuth} />

      <main className="relative z-10 flex-1 max-w-4xl mx-auto w-full px-4 sm:px-6 py-12 space-y-8">
        <div className="bg-white rounded-3xl border border-slate-200/90 shadow-xs p-6 sm:p-10 space-y-6">
          <div className="flex items-center gap-3 border-b border-slate-100 pb-5">
            <div className="w-11 h-11 rounded-2xl bg-indigo-50 border border-indigo-200 text-indigo-600 flex items-center justify-center">
              <Icon size={22} />
            </div>
            <div>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900">{current.title}</h1>
              <p className="text-xs text-slate-500">Veyqora AI Technologies • Last Updated: {current.updated}</p>
            </div>
          </div>

          {section === 'privacy' && (
            <div className="space-y-4 text-sm text-slate-600 leading-relaxed">
              <p>
                Veyqora AI Studio ("Veyqora", "we", "our") respects your privacy and protects all developer prompts,
                account metadata, and payment details processed through our platform.
              </p>
              <h2 className="text-base font-bold text-slate-900 pt-2">1. Information We Collect</h2>
              <p>
                We collect only information necessary to operate your developer account: name, email address, linked OAuth
                profiles (Google or GitHub when authorized by you), saved application specifications, and token billing
                transaction records. Bring-Your-Own-Key (BYOK) LLM keys are stored locally in your browser unless explicitly
                transmitted for an active synthesis call.
              </p>
              <h2 className="text-base font-bold text-slate-900 pt-2">2. Payment Processing</h2>
              <p>
                All commercial transactions are processed securely through Razorpay. Veyqora never stores raw credit card,
                debit card, or UPI PIN credentials on our servers; we verify cryptographic payment signatures and store
                only order identifiers and receipts.
              </p>
              <h2 className="text-base font-bold text-slate-900 pt-2">3. Source Code Ownership</h2>
              <p>
                You retain 100% intellectual property rights to all Flutter Dart source files, Express REST APIs, SQLite
                schemas, and compiled APK binaries generated under your account.
              </p>
            </div>
          )}

          {section === 'terms' && (
            <div className="space-y-4 text-sm text-slate-600 leading-relaxed">
              <p>
                By accessing or using Veyqora AI Studio, you agree to these Terms of Service.
              </p>
              <h2 className="text-base font-bold text-slate-900 pt-2">1. Account & Token Usage</h2>
              <p>
                Free trial accounts receive 100 daily starter tokens across a 5-day introductory window. Paid Top-Up packs
                and Pro subscriptions credit computational tokens that are consumed per AI synthesis, APK compilation,
                image generation, QA suite execution, or GitHub push operation.
              </p>
              <h2 className="text-base font-bold text-slate-900 pt-2">2. Acceptable Use</h2>
              <p>
                Users may not utilize Veyqora to generate malware, phishing applications, automated spam infrastructure,
                or bypass platform rate limits and payment verification controls.
              </p>
              <h2 className="text-base font-bold text-slate-900 pt-2">3. License & Commercial Export</h2>
              <p>
                Generated Flutter, Express, and SQLite codebases may be published commercially on Google Play, internal
                enterprise distribution channels, or GitHub repositories with zero ongoing royalties owed to Veyqora.
              </p>
            </div>
          )}

          {section === 'refund' && (
            <div className="space-y-4 text-sm text-slate-600 leading-relaxed">
              <p>
                We strive for complete transparency and fairness across all Veyqora token top-ups and subscriptions.
              </p>
              <h2 className="text-base font-bold text-slate-900 pt-2">1. Automatic Failure Refunds</h2>
              <p>
                If a synthesis request or APK compilation fails due to a server error after token deduction, our backend
                automatically refunds the exact consumed token amount to your vault.
              </p>
              <h2 className="text-base font-bold text-slate-900 pt-2">2. Monetary Refunds & Cancellations</h2>
              <p>
                Unused Pro subscription charges or unused Top-Up token packs are eligible for a full refund within
                <strong> 7 days</strong> of purchase provided fewer than 10% of the purchased tokens have been consumed.
                Subscriptions can be cancelled anytime before the next billing cycle.
              </p>
              <h2 className="text-base font-bold text-slate-900 pt-2">3. Processing Timeline</h2>
              <p>
                Approved Razorpay refunds are initiated within 2 business days and settle to your original UPI, card, or
                bank account within 5–7 business days depending on your issuing bank.
              </p>
            </div>
          )}

          {section === 'contact' && (
            <div className="space-y-6">
              <p className="text-sm text-slate-600 leading-relaxed">
                Need enterprise custom clusters, billing assistance, or refund support? Send a message directly to our
                engineering and billing desk.
              </p>
              {statusMsg && (
                <div className="p-3.5 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-semibold flex items-center gap-2">
                  <CheckCircle2 size={16} className="shrink-0 text-emerald-600" />
                  <span>{statusMsg}</span>
                </div>
              )}
              {errorMsg && (
                <div className="p-3.5 rounded-2xl bg-rose-50 border border-rose-200 text-rose-800 text-xs font-semibold flex items-center gap-2">
                  <AlertCircle size={16} className="shrink-0 text-rose-600" />
                  <span>{errorMsg}</span>
                </div>
              )}
              <form onSubmit={handleContactSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-700">Full Name</label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your name"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-sm outline-none focus:border-indigo-500 focus:bg-white"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-700">Work or Personal Email</label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@company.com"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-sm outline-none focus:border-indigo-500 focus:bg-white"
                    />
                  </div>
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-700">Topic</label>
                  <select
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-sm outline-none focus:border-indigo-500 focus:bg-white"
                  >
                    <option>Enterprise & Billing Inquiry</option>
                    <option>Razorpay Payment / Refund Support</option>
                    <option>Technical Bug Report</option>
                    <option>Custom Partnership</option>
                  </select>
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-700">Message</label>
                  <textarea
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Describe your inquiry, order ID, or team requirements..."
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-sm outline-none focus:border-indigo-500 focus:bg-white resize-none"
                  />
                </div>
                <button
                  type="submit"
                  disabled={submitting}
                  className="px-6 py-3 rounded-2xl bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 text-white text-xs font-bold flex items-center gap-2 shadow-sm cursor-pointer transition-all"
                >
                  <Send size={14} />
                  <span>{submitting ? 'Submitting...' : 'Submit Inquiry'}</span>
                </button>
              </form>
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}
