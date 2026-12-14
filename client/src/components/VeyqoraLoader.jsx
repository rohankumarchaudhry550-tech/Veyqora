import React from 'react';
import { Sparkles, Cpu, Layers, CheckCircle2 } from 'lucide-react';

/**
 * VeyqoraLoader - Futuristic Animated Loader featuring the 3D chrome Veyqora "V" icon
 * Supports variants: 'inline' | 'card' | 'screen' | 'compact' | 'phone'
 */
export default function VeyqoraLoader({
  title = 'Synthesizing Android Architecture...',
  subtitle = 'Veyqora Multi-Agent Autonomous Engine is working',
  stage = 0,
  stages = null,
  size = 'md', // 'sm' | 'md' | 'lg' | 'phone' | 'screen'
  progress = null, // 0 to 100 or null for indeterminate
}) {
  const iconSizes = {
    sm: 'w-10 h-10',
    md: 'w-16 h-16',
    lg: 'w-24 h-24',
    phone: 'w-20 h-20',
    screen: 'w-28 h-28',
  };

  const ringSizes = {
    sm: 'w-14 h-14',
    md: 'w-24 h-24',
    lg: 'w-36 h-36',
    phone: 'w-28 h-28',
    screen: 'w-40 h-40',
  };

  const currentIconSize = iconSizes[size] || iconSizes.md;
  const currentRingSize = ringSizes[size] || ringSizes.md;

  return (
    <div className="flex flex-col items-center justify-center text-center p-4 select-none animate-in fade-in duration-300">
      {/* 3D Animated Icon Vessel */}
      <div className="relative flex items-center justify-center my-3">
        {/* Ambient Neon Aurora Glow */}
        <div 
          className="absolute rounded-full bg-gradient-to-tr from-indigo-500/25 via-purple-500/20 to-cyan-400/25 blur-2xl animate-pulse"
          style={{ width: '140%', height: '140%' }}
        />

        {/* Outer Counter-Rotating Orbit Ring */}
        <div 
          className={`${currentRingSize} absolute rounded-full border border-dashed border-indigo-300/40 animate-spin`}
          style={{ animationDuration: '12s' }}
        />

        {/* Inner Glowing Spinning Ring */}
        <div 
          className={`${currentRingSize} absolute rounded-full border-2 border-transparent border-t-indigo-600 border-r-indigo-400/50 animate-spin`}
          style={{ animationDuration: '2.5s' }}
        />

        {/* Pulse Ripple Wave */}
        <div 
          className={`${currentIconSize} absolute rounded-full bg-indigo-500/10 animate-ping`}
          style={{ animationDuration: '3s' }}
        />

        {/* Centered Chrome "V" Icon with Floating & Glow Effect */}
        <div className="relative z-10 flex items-center justify-center transition-transform hover:scale-105">
          <img
            src="/veyqora-icon.png"
            alt="Veyqora V"
            className={`${currentIconSize} object-contain drop-shadow-[0_8px_16px_rgba(99,102,241,0.25)] filter contrast-110 brightness-105`}
            style={{
              animation: 'veyqora-float 3s ease-in-out infinite',
            }}
          />

          {/* Shimmer Light Sweeper */}
          <div 
            className="absolute inset-0 pointer-events-none rounded-xl overflow-hidden mix-blend-overlay opacity-60"
            style={{
              background: 'linear-gradient(105deg, transparent 20%, rgba(255,255,255,0.8) 50%, transparent 80%)',
              animation: 'veyqora-shimmer 2.2s infinite',
            }}
          />
        </div>
      </div>

      {/* Title & Stage Details */}
      <div className="mt-3 max-w-sm space-y-1 z-10">
        <h4 className="text-xs sm:text-sm font-bold tracking-tight text-slate-800 flex items-center justify-center gap-1.5">
          <Sparkles size={14} className="text-indigo-600 animate-spin" style={{ animationDuration: '4s' }} />
          <span>{title}</span>
        </h4>
        {subtitle && (
          <p className="text-[11px] text-slate-500 font-medium leading-relaxed">
            {subtitle}
          </p>
        )}
      </div>

      {/* Multi-Stage Visual Pill Indicator */}
      {stages && stages.length > 0 && (
        <div className="mt-4 w-full max-w-xs space-y-2">
          {/* Progress bar */}
          <div className="w-full bg-slate-100 rounded-full h-1.5 overflow-hidden border border-slate-200/60 shadow-inner">
            <div 
              className="h-full bg-gradient-to-r from-indigo-600 via-indigo-500 to-cyan-500 rounded-full transition-all duration-700 ease-out"
              style={{ width: `${Math.max(10, ((stage + 1) / stages.length) * 100)}%` }}
            />
          </div>

          {/* Agent Stage Chips */}
          <div className="flex items-center justify-between text-[9px] font-bold text-slate-400 px-1">
            <span>Stage {stage + 1} of {stages.length}</span>
            <span className="text-indigo-600 font-mono">
              {Math.round(((stage + 1) / stages.length) * 100)}%
            </span>
          </div>

          <div className="p-2 rounded-xl bg-indigo-50/70 border border-indigo-100 text-left flex items-start gap-2 shadow-xs">
            <div className="w-4 h-4 rounded-md bg-indigo-600 text-white flex items-center justify-center shrink-0 mt-0.5 text-[9px]">
              {stage + 1}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-[10px] font-bold text-indigo-950 truncate">
                {stages[stage]?.title || 'Processing'}
              </p>
              <p className="text-[9px] text-indigo-700 font-medium line-clamp-1">
                {stages[stage]?.desc || 'Executing automated workflow...'}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Manual progress indicator if supplied without stages */}
      {!stages && progress !== null && (
        <div className="mt-3 w-48 space-y-1">
          <div className="w-full bg-slate-100 rounded-full h-1.5 overflow-hidden border border-slate-200">
            <div 
              className="h-full bg-indigo-600 rounded-full transition-all duration-300"
              style={{ width: `${Math.min(100, Math.max(0, progress))}%` }}
            />
          </div>
          <p className="text-[10px] font-mono text-slate-500 text-right">{Math.round(progress)}%</p>
        </div>
      )}

      {/* Custom Keyframe Styles injected inline */}
      <style>{`
        @keyframes veyqora-float {
          0%, 100% {
            transform: translateY(0px) scale(1);
          }
          50% {
            transform: translateY(-4px) scale(1.03);
          }
        }
        @keyframes veyqora-shimmer {
          0% {
            transform: translateX(-150%);
          }
          100% {
            transform: translateX(150%);
          }
        }
      `}</style>
    </div>
  );
}
