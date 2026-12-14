import React, { useState, useEffect } from 'react';
import { 
  X, CheckCircle, AlertTriangle, Play, RefreshCw, ShieldCheck, 
  Terminal, Check, Bug, Server, Database, Smartphone, Activity,
  Clock, ArrowUpRight, Copy, Layers
} from 'lucide-react';

/**
 * AITestSuiteModal
 * Automated AI testing suite for verifying both Express REST APIs and UI screen states.
 */
export default function AITestSuiteModal({ isOpen, onClose, appData }) {
  const [isRunning, setIsRunning] = useState(false);
  const [testResults, setTestResults] = useState(null);
  const [selectedResult, setSelectedResult] = useState(null);
  const [filterCategory, setFilterCategory] = useState('all'); // 'all' | 'api' | 'schema' | 'ui' | 'responsive'
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (isOpen && appData && !testResults) {
      runTests();
    }
  }, [isOpen, appData]);

  if (!isOpen) return null;

  const runTests = async () => {
    setIsRunning(true);
    try {
      const res = await fetch('/api/test-app', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ appData })
      });
      const data = await res.json();
      setTestResults(data);
      if (data.results && data.results.length > 0) {
        setSelectedResult(data.results[0]);
      }
    } catch (err) {
      console.error('Failed to run AI test suite:', err);
    } finally {
      setIsRunning(false);
    }
  };

  const handleCopyPayload = (payload) => {
    navigator.clipboard.writeText(JSON.stringify(payload, null, 2));
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const filteredResults = testResults?.results?.filter(r => {
    if (filterCategory === 'all') return true;
    return r.category === filterCategory;
  }) || [];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-black/70 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="relative w-full max-w-4xl max-h-[92vh] bg-slate-900 border border-slate-800 text-slate-100 rounded-3xl shadow-2xl overflow-hidden flex flex-col font-sans">
        
        {/* MODAL HEADER */}
        <div className="px-5 py-3.5 border-b border-slate-800 flex items-center justify-between bg-slate-950 shrink-0">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-emerald-600 to-teal-500 text-white flex items-center justify-center shadow-md shadow-emerald-950">
              <ShieldCheck size={18} />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-sm font-bold text-white tracking-tight">AI Autonomous Testing & QA Suite</h3>
                <span className="px-2 py-0.5 rounded-full text-[9px] font-mono font-bold bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                  AUTOMATED AGENT
                </span>
              </div>
              <p className="text-[11px] text-slate-400">
                Verifies REST APIs, SQL Schemas, 6-Screen UI routing & Viewports for <strong className="text-slate-200">{appData?.name || 'Application'}</strong>
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={runTests}
              disabled={isRunning}
              className="px-3 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-white text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer shadow-sm active:scale-95"
            >
              <RefreshCw size={12} className={isRunning ? 'animate-spin' : ''} />
              <span>{isRunning ? 'Running Tests...' : 'Run Full Suite'}</span>
            </button>
            <button
              onClick={onClose}
              className="p-1.5 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
            >
              <X size={16} />
            </button>
          </div>
        </div>

        {/* METRICS STRIP */}
        <div className="px-5 py-2.5 bg-slate-950/60 border-b border-slate-800 grid grid-cols-2 sm:grid-cols-4 gap-3 shrink-0">
          <div className="p-2 rounded-xl bg-slate-800/40 border border-slate-800 flex items-center justify-between">
            <div>
              <div className="text-[9px] font-bold text-slate-400 uppercase tracking-wider">Health Score</div>
              <div className="text-sm font-black text-emerald-400 font-mono">
                {testResults ? `${testResults.healthScore}%` : '---'}
              </div>
            </div>
            <Activity size={16} className="text-emerald-500" />
          </div>

          <div className="p-2 rounded-xl bg-slate-800/40 border border-slate-800 flex items-center justify-between">
            <div>
              <div className="text-[9px] font-bold text-slate-400 uppercase tracking-wider">Tests Passed</div>
              <div className="text-sm font-black text-white font-mono">
                {testResults ? `${testResults.passed} / ${testResults.totalTests}` : '---'}
              </div>
            </div>
            <CheckCircle size={16} className="text-emerald-400" />
          </div>

          <div className="p-2 rounded-xl bg-slate-800/40 border border-slate-800 flex items-center justify-between">
            <div>
              <div className="text-[9px] font-bold text-slate-400 uppercase tracking-wider">Total Duration</div>
              <div className="text-sm font-black text-sky-400 font-mono">
                {testResults ? `${testResults.totalDurationMs} ms` : '---'}
              </div>
            </div>
            <Clock size={16} className="text-sky-400" />
          </div>

          <div className="p-2 rounded-xl bg-slate-800/40 border border-slate-800 flex items-center justify-between">
            <div>
              <div className="text-[9px] font-bold text-slate-400 uppercase tracking-wider">Certification</div>
              <div className="text-[11px] font-bold text-emerald-400 truncate">
                {testResults?.certifiedProductionReady ? 'Production Ready ✓' : 'Awaiting Test'}
              </div>
            </div>
            <ShieldCheck size={16} className="text-emerald-400" />
          </div>
        </div>

        {/* CATEGORY TABS FILTER */}
        <div className="px-5 py-2 border-b border-slate-800 flex items-center gap-1.5 shrink-0 overflow-x-auto no-scrollbar">
          {[
            { id: 'all', label: 'All Tests' },
            { id: 'api', label: 'REST APIs (Endpoints)' },
            { id: 'schema', label: 'SQL Schema & Database' },
            { id: 'ui', label: 'UI Screen Routing' },
            { id: 'responsive', label: 'Hardware Breakpoints' },
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setFilterCategory(tab.id)}
              className={`px-3 py-1 rounded-xl text-xs font-bold transition-all cursor-pointer whitespace-nowrap ${
                filterCategory === tab.id
                  ? 'bg-indigo-600 text-white shadow-2xs'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* MAIN BODY: Two Columns (Left: Test List, Right: Inspection Details) */}
        <div className="flex-1 min-h-0 grid grid-cols-1 md:grid-cols-12 overflow-hidden">
          {/* Left Test Items List (7 cols) */}
          <div className="md:col-span-7 border-r border-slate-800 overflow-y-auto p-4 space-y-2 scrollbar-thin">
            {isRunning ? (
              <div className="py-16 text-center space-y-3">
                <RefreshCw size={24} className="text-indigo-400 animate-spin mx-auto" />
                <p className="text-xs font-bold text-slate-300">AI Test Agent is executing assertions...</p>
                <p className="text-[10px] text-slate-500 font-mono">Testing HTTP endpoints, SQL schemas & UI state trees</p>
              </div>
            ) : filteredResults.length === 0 ? (
              <div className="py-12 text-center text-slate-500 text-xs">
                No test results available. Click "Run Full Suite" above.
              </div>
            ) : (
              filteredResults.map(r => {
                const isSelected = selectedResult?.id === r.id;
                return (
                  <div
                    key={r.id}
                    onClick={() => setSelectedResult(r)}
                    className={`p-3 rounded-2xl border transition-all cursor-pointer text-left ${
                      isSelected 
                        ? 'bg-slate-800/90 border-indigo-500/80 shadow-md ring-1 ring-indigo-500/30' 
                        : 'bg-slate-900/60 border-slate-800 hover:border-slate-700'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-emerald-400 shadow-[0_0_6px_#34d399]" />
                        <span className="text-xs font-bold text-white font-mono">{r.name}</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <span className="text-[9px] font-mono text-slate-400">{r.durationMs}ms</span>
                        <span className="px-1.5 py-0.5 rounded text-[8px] font-bold bg-emerald-500/20 text-emerald-400 font-mono">
                          {r.status}
                        </span>
                      </div>
                    </div>
                    <p className="text-[10.5px] text-slate-400 mt-1 line-clamp-1">{r.details}</p>
                  </div>
                );
              })
            )}
          </div>

          {/* Right Inspection Details (5 cols) */}
          <div className="md:col-span-5 p-4 flex flex-col justify-between overflow-y-auto bg-slate-950/40 scrollbar-thin">
            {selectedResult ? (
              <div className="space-y-3">
                <div className="flex items-center justify-between border-b border-slate-800 pb-2">
                  <div>
                    <span className="text-[9px] font-bold text-slate-400 uppercase tracking-wider">Test Details</span>
                    <h4 className="text-xs font-bold text-white font-mono">{selectedResult.name}</h4>
                  </div>
                  <span className="px-2 py-0.5 rounded-full text-[9px] font-bold bg-emerald-500/20 text-emerald-400 font-mono">
                    {selectedResult.status}
                  </span>
                </div>

                <div className="space-y-1 text-xs">
                  <div className="text-[10px] font-bold text-slate-400">Assertion Narrative:</div>
                  <p className="text-[11px] text-slate-300 bg-slate-900/80 p-2.5 rounded-xl border border-slate-800 leading-relaxed font-mono">
                    {selectedResult.details}
                  </p>
                </div>

                {selectedResult.payload && (
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between text-[10px] font-bold text-slate-400">
                      <span>Inspection Payload:</span>
                      <button
                        onClick={() => handleCopyPayload(selectedResult.payload)}
                        className="text-[9px] text-indigo-400 hover:text-indigo-300 flex items-center gap-1 cursor-pointer"
                      >
                        {copied ? <Check size={11} className="text-emerald-400" /> : <Copy size={11} />}
                        <span>{copied ? 'Copied' : 'Copy JSON'}</span>
                      </button>
                    </div>
                    <pre className="p-3 rounded-xl bg-black/80 border border-slate-800 text-sky-300 text-[10px] font-mono overflow-x-auto max-h-48 scrollbar-thin">
                      {JSON.stringify(selectedResult.payload, null, 2)}
                    </pre>
                  </div>
                )}
              </div>
            ) : (
              <div className="text-center py-12 text-slate-500 text-xs">
                Select a test case to inspect assertion payloads
              </div>
            )}

            {/* Bottom Certification Badge */}
            <div className="pt-3 border-t border-slate-800/80 text-[10px] text-slate-400 flex items-center justify-between">
              <span className="flex items-center gap-1.5 text-emerald-400 font-bold">
                <CheckCircle size={12} />
                <span>AI QA Certified v4.2</span>
              </span>
              <span>Checked on Express Node.js & Android 15</span>
            </div>
          </div>
        </div>

        {/* FOOTER */}
        <div className="px-5 py-3 border-t border-slate-800 bg-slate-950 flex items-center justify-between text-xs shrink-0">
          <div className="flex items-center gap-2 text-slate-400 text-[11px]">
            <Server size={13} className="text-indigo-400" />
            <span>Endpoint: <code className="text-slate-300 font-mono">/api/test-app</code></span>
          </div>
          <button
            onClick={onClose}
            className="px-4 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-bold cursor-pointer transition-colors"
          >
            Close
          </button>
        </div>

      </div>
    </div>
  );
}
