import React, { useState } from 'react';
import { X, Key, Shield, Sparkles, Check, Cpu, RefreshCw, Zap } from 'lucide-react';

export default function SettingsModal({ isOpen, onClose, apiKey, setApiKey, model, setModel, provider, setProvider }) {
  const [localKey, setLocalKey] = useState(apiKey || '');
  const [localProvider, setLocalProvider] = useState(provider || 'pollinations');
  const [savedToast, setSavedToast] = useState(false);
  const [testing, setTesting] = useState(false);
  const [testResult, setTestResult] = useState(null);

  if (!isOpen) return null;

  const handleTestConnection = async () => {
    setTesting(true);
    setTestResult(null);
    try {
      const res = await fetch('/api/ai/test', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          provider: localProvider,
          apiKey: localKey,
        }),
      });
      const data = await res.json();
      if (data.success && data.connected) {
        setTestResult({ ok: true, msg: `Connected successfully to ${localProvider.toUpperCase()}!` });
      } else {
        setTestResult({ ok: false, msg: data.error || 'Provider responded with warning, fallback agent active.' });
      }
    } catch (err) {
      setTestResult({ ok: false, msg: 'Connection timeout or invalid credentials.' });
    } finally {
      setTesting(false);
    }
  };

  const handleSave = () => {
    setApiKey(localKey);
    setProvider(localProvider);
    localStorage.setItem('veyqora_api_key', localKey);
    localStorage.setItem('veyqora_provider', localProvider);
    setSavedToast(true);
    setTimeout(() => {
      setSavedToast(false);
      onClose();
    }, 800);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-200">
      <div className="relative w-full max-w-md bg-[#0D121F] border border-slate-700/80 rounded-2xl shadow-2xl overflow-hidden p-6 space-y-5">
        <div className="flex items-center justify-between border-b border-slate-800 pb-3">
          <div className="flex items-center gap-2">
            <Cpu size={18} className="text-indigo-400" />
            <h3 className="text-base font-bold text-white">AI Engine & Multi-Agent Mesh</h3>
          </div>
          <button onClick={onClose} className="p-1 rounded-lg text-slate-400 hover:text-white cursor-pointer">
            <X size={16} />
          </button>
        </div>

        <div className="space-y-4 text-xs">
          <div>
            <label className="block text-slate-300 font-semibold mb-1.5">
              AI Provider & Free Model Tier
            </label>
            <select
              value={localProvider}
              onChange={(e) => {
                setLocalProvider(e.target.value);
                setTestResult(null);
              }}
              className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2.5 text-slate-200 outline-none focus:border-indigo-500 font-medium"
            >
              <option value="pollinations">⚡ Pollinations AI (100% Free • No API Key Required)</option>
              <option value="gemini">Google Gemini 1.5/2.0 Flash (Free AI Studio Key)</option>
              <option value="groq">Groq Llama 3.3 70B (Free Ultra-Fast Cloud Tier)</option>
              <option value="openrouter">OpenRouter Free Models (Llama 3.3 / Gemini Free)</option>
            </select>
            <p className="text-[11px] text-slate-400 mt-1">
              Pollinations AI is pre-configured and completely free for immediate code generation.
            </p>
          </div>

          <div>
            <label className="block text-slate-300 font-semibold mb-1.5">
              API Key (Optional for Gemini / Groq / OpenRouter)
            </label>
            <input
              type="password"
              placeholder="Enter your free API key if using custom provider..."
              value={localKey}
              onChange={(e) => {
                setLocalKey(e.target.value);
                setTestResult(null);
              }}
              className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2.5 text-slate-200 outline-none focus:border-indigo-500 placeholder:text-slate-600 font-mono"
            />
            <p className="text-[11px] text-slate-400 mt-1 flex items-center gap-1">
              <Shield size={11} className="text-emerald-400" />
              Credentials are saved securely in your local browser storage.
            </p>
          </div>

          {/* Connection Test Diagnostics */}
          <div className="pt-1 flex items-center justify-between">
            <button
              type="button"
              onClick={handleTestConnection}
              disabled={testing}
              className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white text-[11px] font-semibold border border-slate-700 flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              {testing ? <RefreshCw size={12} className="animate-spin text-indigo-400" /> : <Zap size={12} className="text-amber-400" />}
              <span>{testing ? 'Testing Endpoint...' : 'Test Connection'}</span>
            </button>
            {testResult && (
              <span className={`text-[10px] font-bold ${testResult.ok ? 'text-emerald-400' : 'text-amber-400'}`}>
                {testResult.msg}
              </span>
            )}
          </div>
        </div>

        <div className="pt-2 flex items-center justify-end gap-2 border-t border-slate-800/80">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-xl text-slate-400 hover:text-white font-medium text-xs cursor-pointer"
          >
            Cancel
          </button>
          <button
            onClick={handleSave}
            className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs shadow-md shadow-indigo-600/20 flex items-center gap-1.5 cursor-pointer transition-all active:scale-95"
          >
            {savedToast ? <Check size={14} className="text-emerald-300" /> : <Sparkles size={14} />}
            {savedToast ? 'Saved!' : 'Save Configuration'}
          </button>
        </div>
      </div>
    </div>
  );
}
