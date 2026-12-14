import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Sparkles, ArrowRight, Smartphone, Zap, Shield, 
  Cpu, Activity, CheckCircle2, Award, Heart, Play, 
  Pause, SkipForward, Flame, Star, Volume2, Power, 
  ExternalLink, Code2, Database, Server, RefreshCw, BarChart3, Clock, Layers
} from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import AnimatedBackground from '../components/AnimatedBackground';

export default function ShowcasePage({ 
  tokens, 
  onOpenTokens, 
  user, 
  onOpenAuth 
}) {
  const navigate = useNavigate();

  // Active Demo App in the showcase simulator
  const [activeApp, setActiveApp] = useState('cravedash');
  const [selectedDevice, setSelectedDevice] = useState('iphone'); // 'iphone' | 'pixel' | 'samsung'
  const [phoneScreen, setPhoneScreen] = useState('home'); // 'home' | 'catalog' | 'cart' | 'profile'
  const [isPowerOff, setIsPowerOff] = useState(false);
  const [volume, setVolume] = useState(70);
  const [volumeHud, setVolumeHud] = useState(false);
  const [cartCount, setCartCount] = useState(2);
  const [isPlayingMusic, setIsPlayingMusic] = useState(false);
  const [toastMessage, setToastMessage] = useState(null);

  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 2500);
  };

  const apps = [
    {
      id: 'cravedash',
      name: 'CraveDash Delivery',
      tag: 'Food & Dining',
      icon: '🍔',
      color: '#EA580C',
      items: [
        { name: 'Truffle Mushroom Pizza', price: '$18.50', rating: '4.9', emoji: '🍕' },
        { name: 'Double Wagyu Smash Burger', price: '$16.00', rating: '4.8', emoji: '🍔' },
        { name: 'Salmon Avocado Roll', price: '$22.00', rating: '4.9', emoji: '🍣' },
      ]
    },
    {
      id: 'hypertrade',
      name: 'HyperTrade Crypto',
      tag: 'Fintech & Web3',
      icon: '📈',
      color: '#059669',
      items: [
        { name: 'Bitcoin (BTC)', price: '$67,420', rating: '+5.4%', emoji: '🪙' },
        { name: 'Ethereum (ETH)', price: '$3,490', rating: '+3.2%', emoji: '💎' },
        { name: 'Solana (SOL)', price: '$182.10', rating: '+8.9%', emoji: '⚡' },
      ]
    },
    {
      id: 'pulsefit',
      name: 'PulseFit Workout',
      tag: 'Health & Fitness',
      icon: '⚡',
      color: '#2563EB',
      items: [
        { name: 'Incline Dumbbell Press', price: '4 Sets × 10 Reps', rating: '90s Rest', emoji: '🏋️' },
        { name: 'Weighted Pull-ups', price: '3 Sets × 8 Reps', rating: '60s Rest', emoji: '💪' },
        { name: 'Barbell Back Squat', price: '5 Sets × 5 Reps', rating: '120s Rest', emoji: '🦵' },
      ]
    },
    {
      id: 'studiopulse',
      name: 'StudioPulse Audio',
      tag: 'Spatial Music',
      icon: '🎵',
      color: '#C026D3',
      items: [
        { name: 'Midnight Horizon (Spatial)', price: '3:45 • FLAC 96kHz', rating: 'Lossless', emoji: '🎧' },
        { name: 'Cybernetic Echoes', price: '4:12 • 360 Reality', rating: 'Master', emoji: '🔊' },
        { name: 'Neon Raindrop Reverie', price: '2:58 • Dolby Atmos', rating: 'Atmos', emoji: '🌌' },
      ]
    },
    {
      id: 'nomadlux',
      name: 'NomadLux Retreats',
      tag: 'Travel & Booking',
      icon: '✈️',
      color: '#4F46E5',
      items: [
        { name: 'Amalfi Cliffside Villa', price: '$850 / night', rating: '5.0', emoji: '🏖️' },
        { name: 'Aspen Alpine Chalet', price: '$1,200 / night', rating: '4.9', emoji: '⛷️' },
        { name: 'Kyoto Zen Bamboo Estate', price: '$620 / night', rating: '4.95', emoji: '🎋' },
      ]
    },
    {
      id: 'atomicfocus',
      name: 'AtomicFocus Habits',
      tag: 'Productivity & Habits',
      icon: '🔥',
      color: '#F97316',
      items: [
        { name: 'Morning Pranayama Flow', price: '20 Mins • Done', rating: 'Streak 42', emoji: '🧘' },
        { name: '5km Aerobic Pace Run', price: '24:12 • Done', rating: 'Streak 18', emoji: '🏃' },
        { name: 'Deep Architecture Sprint', price: '4 Hours • Active', rating: 'Streak 90', emoji: '💻' },
      ]
    }
  ];

  const currentApp = apps.find(a => a.id === activeApp) || apps[0];

  const handleVolumeChange = (delta) => {
    setVolume(v => Math.min(100, Math.max(0, v + delta)));
    setVolumeHud(true);
    setTimeout(() => setVolumeHud(false), 1500);
  };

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

      {/* Main Content */}
      <div className="relative z-10 pt-12 pb-16 px-4 sm:px-6 max-w-7xl mx-auto w-full space-y-16">
        
        {/* Header */}
        <div className="text-center space-y-4 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold bg-indigo-50 text-indigo-700 border border-indigo-200/80 shadow-2xs">
            <Award size={13} className="text-indigo-600" />
            <span>COMMUNITY SHOWCASE & BENCHMARKS</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight">
            Production Apps <span className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">Built With Veyqora</span>
          </h1>
          <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
            Interact with live compiled Flutter 3.24 native apps right in your browser. Complete with tactile hardware buttons, real-time state, and backend Express REST connectivity.
          </p>
        </div>

        {/* Live Interactive Simulator & Showcase Stage (Light Theme) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-white border border-slate-200/90 rounded-3xl p-6 sm:p-10 shadow-sm">
          
          {/* Left Column: App Selector & Technical Diagnostics */}
          <div className="lg:col-span-7 space-y-6">
            <div className="space-y-2">
              <span className="text-[11px] font-bold text-indigo-600 uppercase tracking-wider">Select Live Application</span>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                {apps.map(app => (
                  <button
                    key={app.id}
                    onClick={() => {
                      setActiveApp(app.id);
                      setPhoneScreen('home');
                      showToast(`Switched to ${app.name}`);
                    }}
                    className={`p-3 rounded-2xl border text-left transition-all cursor-pointer flex flex-col gap-1 ${
                      activeApp === app.id 
                        ? 'bg-indigo-50/90 border-indigo-500 text-slate-900 shadow-xs' 
                        : 'bg-slate-50 border-slate-200 text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                    }`}
                  >
                    <span className="text-xl">{app.icon}</span>
                    <span className="text-xs font-bold truncate text-slate-900">{app.name}</span>
                    <span className="text-[10px] text-slate-500">{app.tag}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Architecture Metrics Box */}
            <div className="p-5 rounded-2xl bg-slate-50/90 border border-slate-200/90 space-y-4">
              <div className="flex items-center justify-between border-b border-slate-200/80 pb-3">
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
                  <span className="text-xs font-bold text-slate-800">Live Emulation: {currentApp.name}</span>
                </div>
                <span className="text-[11px] font-mono text-emerald-700 font-bold bg-emerald-100/70 px-2 py-0.5 rounded-md">60 FPS Fluid</span>
              </div>

              <div className="grid grid-cols-3 gap-3 text-center">
                <div className="p-3 rounded-xl bg-white border border-slate-200 shadow-2xs">
                  <div className="text-base font-extrabold text-slate-900 font-mono">120ms</div>
                  <div className="text-[10px] text-slate-500 uppercase font-bold mt-0.5">Cold Boot</div>
                </div>
                <div className="p-3 rounded-xl bg-white border border-slate-200 shadow-2xs">
                  <div className="text-base font-extrabold text-slate-900 font-mono">14.2 MB</div>
                  <div className="text-[10px] text-slate-500 uppercase font-bold mt-0.5">RAM Footprint</div>
                </div>
                <div className="p-3 rounded-xl bg-white border border-slate-200 shadow-2xs">
                  <div className="text-base font-extrabold text-slate-900 font-mono">8.4 MB</div>
                  <div className="text-[10px] text-slate-500 uppercase font-bold mt-0.5">APK Binary</div>
                </div>
              </div>

              {/* Hardware Instructions */}
              <div className="flex items-center gap-2 text-[11px] text-slate-600 bg-white p-3 rounded-xl border border-slate-200">
                <Zap size={14} className="text-amber-500 shrink-0" />
                <span>
                  Tip: Use the tactile <strong>Power Button</strong> on the right to turn OLED off/on or <strong>Volume Rockers</strong> to adjust audio level!
                </span>
              </div>
            </div>

            {/* Launch CTA */}
            <div className="flex items-center gap-3 pt-2">
              <button
                onClick={() => navigate('/studio')}
                className="py-3 px-6 rounded-2xl bg-gradient-to-r from-indigo-600 via-indigo-700 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white text-xs font-bold flex items-center gap-2 shadow-sm transition-all active:scale-95 cursor-pointer"
              >
                <span>Edit This App in Veyqora Studio</span>
                <ArrowRight size={14} />
              </button>
              <button
                onClick={() => navigate('/templates')}
                className="py-3 px-4 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold transition-colors cursor-pointer"
              >
                Browse 55+ Templates
              </button>
            </div>
          </div>

          {/* Right Column: Interactive Phone Simulator with Hardware Buttons & Device Switcher */}
          <div className="lg:col-span-5 flex flex-col items-center justify-center gap-4">
            
            {/* Device Model Switcher Tabs */}
            <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-2xl border border-slate-200 text-xs shadow-2xs">
              <button
                onClick={() => { setSelectedDevice('iphone'); showToast('Switched to iPhone 16 Pro (Titanium)'); }}
                className={`px-3 py-1.5 rounded-xl font-bold transition-all cursor-pointer ${
                  selectedDevice === 'iphone' ? 'bg-white text-indigo-600 shadow-xs' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                iPhone 16 Pro
              </button>
              <button
                onClick={() => { setSelectedDevice('pixel'); showToast('Switched to Google Pixel 8 Pro'); }}
                className={`px-3 py-1.5 rounded-xl font-bold transition-all cursor-pointer ${
                  selectedDevice === 'pixel' ? 'bg-white text-indigo-600 shadow-xs' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Pixel 8 Pro
              </button>
              <button
                onClick={() => { setSelectedDevice('samsung'); showToast('Switched to Samsung Galaxy S24'); }}
                className={`px-3 py-1.5 rounded-xl font-bold transition-all cursor-pointer ${
                  selectedDevice === 'samsung' ? 'bg-white text-indigo-600 shadow-xs' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Galaxy S24
              </button>
            </div>

            <div className="relative">
              
              {/* Hardware Button: Volume Up */}
              <button
                onClick={() => handleVolumeChange(10)}
                className="absolute -left-3 top-24 w-1.5 h-10 bg-slate-400 hover:bg-indigo-600 rounded-l-md transition-all active:scale-90 cursor-pointer z-30 shadow-xs"
                title="Volume Up"
              />
              {/* Hardware Button: Volume Down */}
              <button
                onClick={() => handleVolumeChange(-10)}
                className="absolute -left-3 top-38 w-1.5 h-10 bg-slate-400 hover:bg-indigo-600 rounded-l-md transition-all active:scale-90 cursor-pointer z-30 shadow-xs"
                title="Volume Down"
              />
              {/* Hardware Button: Power / Lock Button */}
              <button
                onClick={() => {
                  setIsPowerOff(!isPowerOff);
                  showToast(isPowerOff ? 'Display Turned On' : 'Display Turned Off');
                }}
                className="absolute -right-3 top-28 w-1.5 h-12 bg-slate-400 hover:bg-rose-500 rounded-r-md transition-all active:scale-90 cursor-pointer z-30 shadow-xs"
                title="Power Button (Turn Screen Off/On)"
              />

              {/* Phone Outer Chassis with Dynamic Device Border Radius */}
              <div className={`w-[300px] h-[600px] bg-slate-900 p-3.5 border-4 shadow-2xl relative flex flex-col overflow-hidden transition-all duration-300 ${
                selectedDevice === 'samsung' 
                  ? 'rounded-[32px] border-slate-400' 
                  : selectedDevice === 'pixel'
                  ? 'rounded-[42px] border-slate-500'
                  : 'rounded-[48px] border-slate-300'
              }`}>
                
                {/* Dynamic Camera Notch / Island based on Device */}
                {selectedDevice === 'iphone' ? (
                  <div className="absolute top-5 left-1/2 -translate-x-1/2 w-24 h-5 rounded-full bg-black border border-slate-800 z-40 flex items-center justify-between px-2.5">
                    <div className="w-2.5 h-2.5 rounded-full bg-slate-900 border border-slate-800 flex items-center justify-center">
                      <div className="w-1 h-1 rounded-full bg-indigo-500" />
                    </div>
                    <div className="w-1.5 h-1.5 rounded-full bg-emerald-500/80" />
                  </div>
                ) : (
                  <div className="absolute top-3.5 left-1/2 -translate-x-1/2 w-3.5 h-3.5 rounded-full bg-black border border-slate-800 z-40 flex items-center justify-center">
                    <div className="w-1.5 h-1.5 rounded-full bg-indigo-900" />
                  </div>
                )}

                {/* Volume HUD Overlay */}
                {volumeHud && (
                  <div className="absolute left-4 top-20 z-50 bg-black/90 border border-slate-700 rounded-xl px-2.5 py-1.5 flex items-center gap-2 animate-fade-in shadow-xl">
                    <Volume2 size={12} className="text-indigo-400" />
                    <div className="w-16 h-1.5 bg-slate-800 rounded-full overflow-hidden">
                      <div className="h-full bg-indigo-500 transition-all" style={{ width: `${volume}%` }} />
                    </div>
                    <span className="text-[9px] font-mono text-white">{volume}%</span>
                  </div>
                )}

                {/* Phone Toast Notification */}
                {toastMessage && (
                  <div className="absolute top-12 left-1/2 -translate-x-1/2 z-50 bg-indigo-600 text-white text-[10px] font-bold px-3 py-1 rounded-full shadow-lg border border-indigo-400/40 backdrop-blur-md animate-fade-in whitespace-nowrap">
                    {toastMessage}
                  </div>
                )}

                {/* OLED Display Area */}
                {isPowerOff ? (
                  <div 
                    onClick={() => {
                      setIsPowerOff(false);
                      showToast('Tap to wake');
                    }}
                    className="w-full h-full bg-black rounded-[36px] flex flex-col items-center justify-center cursor-pointer select-none space-y-2 p-6 text-center"
                  >
                    <Power size={24} className="text-slate-700 animate-pulse" />
                    <span className="text-[11px] font-bold text-slate-600">Display Asleep</span>
                    <span className="text-[9px] text-slate-700">Tap screen or press Power to wake</span>
                  </div>
                ) : (
                  <div className="w-full h-full bg-slate-900 rounded-[36px] flex flex-col overflow-hidden text-slate-100 select-none">
                    
                    {/* Status Bar */}
                    <div className="pt-2 px-6 pb-1 flex items-center justify-between text-[10px] font-bold text-slate-400 shrink-0">
                      <span>9:41</span>
                      <div className="flex items-center gap-1.5">
                        <span className="text-[9px]">5G</span>
                        <div className="w-4 h-2 border border-slate-500 rounded-xs p-0.5 flex items-center">
                          <div className="w-2.5 h-full bg-emerald-400 rounded-xs" />
                        </div>
                      </div>
                    </div>

                    {/* App Header */}
                    <div className="px-4 py-3 border-b border-slate-800 flex items-center justify-between shrink-0 bg-slate-950/40">
                      <div className="flex items-center gap-2">
                        <span className="text-lg">{currentApp.icon}</span>
                        <div>
                          <h4 className="text-xs font-bold text-white">{currentApp.name}</h4>
                          <span className="text-[9px] text-slate-400">{currentApp.tag}</span>
                        </div>
                      </div>
                      <button 
                        onClick={() => {
                          setCartCount(c => c + 1);
                          showToast('Cart Updated');
                        }}
                        className="px-2 py-1 rounded-lg bg-indigo-600/40 text-indigo-300 text-[10px] font-bold hover:bg-indigo-600/60 cursor-pointer"
                      >
                        Cart ({cartCount})
                      </button>
                    </div>

                    {/* App Scrollable Content */}
                    <div className="flex-1 p-3 overflow-y-auto space-y-2.5 scrollbar-none">
                      {currentApp.items.map((item, idx) => (
                        <div 
                          key={idx}
                          className="p-2.5 rounded-2xl bg-slate-950/80 border border-slate-800/80 hover:border-slate-700 flex items-center justify-between transition-all"
                        >
                          <div className="flex items-center gap-2.5">
                            <span className="text-xl">{item.emoji}</span>
                            <div>
                              <div className="text-xs font-bold text-white">{item.name}</div>
                              <div className="text-[10px] text-indigo-400 font-mono">{item.price}</div>
                            </div>
                          </div>
                          <button
                            onClick={() => {
                              setCartCount(c => c + 1);
                              showToast(`Added ${item.name}`);
                            }}
                            className="px-2.5 py-1 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-[10px] font-bold cursor-pointer active:scale-95 transition-all"
                          >
                            + Add
                          </button>
                        </div>
                      ))}

                      {/* Music Playback Card for Audio App */}
                      {activeApp === 'studiopulse' && (
                        <div className="p-3 rounded-2xl bg-gradient-to-r from-fuchsia-950/60 to-purple-950/60 border border-fuchsia-800/40 space-y-2">
                          <div className="flex items-center justify-between text-xs font-bold text-fuchsia-200">
                            <span>Spatial Audio Engine</span>
                            <span className="text-[9px] font-mono text-fuchsia-400">96kHz</span>
                          </div>
                          <div className="flex items-center justify-center gap-3 pt-1">
                            <button 
                              onClick={() => {
                                setIsPlayingMusic(!isPlayingMusic);
                                showToast(isPlayingMusic ? 'Audio Paused' : 'Playing Spatial Audio');
                              }}
                              className="w-8 h-8 rounded-full bg-fuchsia-600 hover:bg-fuchsia-500 flex items-center justify-center text-white cursor-pointer"
                            >
                              {isPlayingMusic ? <Pause size={14} /> : <Play size={14} className="ml-0.5" />}
                            </button>
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Bottom Nav Bar */}
                    <div className="px-6 py-2.5 border-t border-slate-800 flex items-center justify-between text-[10px] font-bold text-slate-500 shrink-0 bg-slate-950">
                      <button 
                        onClick={() => { setPhoneScreen('home'); showToast('Home Screen'); }}
                        className={`cursor-pointer ${phoneScreen === 'home' ? 'text-indigo-400 font-extrabold' : 'hover:text-white'}`}
                      >
                        Home
                      </button>
                      <button 
                        onClick={() => { setPhoneScreen('catalog'); showToast('Catalog Screen'); }}
                        className={`cursor-pointer ${phoneScreen === 'catalog' ? 'text-indigo-400 font-extrabold' : 'hover:text-white'}`}
                      >
                        Catalog
                      </button>
                      <button 
                        onClick={() => { setPhoneScreen('cart'); showToast('Cart Screen'); }}
                        className={`cursor-pointer ${phoneScreen === 'cart' ? 'text-indigo-400 font-extrabold' : 'hover:text-white'}`}
                      >
                        Cart
                      </button>
                      <button 
                        onClick={() => { setPhoneScreen('profile'); showToast('Profile Screen'); }}
                        className={`cursor-pointer ${phoneScreen === 'profile' ? 'text-indigo-400 font-extrabold' : 'hover:text-white'}`}
                      >
                        Profile
                      </button>
                    </div>

                    {/* Home Bar Indicator */}
                    <div className="pb-1.5 flex justify-center bg-slate-950">
                      <div className="w-20 h-1 bg-slate-700 rounded-full" />
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Detailed Performance Comparison Table (Light Theme) */}
        <div className="space-y-6">
          <div className="text-center space-y-2">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
              Veyqora Native vs Traditional App Frameworks
            </h2>
            <p className="text-xs sm:text-sm text-slate-600">
              Rigorous performance benchmarks comparing compiled Flutter 3.24 binaries against standard interpreted web-view wrappers.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-2xs space-y-2">
              <span className="text-xs font-bold text-slate-500 uppercase">App Startup Time</span>
              <div className="text-2xl font-black text-emerald-600 font-mono">120 ms</div>
              <div className="text-[11px] text-slate-500">React Native: ~850 ms (7.1× faster)</div>
            </div>

            <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-2xs space-y-2">
              <span className="text-xs font-bold text-slate-500 uppercase">Rendering Pipeline</span>
              <div className="text-2xl font-black text-indigo-600 font-mono">60-120 FPS</div>
              <div className="text-[11px] text-slate-500">Zero jank with Impeller Engine</div>
            </div>

            <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-2xs space-y-2">
              <span className="text-xs font-bold text-slate-500 uppercase">RAM Consumption</span>
              <div className="text-2xl font-black text-purple-600 font-mono">14.2 MB</div>
              <div className="text-[11px] text-slate-500">WebViews consume 68+ MB</div>
            </div>

            <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-2xs space-y-2">
              <span className="text-xs font-bold text-slate-500 uppercase">Production APK Size</span>
              <div className="text-2xl font-black text-amber-600 font-mono">8.4 MB</div>
              <div className="text-[11px] text-slate-500">Fully treeshaken binary</div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <Footer />
    </div>
  );
}
