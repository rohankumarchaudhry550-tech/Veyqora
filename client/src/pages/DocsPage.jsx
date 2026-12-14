import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Sparkles, Terminal, Code2, Database, Server, 
  Smartphone, Shield, Zap, Copy, Check, Play, 
  ChevronRight, ArrowRight, Activity, Layers, Cpu, ExternalLink,
  BookOpen, FileCode, CheckCircle2
} from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import AnimatedBackground from '../components/AnimatedBackground';

export default function DocsPage({ 
  tokens, 
  onOpenTokens, 
  user, 
  onOpenAuth 
}) {
  const navigate = useNavigate();
  const [activeSection, setActiveSection] = useState('quickstart');
  const [copiedKey, setCopiedKey] = useState(null);

  // Live REST API Explorer State
  const [selectedEndpoint, setSelectedEndpoint] = useState('/api/health');
  const [apiMethod, setApiMethod] = useState('GET');
  const [apiResponse, setApiResponse] = useState(null);
  const [apiLoading, setApiLoading] = useState(false);
  const [apiLatency, setApiLatency] = useState(null);
  const [apiStatus, setApiStatus] = useState(null);

  const availableEndpoints = [
    { method: 'GET', path: '/api/health', desc: 'Backend health check and server uptime' },
    { method: 'GET', path: '/api/tokens/balance', desc: 'Query current user token balance & tier' },
    { method: 'GET', path: '/api/ai/agents', desc: 'List active 4-Agent mesh and status' },
    { method: 'GET', path: '/api/templates', desc: 'List curated production templates' },
    { method: 'GET', path: '/api/projects', desc: 'List persistent user projects in SQLite' },
  ];

  const handleExecuteApi = async () => {
    setApiLoading(true);
    setApiResponse(null);
    const start = performance.now();
    try {
      const res = await fetch(selectedEndpoint);
      const data = await res.json();
      const elapsed = Math.round(performance.now() - start);
      setApiLatency(elapsed);
      setApiStatus(res.status);
      setApiResponse(data);
    } catch (err) {
      const elapsed = Math.round(performance.now() - start);
      setApiLatency(elapsed);
      setApiStatus(500);
      setApiResponse({ error: err.message || 'Network request failed' });
    } finally {
      setApiLoading(false);
    }
  };

  const copyCode = (key, text) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 2000);
  };

  const sections = [
    { id: 'quickstart', label: '🚀 Quickstart & Overview' },
    { id: 'agent-mesh', label: '🤖 4-Agent Mesh Architecture' },
    { id: 'flutter-engine', label: '📱 Flutter 3.24 Multi-Screen' },
    { id: 'backend-rest', label: '⚡ Express & SQLite Backend' },
    { id: 'api-explorer', label: '🧪 Live REST API Tester' },
    { id: 'token-economy', label: '🪙 Token System & Quotas' },
    { id: 'github-cicd', label: '📦 GitHub Push & CI/CD' },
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

      {/* Main Container */}
      <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 py-12 flex-1">
        
        {/* Header */}
        <div className="mb-10 space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold bg-indigo-50 text-indigo-700 border border-indigo-200/80 shadow-2xs">
            <Code2 size={13} className="text-indigo-600" />
            <span>DEVELOPER DOCUMENTATION & ARCHITECTURE</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Veyqora Technical Manual
          </h1>
          <p className="text-slate-600 text-sm max-w-2xl leading-relaxed">
            Deep dive into the 4-Agent compiler mesh, Flutter 3.24 multi-screen widget trees, Express REST scaffolding, and interactive API endpoints.
          </p>
        </div>

        {/* Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Sticky Sidebar (Light Theme) */}
          <div className="lg:col-span-3 sticky top-24 space-y-2 bg-white border border-slate-200/90 p-3 rounded-2xl shadow-xs">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider px-3">Documentation Index</span>
            <div className="space-y-1">
              {sections.map(s => (
                <button
                  key={s.id}
                  onClick={() => setActiveSection(s.id)}
                  className={`w-full text-left px-3 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer flex items-center justify-between ${
                    activeSection === s.id 
                      ? 'bg-indigo-600 text-white shadow-xs font-bold' 
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                  }`}
                >
                  <span>{s.label}</span>
                  {activeSection === s.id && <ChevronRight size={13} />}
                </button>
              ))}
            </div>

            <div className="pt-4 border-t border-slate-100 px-3 pb-1">
              <button
                onClick={() => navigate('/studio')}
                className="w-full py-2 px-3 rounded-xl bg-indigo-50 hover:bg-indigo-100 border border-indigo-100 text-indigo-700 text-xs font-bold flex items-center justify-center gap-2 cursor-pointer transition-colors"
              >
                <span>Open Studio IDE</span>
                <ArrowRight size={12} />
              </button>
            </div>
          </div>

          {/* Right Main Content Panel (Light Theme) */}
          <div className="lg:col-span-9 space-y-8 bg-white border border-slate-200/90 rounded-3xl p-6 sm:p-10 shadow-sm text-slate-800">
            
            {/* 1. QUICKSTART */}
            {activeSection === 'quickstart' && (
              <div className="space-y-6 animate-fade-in">
                <div className="border-b border-slate-100 pb-4">
                  <h2 className="text-2xl font-bold text-slate-900">Quickstart & System Overview</h2>
                  <p className="text-xs text-slate-500 mt-1">From natural language intent to native mobile binary in seconds.</p>
                </div>

                <div className="space-y-4 text-xs sm:text-sm text-slate-600 leading-relaxed">
                  <p>
                    Veyqora is an autonomous software engineering system designed specifically for mobile application development. Unlike simple chatbot wrappers, Veyqora generates production-grade, multi-file codebases comprising:
                  </p>
                  
                  <ul className="list-disc pl-5 space-y-2 text-slate-700">
                    <li><strong className="text-slate-900 font-bold">Flutter 3.24 Material 3 Frontend:</strong> 6 compiled routes with native navigation transitions, state management, and real-time user action handling.</li>
                    <li><strong className="text-slate-900 font-bold">Express.js REST Backend:</strong> Dynamic CRUD routes, parameter verification, CORS, and JSON responses.</li>
                    <li><strong className="text-slate-900 font-bold">SQLite Relational Database:</strong> DDL migrations, relational foreign keys, and seed records.</li>
                  </ul>
                </div>

                <div className="p-4 rounded-2xl bg-slate-900 text-slate-100 space-y-3 shadow-sm">
                  <div className="flex items-center justify-between text-xs text-slate-400">
                    <span className="font-mono text-indigo-400 font-bold">CLI Quickstart</span>
                    <button 
                      onClick={() => copyCode('qs', 'git clone https://github.com/veyqora/studio.git\ncd studio\nnpm install\nnpm run dev')}
                      className="hover:text-white cursor-pointer"
                    >
                      {copiedKey === 'qs' ? <Check size={14} className="text-emerald-400" /> : <Copy size={14} />}
                    </button>
                  </div>
                  <pre className="font-mono text-xs text-slate-200 overflow-x-auto p-2 bg-slate-950/60 rounded-xl leading-relaxed">
{`# Clone and start Veyqora Studio locally
git clone https://github.com/veyqora/studio.git
cd studio
npm install
npm run dev`}
                  </pre>
                </div>
              </div>
            )}

            {/* 2. 4-AGENT MESH */}
            {activeSection === 'agent-mesh' && (
              <div className="space-y-6 animate-fade-in">
                <div className="border-b border-slate-100 pb-4">
                  <h2 className="text-2xl font-bold text-slate-900">4-Agent Autonomous Mesh</h2>
                  <p className="text-xs text-slate-500 mt-1">Parallel orchestration pipeline converting prompts into fullstack codebases.</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-2">
                    <div className="flex items-center gap-2 text-indigo-600 font-bold text-xs">
                      <Cpu size={15} />
                      <span>1. System Architect Agent</span>
                    </div>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      Analyzes prompt intent, decomposes requirements into 6 responsive screens, models user flows, and selects appropriate Material 3 design tokens.
                    </p>
                  </div>

                  <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-2">
                    <div className="flex items-center gap-2 text-emerald-600 font-bold text-xs">
                      <Smartphone size={15} />
                      <span>2. Flutter Compiler Agent</span>
                    </div>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      Generates tree-shaken Flutter Dart widgets, handles dynamic theme seeds, stateful animations, and virtual routing structures.
                    </p>
                  </div>

                  <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-2">
                    <div className="flex items-center gap-2 text-amber-600 font-bold text-xs">
                      <Server size={15} />
                      <span>3. Backend & DB Agent</span>
                    </div>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      Scaffolds Express.js REST endpoints, generates SQLite tables with foreign key constraints, and seeds production-like mock data.
                    </p>
                  </div>

                  <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-2">
                    <div className="flex items-center gap-2 text-fuchsia-600 font-bold text-xs">
                      <Shield size={15} />
                      <span>4. Quality & Verification Agent</span>
                    </div>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      Performs static analysis, ensures zero undefined identifiers, validates screen route bindings, and verifies REST contract compatibility.
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* 3. FLUTTER ENGINE */}
            {activeSection === 'flutter-engine' && (
              <div className="space-y-6 animate-fade-in">
                <div className="border-b border-slate-100 pb-4">
                  <h2 className="text-2xl font-bold text-slate-900">Flutter 3.24 Multi-Screen Architecture</h2>
                  <p className="text-xs text-slate-500 mt-1">Hierarchical screen navigation, tactile feedback, and Material 3 design system.</p>
                </div>

                <div className="p-4 rounded-2xl bg-slate-900 text-slate-100 space-y-3 shadow-sm">
                  <div className="flex items-center justify-between text-xs text-slate-400">
                    <span className="font-mono text-indigo-400 font-bold">lib/main.dart • Compiled Multi-Route Structure</span>
                    <button 
                      onClick={() => copyCode('dart', `import 'package:flutter/material.dart';

void main() => runApp(const VeyqoraProductionApp());

class VeyqoraProductionApp extends StatelessWidget {
  const VeyqoraProductionApp({super.key});

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: 'Veyqora Native',
      debugShowCheckedModeBanner: false,
      theme: ThemeData(
        useMaterial3: true,
        colorScheme: ColorScheme.fromSeed(seedColor: const Color(0xFF6366F1)),
      ),
      initialRoute: '/',
      routes: {
        '/': (context) => const HomeScreen(),
        '/details': (context) => const DetailScreen(),
        '/cart': (context) => const CartScreen(),
        '/profile': (context) => const ProfileScreen(),
      },
    );
  }
}`)}
                      className="hover:text-white cursor-pointer"
                    >
                      {copiedKey === 'dart' ? <Check size={14} className="text-emerald-400" /> : <Copy size={14} />}
                    </button>
                  </div>
                  <pre className="font-mono text-xs text-slate-200 overflow-x-auto p-3 bg-slate-950/60 rounded-xl leading-relaxed">
{`import 'package:flutter/material.dart';

void main() => runApp(const VeyqoraProductionApp());

class VeyqoraProductionApp extends StatelessWidget {
  const VeyqoraProductionApp({super.key});

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: 'Veyqora Native',
      debugShowCheckedModeBanner: false,
      theme: ThemeData(
        useMaterial3: true,
        colorScheme: ColorScheme.fromSeed(seedColor: const Color(0xFF6366F1)),
      ),
      initialRoute: '/',
      routes: {
        '/': (context) => const HomeScreen(),
        '/details': (context) => const DetailScreen(),
        '/cart': (context) => const CartScreen(),
        '/profile': (context) => const ProfileScreen(),
      },
    );
  }
}`}
                  </pre>
                </div>
              </div>
            )}

            {/* 4. BACKEND & SQLITE */}
            {activeSection === 'backend-rest' && (
              <div className="space-y-6 animate-fade-in">
                <div className="border-b border-slate-100 pb-4">
                  <h2 className="text-2xl font-bold text-slate-900">Express.js REST APIs & SQLite Database</h2>
                  <p className="text-xs text-slate-500 mt-1">Lightweight, portable relational persistence with full REST endpoints.</p>
                </div>

                <div className="p-4 rounded-2xl bg-slate-900 text-slate-100 space-y-3 shadow-sm">
                  <div className="flex items-center justify-between text-xs text-slate-400">
                    <span className="font-mono text-emerald-400 font-bold">server/routes.js • Express REST Controller</span>
                    <button 
                      onClick={() => copyCode('node', `import express from 'express';
const router = express.Router();

router.get('/api/v1/items', async (req, res) => {
  const items = await db.all('SELECT * FROM items ORDER BY rating DESC');
  res.json({ success: true, count: items.length, data: items });
});

router.post('/api/v1/orders', async (req, res) => {
  const { userId, total, items } = req.body;
  const result = await db.run(
    'INSERT INTO orders (user_id, total_amount, status) VALUES (?, ?, ?)',
    [userId, total, 'CONFIRMED']
  );
  res.status(201).json({ success: true, orderId: result.lastID });
});

export default router;`)}
                      className="hover:text-white cursor-pointer"
                    >
                      {copiedKey === 'node' ? <Check size={14} className="text-emerald-400" /> : <Copy size={14} />}
                    </button>
                  </div>
                  <pre className="font-mono text-xs text-slate-200 overflow-x-auto p-3 bg-slate-950/60 rounded-xl leading-relaxed">
{`import express from 'express';
const router = express.Router();

router.get('/api/v1/items', async (req, res) => {
  const items = await db.all('SELECT * FROM items ORDER BY rating DESC');
  res.json({ success: true, count: items.length, data: items });
});

router.post('/api/v1/orders', async (req, res) => {
  const { userId, total, items } = req.body;
  const result = await db.run(
    'INSERT INTO orders (user_id, total_amount, status) VALUES (?, ?, ?)',
    [userId, total, 'CONFIRMED']
  );
  res.status(201).json({ success: true, orderId: result.lastID });
});

export default router;`}
                  </pre>
                </div>
              </div>
            )}

            {/* 5. LIVE REST API TESTER (Light Theme) */}
            {activeSection === 'api-explorer' && (
              <div className="space-y-6 animate-fade-in">
                <div className="border-b border-slate-100 pb-4">
                  <h2 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
                    <span>Interactive In-Browser REST API Client</span>
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-700 border border-emerald-200">
                      LIVE
                    </span>
                  </h2>
                  <p className="text-xs text-slate-500 mt-1">
                    Execute real HTTP requests to the running Veyqora backend engine and inspect live status codes and JSON payloads.
                  </p>
                </div>

                {/* API Request Bar */}
                <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200/90 space-y-4">
                  <div className="flex flex-col sm:flex-row items-center gap-2">
                    <span className="px-3 py-2 rounded-xl bg-indigo-100 text-indigo-700 font-mono text-xs font-bold border border-indigo-200">
                      {apiMethod}
                    </span>
                    <select
                      value={selectedEndpoint}
                      onChange={(e) => setSelectedEndpoint(e.target.value)}
                      className="flex-1 w-full bg-white border border-slate-200 rounded-xl px-3 py-2 text-xs font-mono text-slate-800 focus:outline-none focus:border-indigo-500 shadow-2xs"
                    >
                      {availableEndpoints.map(ep => (
                        <option key={ep.path} value={ep.path}>
                          {ep.method} {ep.path} — {ep.desc}
                        </option>
                      ))}
                    </select>
                    <button
                      onClick={handleExecuteApi}
                      disabled={apiLoading}
                      className="w-full sm:w-auto px-5 py-2 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-bold text-xs flex items-center justify-center gap-2 shadow-xs transition-all active:scale-95 cursor-pointer disabled:opacity-50"
                    >
                      {apiLoading ? <Activity size={14} className="animate-spin" /> : <Play size={14} />}
                      <span>{apiLoading ? 'Executing...' : 'Send Request'}</span>
                    </button>
                  </div>

                  {/* Status & Latency Bar */}
                  {apiStatus && (
                    <div className="flex items-center justify-between text-xs pt-2 border-t border-slate-200">
                      <div className="flex items-center gap-2">
                        <span className="text-slate-500 font-mono">Status:</span>
                        <span className={`px-2 py-0.5 rounded-md font-mono font-bold ${
                          apiStatus >= 200 && apiStatus < 300 
                            ? 'bg-emerald-100 text-emerald-800 border border-emerald-200' 
                            : 'bg-rose-100 text-rose-800 border border-rose-200'
                        }`}>
                          {apiStatus} {apiStatus === 200 ? 'OK' : 'Error'}
                        </span>
                      </div>
                      <div className="flex items-center gap-2 text-slate-500 font-mono">
                        <span>Latency:</span>
                        <span className="text-emerald-700 font-bold">{apiLatency} ms</span>
                      </div>
                    </div>
                  )}

                  {/* JSON Response Area */}
                  <div className="space-y-1.5">
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">HTTP Response Body (JSON)</span>
                    <pre className="p-3.5 rounded-xl bg-slate-900 border border-slate-800 font-mono text-xs text-slate-200 max-h-72 overflow-y-auto scrollbar-thin">
                      {apiResponse 
                        ? JSON.stringify(apiResponse, null, 2) 
                        : '// Click "Send Request" to execute endpoint and view live response'}
                    </pre>
                  </div>
                </div>
              </div>
            )}

            {/* 6. TOKEN ECONOMY */}
            {activeSection === 'token-economy' && (
              <div className="space-y-6 animate-fade-in">
                <div className="border-b border-slate-100 pb-4">
                  <h2 className="text-2xl font-bold text-slate-900">Token Economics & Quotas</h2>
                  <p className="text-xs text-slate-500 mt-1">100 Free Starter tokens with zero paywall lockouts.</p>
                </div>

                <div className="space-y-4 text-xs sm:text-sm text-slate-600 leading-relaxed">
                  <p>
                    Every new user receives <strong className="text-amber-600 font-bold">100 Free Tokens</strong> immediately upon launch. Tokens govern inference compute for deep multi-agent synthesis:
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/90 space-y-1">
                      <div className="text-lg font-bold text-amber-600 font-mono">10 Tokens</div>
                      <div className="text-xs font-bold text-slate-900">Multi-Screen Synthesis</div>
                      <div className="text-[11px] text-slate-500">Complete 6-screen Flutter code + Express backend generation.</div>
                    </div>

                    <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/90 space-y-1">
                      <div className="text-lg font-bold text-indigo-600 font-mono">5 Tokens</div>
                      <div className="text-xs font-bold text-slate-900">AI Copilot Refinement</div>
                      <div className="text-[11px] text-slate-500">Iterative widget modification, styling tweaks & bug fixing.</div>
                    </div>

                    <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/90 space-y-1">
                      <div className="text-lg font-bold text-emerald-600 font-mono">0 Tokens</div>
                      <div className="text-xs font-bold text-slate-900">Instant Refill & Reset</div>
                      <div className="text-[11px] text-slate-500">Refill back to 100 anytime using the free refill button.</div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* 7. GITHUB CI/CD */}
            {activeSection === 'github-cicd' && (
              <div className="space-y-6 animate-fade-in">
                <div className="border-b border-slate-100 pb-4">
                  <h2 className="text-2xl font-bold text-slate-900">1-Click GitHub Sync & Standalone APK Builds</h2>
                  <p className="text-xs text-slate-500 mt-1">Seamless repository creation and automated Android CI/CD pipelines.</p>
                </div>

                <div className="space-y-4 text-xs sm:text-sm text-slate-600 leading-relaxed">
                  <p>
                    Veyqora includes an integrated Git engine that writes your full codebase directly to a new private or public GitHub repository under your own account.
                  </p>

                  <div className="p-4 rounded-2xl bg-slate-900 text-slate-100 space-y-2">
                    <span className="text-xs font-bold text-indigo-400 uppercase">Exported Project Structure:</span>
                    <pre className="font-mono text-xs text-slate-300 p-2 bg-slate-950 rounded-xl overflow-x-auto leading-relaxed">
{`my-veyqora-app/
├── android/               # Complete Gradle & AndroidManifest configuration
├── lib/                   # Flutter 3.24 Material 3 widgets & screens
│   ├── main.dart          # Entry point & 6-screen routing table
│   └── screens/           # Home, Details, Cart, Profile, etc.
├── server/                # Express.js REST API & SQLite migrations
│   ├── index.js           # REST endpoints
│   └── database.sqlite    # Relational schema
├── pubspec.yaml           # Flutter dependencies & assets
└── README.md              # Instructions for deployment`}
                    </pre>
                  </div>
                </div>
              </div>
            )}

          </div>
        </div>
      </div>

      {/* Footer */}
      <Footer />
    </div>
  );
}
