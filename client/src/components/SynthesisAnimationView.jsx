import React, { useState, useEffect, useRef } from 'react';
import { 
  Sparkles, Cpu, Layers, CheckCircle2, Terminal, Code2, 
  FastForward, ShieldCheck, Zap, Database, Smartphone, Orbit,
  Flame, HelpCircle, Activity
} from 'lucide-react';

/**
 * SynthesisAnimationView
 * High-tech animated multi-agent synthesis visualization rendered inside
 * the simulated phone screen and chat during code generation.
 * Keeps the user deeply engaged with:
 * - 3D Gyroscope Hologram with rotating orbital rings and pulsing quantum core
 * - Real-time streaming syntax-highlighted code terminal (Dart & Express)
 * - Multi-agent conversation dialogue bubbles
 * - Radial progress ring + live elapsed timer (00:24 / 01:12)
 * - Rotating developer tips & Android 15 / Flutter 3.24 trivia
 * - Fast-forward / instant skip button
 */
export default function SynthesisAnimationView({
  stage = 0,
  stages = [],
  elapsedSeconds = 0,
  totalSeconds = 70,
  onSkip,
  appName = 'Your App',
}) {
  // Streaming code lines generator
  const [codeLines, setCodeLines] = useState([]);
  const [activeTriviaIndex, setActiveTriviaIndex] = useState(0);
  const terminalContainerRef = useRef(null);

  // Rotating developer trivia / Android 15 facts
  const triviaFacts = [
    {
      icon: '🤖',
      topic: 'Android 15 (Vanilla Ice Cream)',
      fact: 'Android 15 mandates edge-to-edge drawing by default for all API 35 target apps, providing an immersive bezel-less UI.',
    },
    {
      icon: '⚡',
      topic: 'Flutter 3.24 & Impeller',
      fact: 'Flutter compiles to native ARM64 with the Impeller GPU engine, eliminating first-run shader compilation jank.',
    },
    {
      icon: '🛡️',
      topic: 'REST & SQLite Ledger',
      fact: 'Every synthesized backend endpoint includes parameterized SQL queries to protect against SQL injections.',
    },
    {
      icon: '🎨',
      topic: 'Material 3 Dynamic Color',
      fact: 'Material You dynamically extracts tonal palettes from user wallpapers for organic, cohesive styling.',
    },
    {
      icon: '📱',
      topic: '6-Screen Native Tree',
      fact: 'Your app features 6 dedicated screens: Home, Explore Catalog, Details, Cart, Tracking, and Profile with stateful Provider navigation.',
    },
  ];

  // Auto-cycle trivia every 5.5 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveTriviaIndex(prev => (prev + 1) % triviaFacts.length);
    }, 5500);
    return () => clearInterval(timer);
  }, [triviaFacts.length]);

  // Dynamic code streaming simulator
  useEffect(() => {
    const codeSnippets = [
      '// [Architect Agent] Parsing requirement models...',
      'import "package:flutter/material.dart";',
      'import "package:provider/provider.dart";',
      '// Configuring 6-screen navigation tree: Home, Explore, Details, Cart, Tracker, Profile',
      'class AppTheme {',
      '  static const primaryColor = Color(0xFF6366F1);',
      '  static const surfaceDark = Color(0xFF0F172A);',
      '}',
      '// [UI Designer Agent] Rendering Material 3 tokens...',
      'ThemeData buildTheme() => ThemeData(',
      '  useMaterial3: true,',
      '  colorScheme: ColorScheme.fromSeed(seedColor: AppTheme.primaryColor),',
      ');',
      '// [Flutter Engineer Agent] Synthesizing reactive widgets...',
      'class CartController extends ChangeNotifier {',
      '  final List<CartItem> _items = [];',
      '  void addItem(Product product, int qty) {',
      '    _items.add(CartItem(product: product, quantity: qty));',
      '    notifyListeners();',
      '  }',
      '}',
      '// [Backend Architect Agent] Compiling Express.js endpoints...',
      'router.post("/api/v1/apps/:id/orders", async (req, res) => {',
      '  const { items, paymentMethod, promoCode } = req.body;',
      '  const order = await db.createOrder({ items, total, status: "processing" });',
      '  res.json({ success: true, orderId: order.id });',
      '});',
      '// [Security & QA Agent] Validating responsive constraints...',
      'assert(MediaQuery.of(context).size.width > 0);',
      '// [AVD Hot-Reload] Mounting bytecode into Android 15 emulator...',
      'Hot-reload active: 6 screens mounted with 0 layout warnings.',
    ];

    let currentIdx = 0;
    const interval = setInterval(() => {
      if (currentIdx < codeSnippets.length) {
        const nextLine = codeSnippets[currentIdx];
        setCodeLines(prev => [...prev.slice(-18), nextLine]);
        currentIdx++;
      }
    }, 1800);

    return () => clearInterval(interval);
  }, []);

  // Auto scroll terminal internally without affecting parent/page scroll
  useEffect(() => {
    if (terminalContainerRef.current) {
      terminalContainerRef.current.scrollTop = terminalContainerRef.current.scrollHeight;
    }
  }, [codeLines]);

  // Compute progress percentage
  const currentStageIndex = Math.min(stage, (stages?.length || 5) - 1);
  const currentStage = stages && stages[currentStageIndex] ? stages[currentStageIndex] : {
    title: 'Multi-Agent Autonomous Pipeline',
    desc: 'Synthesizing application architecture & full-stack code...'
  };

  const calculatedPct = Math.min(99, Math.round((elapsedSeconds / totalSeconds) * 100));

  // Format time display MM:SS
  const formatTime = (secs) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  return (
    <div className="w-full flex-1 min-h-0 flex flex-col justify-between overflow-hidden relative select-none bg-[#07090E] text-slate-100 font-sans">
      {/* Background Cyber Grid & Aurora */}
      <div 
        className="absolute inset-0 pointer-events-none opacity-20"
        style={{
          backgroundImage: `
            linear-gradient(to right, rgba(99, 102, 241, 0.15) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(99, 102, 241, 0.15) 1px, transparent 1px)
          `,
          backgroundSize: '20px 20px',
        }}
      />
      <div className="absolute -top-20 -left-20 w-56 h-56 rounded-full bg-indigo-600/20 blur-3xl pointer-events-none animate-pulse" />
      <div className="absolute -bottom-20 -right-20 w-56 h-56 rounded-full bg-cyan-500/20 blur-3xl pointer-events-none animate-pulse" />

      {/* TOP HEADER: Progress Ring, Time & Skip Button */}
      <div className="px-3 pt-3 pb-2 flex items-center justify-between border-b border-white/10 bg-white/5 backdrop-blur-md relative z-10 shrink-0">
        <div className="flex items-center gap-2">
          {/* Circular Progress Ring */}
          <div className="relative w-8 h-8 flex items-center justify-center">
            <svg className="w-full h-full -rotate-90" viewBox="0 0 36 36">
              <path
                className="text-white/10"
                strokeWidth="3.5"
                stroke="currentColor"
                fill="none"
                d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
              />
              <path
                className="text-indigo-500 transition-all duration-500"
                strokeDasharray={`${calculatedPct}, 100`}
                strokeWidth="3.5"
                strokeLinecap="round"
                stroke="currentColor"
                fill="none"
                d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
              />
            </svg>
            <span className="absolute text-[8px] font-mono font-bold text-indigo-300">
              {calculatedPct}%
            </span>
          </div>

          <div>
            <div className="text-[10px] font-bold tracking-tight text-white flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
              Building {appName || 'App'}
            </div>
            <div className="text-[9px] font-mono text-slate-400">
              {formatTime(elapsedSeconds)} / {formatTime(totalSeconds)}
            </div>
          </div>
        </div>

        {/* Skip Button */}
        {onSkip && (
          <button
            onClick={onSkip}
            className="px-2 py-1 rounded-lg bg-indigo-500/20 hover:bg-indigo-500/30 border border-indigo-500/30 text-indigo-300 hover:text-white text-[9px] font-bold flex items-center gap-1 transition-all cursor-pointer shadow-xs active:scale-95"
            title="Fast forward and finish building immediately"
          >
            <FastForward size={11} />
            <span>Skip Wait</span>
          </button>
        )}
      </div>

      {/* CENTERPIECE: Holographic Gyroscope Orbit & Agent Status */}
      <div className="flex-1 min-h-0 flex flex-col items-center justify-center p-3 relative z-10">
        {/* Hologram Gyroscope Visual */}
        <div className="relative w-28 h-28 flex items-center justify-center my-1">
          {/* Glowing Aura */}
          <div className="absolute w-28 h-28 rounded-full bg-gradient-to-r from-indigo-500/25 via-cyan-500/25 to-purple-500/25 blur-xl animate-pulse" />

          {/* Outer Ring 1 */}
          <div 
            className="absolute w-28 h-28 rounded-full border border-indigo-400/40 border-dashed animate-spin"
            style={{ animationDuration: '9s' }}
          />

          {/* Counter Ring 2 */}
          <div 
            className="absolute w-24 h-24 rounded-full border-2 border-transparent border-t-cyan-400 border-b-indigo-500 animate-spin"
            style={{ animationDuration: '3.5s', animationDirection: 'reverse' }}
          />

          {/* Orbiting Satellite Node */}
          <div 
            className="absolute w-28 h-28 animate-spin"
            style={{ animationDuration: '4.5s' }}
          >
            <div className="w-2.5 h-2.5 rounded-full bg-cyan-400 shadow-[0_0_8px_#22d3ee] -top-1 left-1/2 -translate-x-1/2 absolute" />
          </div>

          {/* Center 3D Chrome Icon */}
          <div className="relative z-10 flex items-center justify-center">
            <img
              src="/veyqora-icon.png"
              alt="Veyqora V"
              className="w-14 h-14 object-contain filter drop-shadow-[0_0_12px_rgba(99,102,241,0.6)]"
              style={{
                animation: 'veyqora-float 3s ease-in-out infinite',
              }}
            />
          </div>
        </div>

        {/* Current Active Agent Badge */}
        <div className="mt-2 text-center space-y-1 max-w-[280px]">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-indigo-500/15 border border-indigo-500/30 text-indigo-300 text-[10px] font-bold uppercase tracking-wider shadow-xs">
            <Sparkles size={11} className="text-cyan-400 animate-spin" style={{ animationDuration: '3s' }} />
            <span>Agent {currentStageIndex + 1}/{stages?.length || 5}: {currentStage.title}</span>
          </div>
          <p className="text-[10.5px] text-slate-300 font-medium leading-tight">
            {currentStage.desc}
          </p>
        </div>

        {/* MINI LIVE CODE TERMINAL (Real-time code stream) */}
        <div className="w-full mt-2.5 rounded-xl bg-black/70 border border-white/10 p-2 shadow-inner font-mono text-[9px] flex flex-col h-28 overflow-hidden relative">
          <div className="flex items-center justify-between pb-1 mb-1 border-b border-white/10 text-[8px] text-slate-400 font-bold shrink-0">
            <span className="flex items-center gap-1 text-emerald-400">
              <Terminal size={10} />
              <span>pipeline.dart:stdout</span>
            </span>
            <span className="text-[7.5px] text-indigo-400 bg-white/5 px-1 rounded">ARM64</span>
          </div>

          <div ref={terminalContainerRef} className="flex-1 overflow-y-auto overscroll-contain space-y-0.5 phone-scroll text-left">
            {codeLines.map((line, idx) => (
              <div 
                key={idx} 
                className={`truncate ${
                  line.startsWith('//') 
                    ? 'text-indigo-400/90 font-semibold' 
                    : line.includes('import') 
                      ? 'text-cyan-400' 
                      : line.includes('router') || line.includes('api')
                        ? 'text-amber-300'
                        : 'text-slate-300'
                }`}
              >
                <span className="text-slate-600 select-none mr-1.5">›</span>
                {line}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* BOTTOM TICKER: Engaging Tech Trivia / Android 15 Insights */}
      <div className="px-3 py-2 bg-white/5 border-t border-white/10 backdrop-blur-md relative z-10 shrink-0">
        <div className="flex items-start gap-2">
          <div className="text-sm shrink-0 pt-0.5">
            {triviaFacts[activeTriviaIndex].icon}
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center justify-between">
              <span className="text-[9px] font-bold text-indigo-300 uppercase tracking-wider">
                {triviaFacts[activeTriviaIndex].topic}
              </span>
              <span className="text-[8px] text-slate-500 font-mono">Tip {activeTriviaIndex + 1}/{triviaFacts.length}</span>
            </div>
            <p className="text-[9.5px] text-slate-300 leading-snug line-clamp-2 mt-0.5">
              {triviaFacts[activeTriviaIndex].fact}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
