import React from 'react';
import { Cpu, Sparkles, Code2, ShieldCheck, Zap } from 'lucide-react';

export default function AgentMonitor({ activeAgents = [], provider = 'Pollinations (Free Tier)' }) {
  const defaultAgents = [
    {
      name: 'App Architect Agent',
      role: 'System & Navigation Logic',
      icon: <Cpu size={15} className="text-cyan-400" />,
      color: 'border-cyan-500/30 bg-cyan-950/20 text-cyan-300',
      status: 'Ready',
    },
    {
      name: 'UI/UX Designer Agent',
      role: 'Material 3 & Neo Palette',
      icon: <Sparkles size={15} className="text-purple-400" />,
      color: 'border-purple-500/30 bg-purple-950/20 text-purple-300',
      status: 'Ready',
    },
    {
      name: 'Flutter Code Engineer',
      role: 'Android State Synthesis',
      icon: <Code2 size={15} className="text-indigo-400" />,
      color: 'border-indigo-500/30 bg-indigo-950/20 text-indigo-300',
      status: 'Ready',
    },
    {
      name: 'Compiler & QA Agent',
      role: 'Gradle & APK Build Verification',
      icon: <ShieldCheck size={15} className="text-emerald-400" />,
      color: 'border-emerald-500/30 bg-emerald-950/20 text-emerald-300',
      status: 'Ready',
    },
  ];

  return (
    <div className="p-3.5 rounded-2xl bg-slate-900/40 backdrop-blur-md border border-slate-800/80 space-y-3">
      <div className="flex items-center justify-between text-xs">
        <div className="flex items-center gap-1.5 font-semibold text-white">
          <Zap size={13} className="text-amber-400" />
          <span>Autonomous AI Agent Mesh</span>
        </div>
        <span className="px-2 py-0.5 rounded-full text-[10px] font-mono font-medium bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
          API: {provider}
        </span>
      </div>

      <div className="grid grid-cols-2 gap-2">
        {defaultAgents.map((agent, idx) => (
          <div
            key={idx}
            className={`p-2.5 rounded-xl border ${agent.color} flex flex-col justify-between transition-all hover:scale-[1.02]`}
          >
            <div className="flex items-center justify-between">
              {agent.icon}
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            </div>
            <div className="mt-2">
              <h5 className="text-[11px] font-bold text-white leading-tight truncate">
                {agent.name}
              </h5>
              <p className="text-[9px] text-slate-400 truncate mt-0.5">
                {agent.role}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
