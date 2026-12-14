import React, { useState, useEffect, useRef } from 'react';
import { 
  X, Terminal, CheckCircle2, AlertCircle, Download, 
  QrCode, Smartphone, Cpu, RefreshCw, Copy, Check 
} from 'lucide-react';
import confetti from 'canvas-confetti';
import VeyqoraLoader from './VeyqoraLoader';
import { apiFetch } from '../utils/api';

export default function BuildModal({ 
  isOpen, 
  onClose, 
  appData,
  tokens = 100,
  onDeductTokens,
  onSyncTokens,
  onOpenTokens
}) {
  const [buildStatus, setBuildStatus] = useState('idle'); // idle | building | success | failed
  const [logs, setLogs] = useState([]);
  const [buildResult, setBuildResult] = useState(null);
  const [copiedUrl, setCopiedUrl] = useState(false);
  const terminalContainerRef = useRef(null);

  useEffect(() => {
    if (isOpen && appData) {
      triggerBuild();
    } else {
      setBuildStatus('idle');
      setLogs([]);
      setBuildResult(null);
    }
  }, [isOpen]);

  useEffect(() => {
    if (terminalContainerRef.current) {
      terminalContainerRef.current.scrollTop = terminalContainerRef.current.scrollHeight;
    }
  }, [logs]);

  const triggerBuild = async () => {
    // Check tokens (25 tokens required for resource-intensive APK build)
    if (tokens < 25) {
      setBuildStatus('failed');
      setLogs([
        `[Error] Insufficient tokens! Headless Gradle Android compilation requires 25 tokens.`,
        `[Warning] You currently have ${tokens} tokens remaining in your vault.`,
        `[Action Required] Please upgrade to Pro Subscription (10,000 tokens for ₹799) or purchase a Top-up pack starting at ₹49.`
      ]);
      if (onOpenTokens) {
        setTimeout(() => onOpenTokens(), 1200);
      }
      return;
    }

    setBuildStatus('building');
    setLogs(['[System] Initializing headless Android compilation pipeline...', '[Billing] Validating 25 tokens for Gradle cloud worker allocation...']);
    setBuildResult(null);

    try {
      const response = await apiFetch('/api/build', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          appName: appData.name,
          flutterCode: appData.flutterCode,
        }),
      });

      const data = await response.json();
      if (!response.ok || !data.success) {
        if (response.status === 402 && onOpenTokens) {
          setTimeout(() => onOpenTokens(), 1000);
        }
        throw new Error(data.error || 'Failed to trigger build');
      }

      if (typeof data.remainingTokens === 'number' && onSyncTokens) {
        onSyncTokens(data.remainingTokens, 25, 'Headless Gradle APK Compilation');
      } else if (onDeductTokens) {
        await onDeductTokens(25, 'Headless Gradle APK Compilation', true);
      }

      const buildId = data.buildId;
      setLogs(prev => [...prev, `[System] Compilation job registered: ${buildId}`]);

      // Connect to SSE stream
      const eventSource = new EventSource(`/api/build/stream/${buildId}`);

      eventSource.onmessage = (event) => {
        try {
          const payload = JSON.parse(event.data);
          if (payload.type === 'log') {
            setLogs(prev => [...prev, payload.log]);
          } else if (payload.type === 'complete') {
            eventSource.close();
            if (payload.status === 'success') {
              setBuildStatus('success');
              setBuildResult(payload);
              // Trigger celebration confetti
              confetti({
                particleCount: 120,
                spread: 80,
                origin: { y: 0.6 },
              });
            } else {
              setBuildStatus('failed');
              setBuildResult({ error: payload.error || 'Build failed.' });
            }
          }
        } catch (e) {
          console.error('Error parsing SSE stream:', e);
        }
      };

      eventSource.onerror = () => {
        eventSource.close();
        checkBuildStatusPolling(buildId);
      };

    } catch (err) {
      setBuildStatus('failed');
      setLogs(prev => [...prev, `[ERROR] ${err.message}`]);
    }
  };

  const checkBuildStatusPolling = async (buildId) => {
    try {
      const res = await fetch(`/api/build/status/${buildId}`);
      const data = await res.json();
      if (data.status === 'success') {
        setBuildStatus('success');
        setBuildResult(data);
        confetti();
      } else if (data.status === 'failed') {
        setBuildStatus('failed');
        setBuildResult({ error: data.error });
      } else {
        setTimeout(() => checkBuildStatusPolling(buildId), 2000);
      }
    } catch (e) {
      setBuildStatus('failed');
    }
  };

  const copyApkLink = () => {
    if (buildResult?.apkUrl) {
      navigator.clipboard.writeText(buildResult.apkUrl);
      setCopiedUrl(true);
      setTimeout(() => setCopiedUrl(false), 2000);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-in fade-in duration-200">
      <div className="relative w-full max-w-2xl bg-[#0D121F] border border-slate-700/80 rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        {/* Modal Header */}
        <div className="px-6 py-4 border-b border-slate-800 flex items-center justify-between bg-slate-900/60">
          <div className="flex items-center gap-2.5">
            <img src="/veyqora-icon.png" alt="Veyqora" className="w-8 h-8 object-contain" />
            <div>
              <h2 className="text-base font-bold text-white flex items-center gap-2">
                Veyqora APK Compiler
                {buildStatus === 'building' && (
                  <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-amber-500/10 text-amber-400 border border-amber-500/20 flex items-center gap-1">
                    <RefreshCw size={10} className="animate-spin" /> Compiling...
                  </span>
                )}
                {buildStatus === 'success' && (
                  <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 flex items-center gap-1">
                    <CheckCircle2 size={10} /> Ready to Install
                  </span>
                )}
              </h2>
              <p className="text-xs text-slate-400">Target: {appData?.name || 'Application'}.apk (Veyqora Engine)</p>
            </div>
          </div>
          <button 
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
          >
            <X size={18} />
          </button>
        </div>

        {/* Modal Content */}
        <div className="p-6 space-y-5 overflow-y-auto flex-1">
          {/* Active Compilation Loader */}
          {buildStatus === 'building' && (
            <div className="p-4 rounded-2xl bg-slate-900/80 border border-slate-800">
              <VeyqoraLoader
                size="sm"
                title="Compiling Android APK Package..."
                subtitle="Gradle is assembling DEX bytecode, linking resources, and generating APK"
              />
            </div>
          )}
          {/* Status Banner */}
          {buildStatus === 'success' && buildResult && (
            <div className="p-4 rounded-2xl bg-gradient-to-r from-emerald-950/40 via-slate-900 to-indigo-950/40 border border-emerald-500/30 flex flex-col md:flex-row items-center gap-5">
              {/* QR Code */}
              {buildResult.qrCodeData && (
                <div className="bg-white p-2.5 rounded-2xl shadow-xl shrink-0 flex flex-col items-center">
                  <img 
                    src={buildResult.qrCodeData} 
                    alt="Scan to Install" 
                    className="w-28 h-28 object-contain" 
                  />
                  <span className="text-[10px] font-bold text-slate-800 mt-1 flex items-center gap-1">
                    <QrCode size={11} /> Scan with Mobile
                  </span>
                </div>
              )}

              {/* Action Buttons */}
              <div className="space-y-2.5 flex-1 w-full text-center md:text-left">
                <div className="space-y-1">
                  <h3 className="text-base font-bold text-white flex items-center justify-center md:justify-start gap-2">
                    <CheckCircle2 size={18} className="text-emerald-400" />
                    APK Successfully Built!
                  </h3>
                  <p className="text-xs text-slate-300">
                    Compiled in <span className="font-semibold text-emerald-400">{buildResult.durationSec || 24} seconds</span> • Size: <span className="font-semibold text-white">{buildResult.fileSizeMb || '18.4'} MB</span>
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2 pt-1 justify-center md:justify-start">
                  <a
                    href={buildResult.apkUrl}
                    download
                    className="px-4 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs shadow-lg shadow-emerald-500/20 flex items-center gap-2 transition-all active:scale-95"
                  >
                    <Download size={14} />
                    Download APK ({buildResult.fileSizeMb} MB)
                  </a>

                  <button
                    onClick={copyApkLink}
                    className="px-3.5 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-medium text-xs border border-slate-700 flex items-center gap-1.5 transition-all"
                  >
                    {copiedUrl ? <Check size={14} className="text-emerald-400" /> : <Copy size={14} />}
                    {copiedUrl ? 'Copied Link' : 'Copy APK URL'}
                  </button>
                </div>

                <div className="text-[11px] text-slate-400 flex items-center justify-center md:justify-start gap-1">
                  <span>💡 Tip: Scan the QR code or send this APK to your phone to install directly!</span>
                </div>
              </div>
            </div>
          )}

          {buildStatus === 'failed' && (
            <div className="p-4 rounded-xl bg-rose-950/40 border border-rose-500/30 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <AlertCircle size={20} className="text-rose-400" />
                <div>
                  <h4 className="text-sm font-bold text-white">Compilation Interrupted</h4>
                  <p className="text-xs text-rose-300">{buildResult?.error || 'Check build logs below.'}</p>
                </div>
              </div>
              <button
                onClick={triggerBuild}
                className="px-3 py-1.5 rounded-lg bg-rose-500 hover:bg-rose-400 text-white font-bold text-xs"
              >
                Retry Build
              </button>
            </div>
          )}

          {/* Terminal Console */}
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs text-slate-400">
              <span className="flex items-center gap-1.5 font-mono">
                <Terminal size={14} className="text-slate-500" />
                Gradle & Android Build Telemetry
              </span>
              <span className="font-mono text-[11px] text-slate-500">
                {logs.length} lines logged
              </span>
            </div>

            <div ref={terminalContainerRef} className="bg-[#070A11] border border-slate-800/80 rounded-2xl p-4 font-mono text-xs text-slate-300 h-64 overflow-y-auto overscroll-contain space-y-1 scrollbar-thin">
              {logs.map((log, idx) => (
                <div 
                  key={idx}
                  className={`leading-relaxed ${
                    log.includes('✓') || log.includes('success') 
                      ? 'text-emerald-400 font-semibold' 
                      : log.includes('error') || log.includes('failed') || log.includes('✗')
                      ? 'text-rose-400' 
                      : log.includes('WARNING')
                      ? 'text-amber-400'
                      : 'text-slate-300'
                  }`}
                >
                  {log}
                </div>
              ))}
              {buildStatus === 'building' && (
                <div className="flex items-center gap-2 text-slate-500 py-1">
                  <RefreshCw size={12} className="animate-spin text-emerald-500" />
                  <span>Processing Gradle tasks (assembleDebug)...</span>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="px-6 py-3.5 border-t border-slate-800 bg-slate-900/40 flex items-center justify-between text-xs text-slate-400">
          <div className="flex items-center gap-2">
            <Cpu size={14} className="text-slate-500" />
            <span>Built with Flutter 3.38 + Android SDK 36</span>
          </div>
          <button
            onClick={onClose}
            className="px-4 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-white font-medium text-xs transition-colors"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
