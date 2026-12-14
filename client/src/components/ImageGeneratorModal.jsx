import React, { useState } from 'react';
import { 
  X, Sparkles, Image as ImageIcon, Wand2, RefreshCw, Check, 
  Download, Layers, Sliders, Eye, CheckCircle2
} from 'lucide-react';
import { apiFetch } from '../utils/api';

/**
 * ImageGeneratorModal
 * AI-powered image studio that generates photorealistic and stylized visual assets
 * for app items and hero banners, updating the phone simulator in real-time.
 */
export default function ImageGeneratorModal({ 
  isOpen, 
  onClose, 
  appData, 
  onUpdateApp,
  tokens = 100,
  onDeductTokens,
  onSyncTokens,
  onOpenTokens
}) {
  const [selectedTarget, setSelectedTarget] = useState('hero'); // 'hero' | itemId
  const [promptText, setPromptText] = useState('');
  const [selectedStyle, setSelectedStyle] = useState('photorealistic');
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedImage, setGeneratedImage] = useState(null);
  const [appliedToast, setAppliedToast] = useState(false);
  const [tokenError, setTokenError] = useState(null);

  if (!isOpen) return null;

  const items = appData?.items || [];
  const currentItem = selectedTarget === 'hero' ? null : items.find(i => String(i.id) === String(selectedTarget));

  // Initialize or update prompt when target changes
  const handleSelectTarget = (targetId) => {
    setSelectedTarget(targetId);
    setGeneratedImage(null);
    setTokenError(null);
    if (targetId === 'hero') {
      setPromptText(`Cinematic modern background for ${appData?.name || 'Mobile App'}, premium lighting, commercial photography`);
    } else {
      const itm = items.find(i => String(i.id) === String(targetId));
      if (itm) {
        setPromptText(`Professional product photography of ${itm.name}, ${itm.category || ''}, 8k ultra-sharp commercial shot`);
      }
    }
  };

  const handleGenerate = async () => {
    setTokenError(null);
    if (tokens < 8) {
      setTokenError(`Insufficient tokens! 4K Image asset synthesis requires 8 tokens (${tokens} tokens remaining).`);
      if (onOpenTokens) {
        setTimeout(() => onOpenTokens(), 1000);
      }
      return;
    }

    const prompt = promptText.trim() || (selectedTarget === 'hero' ? appData?.name : currentItem?.name) || 'Product';
    setIsGenerating(true);
    try {
      const res = await apiFetch('/api/generate-image', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prompt,
          style: selectedStyle,
          category: currentItem?.category || (selectedTarget === 'hero' ? 'Hero' : 'Product')
        })
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        setTokenError(data.error || 'Image synthesis failed.');
        if (res.status === 402 && onOpenTokens) setTimeout(() => onOpenTokens(), 900);
        return;
      }
      if (typeof data.remainingTokens === 'number' && onSyncTokens) {
        onSyncTokens(data.remainingTokens, 8, '4K AI Image Asset Synthesis');
      } else if (onDeductTokens) {
        await onDeductTokens(8, '4K AI Image Asset Synthesis', true);
      }
      setGeneratedImage(data);
    } catch (err) {
      console.error('Image generation error:', err);
    } finally {
      setIsGenerating(false);
    }
  };

  const handleApplyToApp = () => {
    if (!generatedImage || !appData) return;

    if (selectedTarget === 'hero') {
      const updatedApp = {
        ...appData,
        hero: {
          ...appData.hero,
          heroImageUrl: generatedImage.imageUrl
        }
      };
      onUpdateApp(updatedApp);
    } else {
      const updatedItems = items.map(itm => {
        if (String(itm.id) === String(selectedTarget)) {
          return {
            ...itm,
            imageUrl: generatedImage.imageUrl
          };
        }
        return itm;
      });
      const updatedApp = {
        ...appData,
        items: updatedItems
      };
      onUpdateApp(updatedApp);
    }

    setAppliedToast(true);
    setTimeout(() => {
      setAppliedToast(false);
    }, 2200);
  };

  const styles = [
    { id: 'photorealistic', label: '📸 Photorealistic 4K', desc: 'Commercial studio softbox lighting' },
    { id: '3d_render', label: '🎨 3D Isometric Render', desc: 'Blender clay & smooth ambient shadows' },
    { id: 'cyberpunk', label: '🌆 Cyberpunk Neon', desc: 'Glowing volumetric magenta & cyan' },
    { id: 'minimalist', label: '📐 Minimalist Modern', desc: 'Clean vector aesthetic with pastel tones' },
    { id: 'luxury', label: '💎 Luxury Editorial', desc: 'High-end gold accents & moody contrast' },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-black/70 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="relative w-full max-w-3xl max-h-[92vh] bg-slate-900 border border-slate-800 text-slate-100 rounded-3xl shadow-2xl overflow-hidden flex flex-col font-sans">
        
        {/* HEADER */}
        <div className="px-5 py-3.5 border-b border-slate-800 flex items-center justify-between bg-slate-950 shrink-0">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-amber-500 to-orange-600 text-white flex items-center justify-center shadow-md shadow-amber-950">
              <Sparkles size={17} />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-sm font-bold text-white tracking-tight">AI Visual & Image Studio</h3>
                <span className="px-2 py-0.5 rounded-full text-[9px] font-mono font-bold bg-amber-500/20 text-amber-400 border border-amber-500/30">
                  NEURAL GENERATOR
                </span>
              </div>
              <p className="text-[11px] text-slate-400">
                Generate high-definition commercial imagery for <strong className="text-slate-200">{appData?.name || 'Application'}</strong> items
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
          >
            <X size={16} />
          </button>
        </div>

        {/* MAIN BODY: Two Columns */}
        <div className="flex-1 min-h-0 grid grid-cols-1 md:grid-cols-12 overflow-hidden">
          
          {/* LEFT CONTROLS (7 Cols) */}
          <div className="md:col-span-7 p-4 space-y-3.5 overflow-y-auto border-r border-slate-800 scrollbar-thin">
            
            {/* 1. Target Selector */}
            <div className="space-y-1.5">
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
                Select Target Element in App:
              </label>
              <div className="grid grid-cols-2 gap-1.5">
                <button
                  onClick={() => handleSelectTarget('hero')}
                  className={`p-2.5 rounded-xl border text-left transition-all cursor-pointer flex items-center gap-2 ${
                    selectedTarget === 'hero'
                      ? 'bg-indigo-600/20 border-indigo-500 text-white shadow-xs'
                      : 'bg-slate-800/40 border-slate-800 text-slate-400 hover:text-slate-200'
                  }`}
                >
                  <span className="text-lg">🖼️</span>
                  <div className="min-w-0">
                    <div className="text-xs font-bold truncate">Hero Banner Artwork</div>
                    <div className="text-[9px] text-slate-400">App header background</div>
                  </div>
                </button>

                {items.slice(0, 5).map(item => (
                  <button
                    key={item.id}
                    onClick={() => handleSelectTarget(item.id)}
                    className={`p-2.5 rounded-xl border text-left transition-all cursor-pointer flex items-center gap-2 ${
                      String(selectedTarget) === String(item.id)
                        ? 'bg-indigo-600/20 border-indigo-500 text-white shadow-xs'
                        : 'bg-slate-800/40 border-slate-800 text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    <span className="text-lg">{item.icon || '📦'}</span>
                    <div className="min-w-0">
                      <div className="text-xs font-bold truncate">{item.name}</div>
                      <div className="text-[9px] text-slate-400 font-mono">{item.price}</div>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* 2. Natural Language Prompt */}
            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                  AI Image Synthesis Prompt:
                </label>
                <button
                  onClick={() => {
                    if (selectedTarget === 'hero') {
                      setPromptText(`Cinematic award-winning hero shot for ${appData?.name}, commercial lighting, 8k`);
                    } else if (currentItem) {
                      setPromptText(`Ultra-realistic commercial product shot of ${currentItem.name}, macro softbox lighting, 8k`);
                    }
                  }}
                  className="text-[9px] font-bold text-indigo-400 hover:text-indigo-300 cursor-pointer"
                >
                  Auto-enhance
                </button>
              </div>
              <textarea
                value={promptText}
                onChange={(e) => setPromptText(e.target.value)}
                placeholder="Describe your desired product image (e.g. Ultra sharp macro shot of iced matcha latte with mint on dark stone)..."
                rows={3}
                className="w-full p-2.5 rounded-xl bg-black/60 border border-slate-700 text-white text-xs placeholder:text-slate-500 focus:outline-none focus:border-indigo-500 resize-none font-medium leading-relaxed"
              />
            </div>

            {/* 3. Art Style Selector */}
            <div className="space-y-1.5">
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
                Render Art Style:
              </label>
              <div className="space-y-1">
                {styles.map(s => (
                  <button
                    key={s.id}
                    onClick={() => setSelectedStyle(s.id)}
                    className={`w-full p-2 rounded-xl border text-left transition-all cursor-pointer flex items-center justify-between ${
                      selectedStyle === s.id
                        ? 'bg-amber-500/15 border-amber-500/50 text-white'
                        : 'bg-slate-800/30 border-slate-800 text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    <div>
                      <div className="text-xs font-bold text-slate-200">{s.label}</div>
                      <div className="text-[9px] text-slate-400">{s.desc}</div>
                    </div>
                    {selectedStyle === s.id && <Check size={14} className="text-amber-400" />}
                  </button>
                ))}
              </div>
            </div>

            {/* Token Error Alert */}
            {tokenError && (
              <div className="p-2.5 rounded-xl bg-rose-950/60 border border-rose-800 text-rose-300 text-[11px] font-semibold flex items-center gap-2">
                <AlertCircle size={14} className="text-rose-400 shrink-0" />
                <span>{tokenError}</span>
              </div>
            )}

            {/* Generate Action Button */}
            <button
              onClick={handleGenerate}
              disabled={isGenerating}
              className="w-full py-2.5 rounded-xl bg-gradient-to-r from-amber-500 via-orange-500 to-amber-600 hover:brightness-110 text-white font-bold text-xs shadow-md shadow-amber-950 flex items-center justify-center gap-1.5 cursor-pointer disabled:opacity-50 active:scale-98 transition-all"
            >
              <Wand2 size={13} className={isGenerating ? 'animate-spin' : ''} />
              <span>{isGenerating ? 'Synthesizing 4K Image...' : 'Generate Image with AI (8 Tokens)'}</span>
            </button>
          </div>

          {/* RIGHT PREVIEW & APPLY (5 Cols) */}
          <div className="md:col-span-5 p-4 flex flex-col justify-between overflow-y-auto bg-slate-950/60 scrollbar-thin">
            <div className="space-y-3">
              <div className="flex items-center justify-between border-b border-slate-800 pb-2">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                  Live Image Preview
                </span>
                <span className="text-[9px] font-mono text-emerald-400">1024 × 1024 HD</span>
              </div>

              {/* Image Vessel */}
              <div className="w-full aspect-square rounded-2xl bg-black border border-slate-800 overflow-hidden relative flex items-center justify-center shadow-inner group">
                {isGenerating ? (
                  <div className="p-6 text-center space-y-2">
                    <RefreshCw size={28} className="text-amber-400 animate-spin mx-auto" />
                    <p className="text-xs font-bold text-slate-300">Diffusion Model Processing...</p>
                    <p className="text-[10px] text-slate-500 font-mono">Applying softbox lighting & textures</p>
                  </div>
                ) : generatedImage ? (
                  <img
                    src={generatedImage.imageUrl}
                    alt="AI Generated"
                    className="w-full h-full object-cover animate-in fade-in zoom-in-95 duration-300"
                  />
                ) : (
                  <div className="p-6 text-center space-y-2 text-slate-500">
                    <ImageIcon size={36} className="mx-auto opacity-40" />
                    <p className="text-xs font-medium">Click "Generate Image with AI" to preview here</p>
                  </div>
                )}
              </div>

              {generatedImage && (
                <div className="p-2.5 rounded-xl bg-slate-900 border border-slate-800 text-[10px] space-y-1">
                  <div className="text-slate-400 font-bold">Applied Style Modifier:</div>
                  <p className="text-slate-300 font-mono leading-tight">{generatedImage.styleModifier}</p>
                </div>
              )}
            </div>

            {/* Apply Button */}
            <div className="pt-3 border-t border-slate-800/80 space-y-2">
              <button
                onClick={handleApplyToApp}
                disabled={!generatedImage}
                className="w-full py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 disabled:opacity-40 text-white font-bold text-xs shadow-md cursor-pointer flex items-center justify-center gap-1.5 active:scale-98 transition-all"
              >
                <Check size={14} />
                <span>Apply to Live Phone Simulator</span>
              </button>

              {appliedToast && (
                <div className="p-2 rounded-xl bg-emerald-500/20 border border-emerald-500/30 text-emerald-300 text-[11px] font-bold text-center animate-in zoom-in-95 duration-150 flex items-center justify-center gap-1.5">
                  <CheckCircle2 size={13} />
                  <span>Image updated in Phone Simulator!</span>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* FOOTER */}
        <div className="px-5 py-3 border-t border-slate-800 bg-slate-950 flex items-center justify-between text-xs shrink-0">
          <span className="text-[10px] text-slate-400 font-mono">
            Powered by Veyqora Neural Image Engine v2.8
          </span>
          <button
            onClick={onClose}
            className="px-4 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-bold cursor-pointer transition-colors"
          >
            Done
          </button>
        </div>

      </div>
    </div>
  );
}
