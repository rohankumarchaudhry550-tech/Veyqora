import React, { useState } from 'react';
import { 
  X, Sparkles, Flame, Shield, ShoppingBag, Heart, 
  Rocket, Zap, Crown, Star, Download, Check, Palette 
} from 'lucide-react';

export default function LogoDesignerModal({ isOpen, onClose, appName = 'My App', appTheme }) {
  const [selectedIcon, setSelectedIcon] = useState('Rocket');
  const [shape, setShape] = useState('squircle'); // 'squircle' | 'circle' | 'rounded'
  const [gradient, setGradient] = useState('indigo'); // 'indigo' | 'emerald' | 'amber' | 'crimson' | 'cyan' | 'purple'
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const icons = [
    { name: 'Rocket', comp: <Rocket size={40} /> },
    { name: 'Sparkles', comp: <Sparkles size={40} /> },
    { name: 'Zap', comp: <Zap size={40} /> },
    { name: 'Shield', comp: <Shield size={40} /> },
    { name: 'Crown', comp: <Crown size={40} /> },
    { name: 'Flame', comp: <Flame size={40} /> },
    { name: 'Star', comp: <Star size={40} /> },
    { name: 'ShoppingBag', comp: <ShoppingBag size={40} /> },
    { name: 'Heart', comp: <Heart size={40} /> },
  ];

  const gradients = {
    indigo: 'from-indigo-600 via-indigo-700 to-purple-800',
    emerald: 'from-emerald-500 via-teal-600 to-emerald-800',
    amber: 'from-amber-400 via-orange-500 to-red-600',
    crimson: 'from-rose-500 via-red-600 to-pink-700',
    cyan: 'from-cyan-400 via-sky-500 to-blue-700',
    purple: 'from-purple-500 via-fuchsia-600 to-indigo-800',
  };

  const getShapeRadius = () => {
    if (shape === 'circle') return 'rounded-full';
    if (shape === 'squircle') return 'rounded-[32px]';
    return 'rounded-2xl';
  };

  const handleDownloadSVG = () => {
    const svgContent = `<svg xmlns="http://www.w3.org/2000/svg" width="512" height="512" viewBox="0 0 512 512">
  <defs>
    <linearGradient id="grad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#4F46E5" />
      <stop offset="100%" stop-color="#7C3AED" />
    </linearGradient>
  </defs>
  <rect width="512" height="512" rx="${shape === 'circle' ? '256' : '110'}" fill="url(#grad)" />
  <circle cx="256" cy="256" r="140" fill="white" opacity="0.15" />
  <text x="50%" y="54%" font-family="system-ui, sans-serif" font-weight="900" font-size="160" fill="white" text-anchor="middle" dominant-baseline="middle">
    ${appName.charAt(0).toUpperCase()}
  </text>
</svg>`;

    const blob = new Blob([svgContent], { type: 'image/svg+xml' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${appName.toLowerCase().replace(/[^a-z0-9]/g, '_')}_logo.svg`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="relative w-full max-w-xl bg-white border border-slate-200 rounded-3xl shadow-2xl overflow-hidden flex flex-col">
        {/* Header */}
        <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between bg-slate-50">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-indigo-600 text-white flex items-center justify-center">
              <Palette size={17} />
            </div>
            <div>
              <h3 className="text-base font-bold text-slate-900">In-App Logo Designer</h3>
              <p className="text-xs text-slate-500">Generate high-res launcher icons for {appName}</p>
            </div>
          </div>
          <button onClick={onClose} className="p-1 rounded-lg text-slate-400 hover:text-slate-800">
            <X size={18} />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6 overflow-y-auto">
          {/* Logo Live Showcase */}
          <div className="flex flex-col items-center justify-center py-6 bg-slate-50/80 rounded-2xl border border-slate-200/80">
            <div 
              className={`w-36 h-36 bg-gradient-to-tr ${gradients[gradient]} ${getShapeRadius()} flex items-center justify-center text-white shadow-xl shadow-indigo-500/20 transition-all duration-300 relative overflow-hidden`}
            >
              <div className="absolute inset-0 bg-white/10 opacity-50 backdrop-blur-xs" />
              <div className="relative z-10 flex flex-col items-center">
                {icons.find(i => i.name === selectedIcon)?.comp}
                <span className="text-[11px] font-extrabold uppercase tracking-widest mt-1 text-white/90">
                  {appName.substring(0, 8)}
                </span>
              </div>
            </div>
            <p className="text-xs font-semibold text-slate-600 mt-4">
              HD Adaptive Android Launcher Icon (512x512)
            </p>
          </div>

          {/* Icon Choice */}
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
              Emblem Symbol
            </label>
            <div className="grid grid-cols-9 gap-2">
              {icons.map((ic) => (
                <button
                  key={ic.name}
                  onClick={() => setSelectedIcon(ic.name)}
                  className={`p-2.5 rounded-xl border flex items-center justify-center transition-all cursor-pointer ${
                    selectedIcon === ic.name 
                      ? 'bg-indigo-50 border-indigo-600 text-indigo-600 shadow-xs' 
                      : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  {React.cloneElement(ic.comp, { size: 18 })}
                </button>
              ))}
            </div>
          </div>

          {/* Shape Choice */}
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
              Adaptive Mask Shape
            </label>
            <div className="grid grid-cols-3 gap-2 text-xs font-semibold">
              <button
                onClick={() => setShape('squircle')}
                className={`py-2 px-3 rounded-xl border text-center cursor-pointer ${
                  shape === 'squircle' ? 'bg-indigo-50 border-indigo-600 text-indigo-600' : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
                }`}
              >
                Modern Squircle
              </button>
              <button
                onClick={() => setShape('circle')}
                className={`py-2 px-3 rounded-xl border text-center cursor-pointer ${
                  shape === 'circle' ? 'bg-indigo-50 border-indigo-600 text-indigo-600' : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
                }`}
              >
                Round Circle
              </button>
              <button
                onClick={() => setShape('rounded')}
                className={`py-2 px-3 rounded-xl border text-center cursor-pointer ${
                  shape === 'rounded' ? 'bg-indigo-50 border-indigo-600 text-indigo-600' : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
                }`}
              >
                Rounded Box
              </button>
            </div>
          </div>

          {/* Gradient Palette Choice */}
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
              Color Gradient Theme
            </label>
            <div className="grid grid-cols-6 gap-2">
              {Object.keys(gradients).map((g) => (
                <button
                  key={g}
                  onClick={() => setGradient(g)}
                  className={`h-9 rounded-xl bg-gradient-to-tr ${gradients[g]} border-2 transition-all cursor-pointer ${
                    gradient === g ? 'border-slate-900 scale-105 shadow-md' : 'border-transparent hover:scale-102'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="px-6 py-4 border-t border-slate-200 bg-slate-50 flex items-center justify-between">
          <span className="text-xs text-slate-500 font-medium">Ready for mipmap-xxxhdpi export</span>
          <div className="flex items-center gap-2">
            <button
              onClick={onClose}
              className="px-4 py-2 rounded-xl text-slate-600 hover:text-slate-900 font-semibold text-xs"
            >
              Close
            </button>
            <button
              onClick={handleDownloadSVG}
              className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs shadow-sm flex items-center gap-1.5 cursor-pointer"
            >
              {copied ? <Check size={14} /> : <Download size={14} />}
              {copied ? 'Downloaded Icon!' : 'Download Vector Logo'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
