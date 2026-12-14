import React from 'react';
import { Link } from 'react-router-dom';
import { Sparkles, Terminal, Shield, Cpu, Zap, Heart, ExternalLink, GitBranch, Database, CheckCircle2, Layers } from 'lucide-react';
import GithubIcon from './GithubIcon';

export default function Footer() {
  return (
    <footer className="w-full border-t border-slate-200/80 bg-white text-slate-600 py-16 px-4 sm:px-6 relative z-10 transition-colors">
      <div className="max-w-7xl mx-auto space-y-12">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8 lg:gap-12">
          
          {/* Brand Col */}
          <div className="col-span-2 space-y-4">
            <Link to="/" className="flex items-center gap-2.5 group">
              <img 
                src="/veyqora-logo.png" 
                alt="Veyqora" 
                className="h-6 object-contain filter contrast-125 transition-transform group-hover:scale-105" 
              />
              <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-indigo-50 text-indigo-600 border border-indigo-100">
                STUDIO 2.0
              </span>
            </Link>
            <p className="text-xs text-slate-500 leading-relaxed max-w-sm">
              The premier autonomous AI IDE for fullstack mobile engineering. Generate production-ready 6-screen Flutter Dart mobile apps, Express REST backends, and relational SQLite databases from natural language prompts.
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                All Engines Operational
              </span>
              <span className="text-[11px] font-mono text-slate-400">v2.4.0 • Flutter 3.24</span>
            </div>
          </div>

          {/* Navigation & Pages */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider">Navigation</h4>
            <ul className="space-y-2 text-xs">
              <li><Link to="/" className="text-slate-600 hover:text-indigo-600 transition-colors">Home Studio</Link></li>
              <li><Link to="/templates" className="text-slate-600 hover:text-indigo-600 transition-colors flex items-center gap-1.5">
                <span>Templates Hub</span>
                <span className="px-1.5 py-0.2 rounded-full text-[9px] bg-indigo-100 text-indigo-700 font-bold">55+ Apps</span>
              </Link></li>
              <li><Link to="/showcase" className="text-slate-600 hover:text-indigo-600 transition-colors">Community Showcase</Link></li>
              <li><Link to="/docs" className="text-slate-600 hover:text-indigo-600 transition-colors">Developer Docs</Link></li>
              <li><Link to="/pricing" className="text-slate-600 hover:text-indigo-600 transition-colors">Pricing &amp; Tokens</Link></li>
              <li><Link to="/studio" className="text-indigo-600 font-semibold hover:text-indigo-700 transition-colors flex items-center gap-1">
                <span>Launch IDE</span>
                <Sparkles size={11} />
              </Link></li>
            </ul>
          </div>

          {/* Technology & Architecture */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider">Technology</h4>
            <ul className="space-y-2 text-xs">
              <li><Link to="/docs#agent-mesh" className="text-slate-600 hover:text-indigo-600 transition-colors">4-Agent AI Mesh</Link></li>
              <li><Link to="/docs#flutter-engine" className="text-slate-600 hover:text-indigo-600 transition-colors">Flutter 3.24 Material 3</Link></li>
              <li><Link to="/docs#backend-rest" className="text-slate-600 hover:text-indigo-600 transition-colors">Express.js REST APIs</Link></li>
              <li><Link to="/docs#backend-rest" className="text-slate-600 hover:text-indigo-600 transition-colors">SQLite3 Migration Engine</Link></li>
              <li><Link to="/docs#api-explorer" className="text-slate-600 hover:text-indigo-600 transition-colors font-semibold text-indigo-600">Interactive API Explorer</Link></li>
              <li><Link to="/docs#github-cicd" className="text-slate-600 hover:text-indigo-600 transition-colors">1-Click GitHub Sync</Link></li>
            </ul>
          </div>

          {/* Platform & Compliance */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider">Trust &amp; Legal</h4>
            <ul className="space-y-2 text-xs">
              <li><Link to="/privacy" className="text-slate-600 hover:text-indigo-600 transition-colors">Privacy Policy</Link></li>
              <li><Link to="/terms" className="text-slate-600 hover:text-indigo-600 transition-colors">Terms of Service</Link></li>
              <li><Link to="/refund-policy" className="text-slate-600 hover:text-indigo-600 transition-colors">Refund &amp; Cancellation</Link></li>
              <li><Link to="/contact" className="text-slate-600 hover:text-indigo-600 transition-colors font-semibold">Contact &amp; Support</Link></li>
              <li><a href="https://github.com" target="_blank" rel="noreferrer" className="text-slate-600 hover:text-slate-900 transition-colors flex items-center gap-1.5">
                <GithubIcon size={13} />
                <span>GitHub</span>
                <ExternalLink size={10} className="text-slate-400" />
              </a></li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar with Tech Badges */}
        <div className="pt-8 border-t border-slate-200/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
          <div className="text-slate-500 flex items-center gap-1.5">
            <span>© 2026 Veyqora AI Technologies Inc. Autonomous Fullstack App IDE.</span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <span className="px-2 py-0.5 rounded-md bg-slate-100 text-slate-700 font-mono text-[10px] border border-slate-200">React 19</span>
            <span className="px-2 py-0.5 rounded-md bg-slate-100 text-slate-700 font-mono text-[10px] border border-slate-200">Tailwind v4</span>
            <span className="px-2 py-0.5 rounded-md bg-slate-100 text-slate-700 font-mono text-[10px] border border-slate-200">Flutter 3.24</span>
            <span className="px-2 py-0.5 rounded-md bg-slate-100 text-slate-700 font-mono text-[10px] border border-slate-200">Node 22 ESM</span>
            <span className="px-2 py-0.5 rounded-md bg-slate-100 text-slate-700 font-mono text-[10px] border border-slate-200">SQLite3 WAL</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
