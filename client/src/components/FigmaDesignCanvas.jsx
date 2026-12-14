import React, { useState, useEffect, useRef } from 'react';
import { 
  Sparkles, ArrowRight, ChevronLeft, ChevronRight, Play, Pause,
  Layout, Eye, Code2, Check, Copy, Activity, Cpu, Gauge,
  Radio, Zap, Flame, SlidersHorizontal, Layers, Wifi, BatteryCharging,
  Globe, Plane, Music, Volume2, ShieldCheck, Heart, Terminal,
  TrendingUp, BarChart3, Disc, Crosshair, Stethoscope
} from 'lucide-react';

export default function FigmaDesignCanvas({ onLaunchStudio, tokens = 100 }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [viewMode, setViewMode] = useState('visual'); // 'visual' | 'code'
  const [copiedCodeId, setCopiedCodeId] = useState(null);

  // 6 Ultra-Unique, High-Value, Commercial & Sci-Fi Mobile Applications
  const FIGMA_APPS = [
    {
      id: 'app_nexus_jarvis',
      number: '01',
      title: 'Nexus Jarvis: Autonomous Executive Voice AI',
      tagline: 'Siri-style fluid holographic voice orb with multi-agent mission control',
      category: 'Autonomous AI Executive & Voice HUD',
      dimensions: '393 × 852',
      accentColor: '#6366F1',
      badge: 'Voice HUD • 4 Agents Active',
      prompt: 'Build an executive autonomous AI assistant with animated holographic fluid voice orb, multi-agent task execution board, real-time voice transcription waveform, and biometric voice security',
      codeSnippet: `// Flutter Autonomous Voice AI Controller
class NexusJarvisController extends ChangeNotifier {
  final AudioWaveformStream voiceStream;
  String activeAgent = "Market Intelligence Agent";
  bool isListening = true;

  void executeVoiceCommand(String speech) {
    agentMesh.dispatch(speech);
    notifyListeners();
  }
}`,
      content: {
        agentStatus: 'Nexus Voice AI Online',
        voicePrompt: '"Analyze competitor pricing and draft our Series-A memo"',
        agents: [
          { name: 'Market Intel Agent', task: 'Analyzing 14 SaaS competitors', status: 'Done', color: '#10B981' },
          { name: 'Financial Model Agent', task: 'Projecting $2.4M ARR burn curve', status: 'Running', color: '#6366F1' },
          { name: 'Executive Mailer', task: 'Drafted 48 VIP investor memos', status: 'Pending', color: '#F59E0B' }
        ],
        audioBars: [25, 45, 90, 65, 100, 80, 40, 75, 95, 60, 30, 85, 50, 95, 70, 35]
      }
    },
    {
      id: 'app_hypertrade_apex',
      number: '02',
      title: 'HyperTrade Apex: Institutional Quant Terminal',
      tagline: 'Live dark-mode candlestick depth, AI breakout signals & 1-tap leverage',
      category: 'Fintech & Quant Trading',
      dimensions: '390 × 844',
      accentColor: '#10B981',
      badge: 'BTC/USD $68,420 • +14.2%',
      prompt: 'Design a Bloomberg-grade mobile crypto and stock quant trading terminal with live candlestick charts, order book volume depth, AI breakout probability signals, and instant 1-tap trade execution',
      codeSnippet: `// Flutter Institutional Quant Trading Chart
class QuantCandleChart extends StatelessWidget {
  final List<CandleStick> btcCandles;
  final double aiBreakoutProbability = 0.948;

  @override
  Widget build(BuildContext context) {
    return CandlestickChartWidget(
      candles: btcCandles,
      bullishGlow: Color(0xFF10B981),
      leverage: "10x Cross",
    );
  }
}`,
      content: {
        ticker: 'BTC / USD Perp',
        price: '$68,420.50',
        change: '+14.2% ($8,420)',
        aiSignal: 'AI Quant: 94.8% Bullish Breakout Confirmation',
        orderBook: [
          { price: '68,450', size: '14.82 BTC', isAsk: true },
          { price: '68,440', size: '8.40 BTC', isAsk: true },
          { price: '68,420', size: '24.15 BTC', isAsk: false },
          { price: '68,400', size: '32.60 BTC', isAsk: false }
        ],
        pnl: 'Unrealized P&L: +$14,250.00'
      }
    },
    {
      id: 'app_cyber_arena',
      number: '03',
      title: 'CyberArena: Web3 Gaming & 3D Loadout Vault',
      tagline: '3D weapon loadout telemetry, live tournament bracket & squad voice lobby',
      category: 'Esports & Web3 Gaming',
      dimensions: '393 × 852',
      accentColor: '#EC4899',
      badge: '$250k Prize Pool • World Finals',
      prompt: 'Build an esports gaming hub with 3D cybernetic weapon loadout stat sliders, live tournament bracket, squad voice chat lobby, and NFT skin marketplace',
      codeSnippet: `// Flutter Esports Loadout & Tournament Engine
class CyberLoadoutModel extends ChangeNotifier {
  final String weaponName = "Valkyrie Plasma Katana";
  double damage = 94.0;
  double fireRate = 1150.0; // RPM
  double mobility = 88.0;

  void equipSkin(NFTSkin skin) {
    activeSkin = skin;
    notifyListeners();
  }
}`,
      content: {
        tournament: 'CyberChampionship: Grand Finals',
        weaponName: 'Valkyrie Plasma Rifle MK-IV',
        weaponRarity: 'Mythic Holographic Tier',
        stats: [
          { label: 'Damage', val: '94 / 100', pct: 94, color: '#EC4899' },
          { label: 'Fire Rate', val: '1,150 RPM', pct: 88, color: '#8B5CF6' },
          { label: 'Range', val: '450 Meters', pct: 78, color: '#06B6D4' },
          { label: 'Mobility', val: '92% Speed', pct: 92, color: '#10B981' }
        ],
        squadVoice: 'Squad Channel: 4/4 Connected (Rohan, Ghost, Neo, Cipher)'
      }
    },
    {
      id: 'app_aerolux_charter',
      number: '04',
      title: 'AeroLux: On-Demand Jet & Superyacht Fleet',
      tagline: 'Gulfstream G700 flight radar, cabin 3D selector & BlackCard checkout',
      category: 'Ultra-Luxury Mobility & Concierge',
      dimensions: '390 × 844',
      accentColor: '#D97706',
      badge: 'Gulfstream G700 • $38,500',
      prompt: 'Design an ultra-luxury on-demand private jet and yacht charter app with live flight radar telemetry, 3D VIP cabin seat configuration, champagne concierge, and instant BlackCard / crypto booking',
      codeSnippet: `// Flutter Private Jet Charter Engine
class JetFlightBookingSession extends ChangeNotifier {
  final String departure = "JFK (New York)";
  final String arrival = "LBG (Paris Le Bourget)";
  final double flightHours = 6.33;

  Future<void> confirmCharterBooking() async {
    await blackCardGateway.charge(38500.00);
  }
}`,
      content: {
        route: 'JFK (New York) ➔ LBG (Paris)',
        flightTime: '6h 20m Non-stop • Mach 0.90',
        jetModel: 'Gulfstream G700 Executive Suite',
        departureTime: 'Today • 18:30 EST (Private FBO Terminal)',
        amenities: ['Master Stateroom Bed', 'Dom Pérignon & Beluga Caviar', 'Helicopter Transfer Paris'],
        price: '$38,500 Total Charter',
        conciergeStatus: 'VIP Private Attendant Assigned'
      }
    },
    {
      id: 'app_studiopulse_daw',
      number: '05',
      title: 'StudioPulse: 16-Step AI Beat Sequencer DAW',
      tagline: 'Illuminated MPC beat pads, live 128 BPM dial & real-time stem separator',
      category: 'Music Production & Mobile DAW',
      dimensions: '393 × 852',
      accentColor: '#8B5CF6',
      badge: '128 BPM • 16-Step Matrix',
      prompt: 'Create a mobile music production DAW with 16-step glowing beat sequencer pads, BPM tempo dial, master audio equalizer waveforms, and AI stem separator',
      codeSnippet: `// Flutter 16-Step Beat Sequencer Engine
class BeatSequencerProvider extends ChangeNotifier {
  int currentBpm = 128;
  int currentStep = 4;
  final List<List<bool>> padMatrix = List.generate(4, (_) => List.filled(16, false));

  void togglePad(int track, int step) {
    padMatrix[track][step] = !padMatrix[track][step];
    notifyListeners();
  }
}`,
      content: {
        project: 'Cyberpunk Synthwave Project #14',
        bpm: '128 BPM',
        key: 'Key: F Minor',
        tracks: [
          { name: '808 Kick', color: '#EC4899', activeSteps: [0, 4, 8, 12] },
          { name: 'Snare Tight', color: '#8B5CF6', activeSteps: [4, 12] },
          { name: 'Hi-Hat 16th', color: '#06B6D4', activeSteps: [0, 2, 4, 6, 8, 10, 12, 14] },
          { name: 'Bass Synth', color: '#10B981', activeSteps: [0, 6, 8, 14] }
        ],
        aiFeature: 'AI Stem Separator: Vocals, Drums, Bass Extracted'
      }
    },
    {
      id: 'app_medscan_ai',
      number: '06',
      title: 'MedScan AI: 3D Holographic Diagnostic',
      tagline: 'Anatomical organ visualizer, live ECG telemetry & arrhythmia detector',
      category: 'Hospital-Grade Medical Telehealth',
      dimensions: '390 × 844',
      accentColor: '#0284C7',
      badge: '74 BPM • Arrhythmia Clear',
      prompt: 'Build a medical diagnostic app with 3D anatomical organ scanner, live ECG heart monitor telemetry, blood biomarker radar, and 1-tap AI telehealth triage',
      codeSnippet: `// Flutter Real-Time ECG & Diagnostic Controller
class CardiacMonitorProvider extends ChangeNotifier {
  double heartRate = 74.0; // BPM
  double bloodOxygen = 99.2; // %
  bool arrhythmiaDetected = false;

  void connectECGSensor(BluetoothDevice sensor) {
    sensor.streamECGPackets().listen(processCardiacData);
  }
}`,
      content: {
        patient: 'Cardiac Telemetry: Rohan S.',
        heartRate: '74 BPM',
        heartRhythm: 'Normal Sinus Rhythm (0 Arrhythmias)',
        biomarkers: [
          { name: 'Oxygen Saturation', val: '99% SpO₂', status: 'Optimal', color: '#0284C7' },
          { name: 'Blood Pressure', val: '118 / 76 mmHg', status: 'Normal', color: '#10B981' },
          { name: 'Cortisol Index', val: '14.2 ug/dL', status: 'Low Stress', color: '#8B5CF6' }
        ],
        diagnosticSummary: 'Cardiac Vitals 100% Stable • Next Checkup in 30 Days'
      }
    }
  ];

  const activeApp = FIGMA_APPS[currentIndex];

  // Automatic continuous loop (advances every 3.8s unless hovered or interacted with)
  useEffect(() => {
    if (isPaused) return;
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % FIGMA_APPS.length);
    }, 3800);
    return () => clearInterval(interval);
  }, [isPaused, FIGMA_APPS.length]);

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + FIGMA_APPS.length) % FIGMA_APPS.length);
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % FIGMA_APPS.length);
  };

  const handleCopyCode = (id, codeSnippet) => {
    navigator.clipboard.writeText(codeSnippet);
    setCopiedCodeId(id);
    setTimeout(() => setCopiedCodeId(null), 2000);
  };

  const handleLaunchInStudio = (app) => {
    if (onLaunchStudio) {
      onLaunchStudio({
        id: app.id,
        name: app.title.split(':')[0],
        initialPrompt: app.prompt,
      });
    }
  };

  return (
    <section 
      id="figma-showcase" 
      className="py-16 sm:py-24 w-full border-t border-slate-200/80 relative z-10 overflow-hidden bg-slate-50/50"
    >
      {/* SECTION HEADER */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 text-center space-y-3 mb-10">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gradient-to-r from-purple-50 via-indigo-50 to-pink-50 border border-purple-200 text-purple-700 text-xs font-bold shadow-2xs">
          <Layout size={13} className="text-purple-600 animate-pulse" />
          <span>FIGMA PROTOTYPE MATRIX • 3D POP-UP COVERFLOW</span>
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping" />
        </div>
        
        <h2 className="text-3xl sm:text-5xl font-black text-slate-900 tracking-tight">
          What You Can Build in Veyqora. <br className="hidden sm:inline" />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-600 via-indigo-600 to-pink-500">
            Real, Addictive, Next-Gen Mobile Apps.
          </span>
        </h2>
        
        <p className="text-slate-500 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
          From holographic voice AIs to 16-step beat sequencer DAWs and quant trading terminals — explore living Figma prototypes synthesized into 100% production Flutter code.
        </p>
      </div>

      {/* EXPANSIVE FIGMA CANVAS WORKBENCH (Spans Full Page Width) */}
      <div className="w-full max-w-[1440px] mx-auto px-2 sm:px-6">
        <div className="rounded-3xl border-2 border-indigo-200/80 bg-white shadow-2xl shadow-indigo-500/10 overflow-hidden relative backdrop-blur-xl">
          
          {/* FIGMA TOPBAR & CONTROLS */}
          <div className="px-4 sm:px-6 py-3.5 border-b border-slate-200/80 bg-slate-50/95 flex flex-wrap items-center justify-between gap-3 text-xs">
            
            {/* Left: Window Dots & Figma Breadcrumb */}
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-1.5">
                <span className="w-3 h-3 rounded-full bg-rose-400" />
                <span className="w-3 h-3 rounded-full bg-amber-400" />
                <span className="w-3 h-3 rounded-full bg-emerald-400" />
              </div>

              <div className="flex items-center gap-2 border-l border-slate-200 pl-3">
                <span className="px-2 py-0.5 rounded-md bg-purple-100 text-purple-800 font-mono font-bold text-[10px]">
                  FIGMA PROTOTYPE 3D
                </span>
                <span className="font-semibold text-slate-700 hidden sm:inline">
                  Commercial_Masterpieces.fig / Live_Prototypes
                </span>
              </div>
            </div>

            {/* Center: Multiplayer Cursors & Status */}
            <div className="hidden lg:flex items-center gap-3">
              <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-indigo-50 border border-indigo-200 text-indigo-700 text-[10px] font-bold">
                <span className="w-1.5 h-1.5 rounded-full bg-indigo-600 animate-ping" />
                <span>AI Architect</span>
              </div>
              <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-[10px] font-bold">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-600" />
                <span>Flutter Engine</span>
              </div>
              <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-purple-50 border border-purple-200 text-purple-700 text-[10px] font-bold">
                <span className="w-1.5 h-1.5 rounded-full bg-purple-600" />
                <span>Rohan (You)</span>
              </div>
            </div>

            {/* Right: Play/Pause Auto-Loop, View Mode & Navigation */}
            <div className="flex items-center gap-2 sm:gap-3">
              {/* Play/Pause Auto-Rotation Button */}
              <button
                onClick={() => setIsPaused(!isPaused)}
                className={`px-3 py-1.5 rounded-xl border flex items-center gap-1.5 font-bold text-xs transition-all cursor-pointer ${
                  isPaused 
                    ? 'bg-amber-50 border-amber-200 text-amber-800 hover:bg-amber-100' 
                    : 'bg-emerald-50 border-emerald-200 text-emerald-800 hover:bg-emerald-100'
                }`}
                title={isPaused ? "Auto-loop paused (Click to play)" : "Auto-loop active (Click to pause)"}
              >
                {isPaused ? <Play size={12} className="fill-amber-600" /> : <Pause size={12} className="fill-emerald-600" />}
                <span>{isPaused ? 'Paused' : 'Auto 3.8s'}</span>
              </button>

              {/* Visual vs Code Mode */}
              <div className="flex items-center p-0.5 bg-slate-200/80 rounded-xl text-[11px] font-bold text-slate-600">
                <button
                  onClick={() => setViewMode('visual')}
                  className={`px-2.5 py-1 rounded-lg flex items-center gap-1 transition-all cursor-pointer ${
                    viewMode === 'visual' ? 'bg-white text-indigo-600 shadow-2xs' : 'hover:text-slate-900'
                  }`}
                >
                  <Eye size={12} />
                  <span>3D Visuals</span>
                </button>
                <button
                  onClick={() => setViewMode('code')}
                  className={`px-2.5 py-1 rounded-lg flex items-center gap-1 transition-all cursor-pointer ${
                    viewMode === 'code' ? 'bg-white text-indigo-600 shadow-2xs' : 'hover:text-slate-900'
                  }`}
                >
                  <Code2 size={12} />
                  <span>Code</span>
                </button>
              </div>

              {/* Prev / Next Chevrons */}
              <div className="flex items-center gap-1 border-l border-slate-200 pl-2">
                <button
                  onClick={handlePrev}
                  className="w-8 h-8 rounded-xl bg-white border border-slate-200 hover:bg-slate-100 flex items-center justify-center text-slate-700 shadow-2xs cursor-pointer active:scale-95 transition-all"
                  title="Previous Frame"
                >
                  <ChevronLeft size={16} />
                </button>
                <button
                  onClick={handleNext}
                  className="w-8 h-8 rounded-xl bg-white border border-slate-200 hover:bg-slate-100 flex items-center justify-center text-slate-700 shadow-2xs cursor-pointer active:scale-95 transition-all"
                  title="Next Frame"
                >
                  <ChevronRight size={16} />
                </button>
              </div>
            </div>

          </div>

          {/* FIGMA 3D STAGE (Auto-looping 3D Coverflow Container) */}
          <div 
            className="relative w-full py-12 sm:py-16 px-4 overflow-hidden select-none flex flex-col items-center justify-center min-h-[660px]"
            style={{
              backgroundImage: `radial-gradient(#cbd5e1 1.2px, transparent 1.2px)`,
              backgroundSize: '24px 24px',
              backgroundColor: '#F8FAFC',
              perspective: '1300px',
            }}
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
          >
            {/* Live Hover Pause Indicator */}
            {isPaused && (
              <div className="absolute top-4 right-6 px-3 py-1 rounded-full bg-slate-900/80 text-white text-[10px] font-mono font-bold tracking-wider backdrop-blur-md z-40 animate-fade-in flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-ping" />
                <span>INSPECTING • AUTO-LOOP PAUSED</span>
              </div>
            )}

            {/* 3D CAROUSEL TRACK */}
            <div 
              className="relative w-full max-w-5xl h-[530px] flex items-center justify-center"
              style={{ transformStyle: 'preserve-3d' }}
            >
              {FIGMA_APPS.map((app, index) => {
                const total = FIGMA_APPS.length;
                let offset = index - currentIndex;
                if (offset < -Math.floor(total / 2)) offset += total;
                if (offset > Math.floor(total / 2)) offset -= total;

                const isCenter = offset === 0;
                const isHidden = Math.abs(offset) > 2;

                // Responsive X translation calculation
                const xTranslate = offset * 310;
                const zTranslate = isCenter ? 80 : -Math.abs(offset) * 110;
                const yRotate = offset * -18;
                const scale = isCenter ? 1.06 : Math.abs(offset) === 1 ? 0.88 : 0.76;
                const opacity = isCenter ? 1 : Math.abs(offset) === 1 ? 0.72 : Math.abs(offset) === 2 ? 0.35 : 0;
                const zIndex = 30 - Math.abs(offset) * 10;

                return (
                  <div
                    key={app.id}
                    onClick={() => {
                      if (!isCenter) setCurrentIndex(index);
                    }}
                    style={{
                      transform: `translateX(${xTranslate}px) translateZ(${zTranslate}px) rotateY(${yRotate}deg) scale(${scale})`,
                      zIndex,
                      opacity,
                      transition: 'all 0.7s cubic-bezier(0.16, 1, 0.3, 1)',
                      pointerEvents: isHidden ? 'none' : 'auto',
                    }}
                    className={`absolute w-[335px] sm:w-[360px] cursor-pointer will-change-transform ${
                      isCenter ? 'cursor-default' : 'hover:opacity-90'
                    }`}
                  >
                    {/* Top Frame Figma Badge */}
                    <div className="flex items-center justify-between pb-2 px-1 text-xs font-mono">
                      <div className="flex items-center gap-1.5">
                        <span 
                          className="w-2 h-2 rounded-full" 
                          style={{ backgroundColor: app.accentColor }} 
                        />
                        <span className={`font-bold truncate max-w-[210px] ${isCenter ? 'text-indigo-600' : 'text-slate-500'}`}>
                          # {app.number} {app.title.split(':')[0]}
                        </span>
                      </div>
                      <span className="text-[10px] text-slate-400 bg-white/90 border border-slate-200 px-1.5 py-0.5 rounded shadow-2xs">
                        {app.dimensions}
                      </span>
                    </div>

                    {/* Frame Chassis Card */}
                    <div className={`rounded-3xl border-2 transition-all duration-500 bg-white shadow-2xl relative overflow-hidden flex flex-col ${
                      isCenter 
                        ? 'border-indigo-600 ring-4 ring-indigo-500/20 shadow-indigo-500/25' 
                        : 'border-slate-300/80 shadow-slate-300/40'
                    }`}>

                      {/* Figma Blue Corner Selection Handles (Visible on Center Active Frame) */}
                      {isCenter && (
                        <>
                          <div className="absolute top-0 left-0 w-2.5 h-2.5 bg-indigo-600 border border-white z-30 pointer-events-none" />
                          <div className="absolute top-0 right-0 w-2.5 h-2.5 bg-indigo-600 border border-white z-30 pointer-events-none" />
                          <div className="absolute bottom-0 left-0 w-2.5 h-2.5 bg-indigo-600 border border-white z-30 pointer-events-none" />
                          <div className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-indigo-600 border border-white z-30 pointer-events-none" />
                        </>
                      )}

                      {/* Mobile Top Status Bar */}
                      <div className="px-5 pt-3 pb-2 flex items-center justify-between text-[11px] font-bold text-slate-800 bg-white/95 shrink-0 border-b border-slate-100">
                        <span>9:41</span>
                        <div className="w-24 h-4 rounded-full bg-slate-900 mx-auto" />
                        <div className="flex items-center gap-1 text-[10px]">
                          <span>5G</span>
                          <span className="w-4 h-2 border border-slate-700 rounded-sm flex items-center p-0.5">
                            <span className="h-full w-full bg-slate-800 rounded-2xs" />
                          </span>
                        </div>
                      </div>

                      {/* CARD CONTENT (VISUAL OR CODE) */}
                      {viewMode === 'visual' ? (
                        <div className="h-[385px] overflow-y-auto p-4 space-y-3 bg-slate-50/50 select-none">
                          
                          {/* 01. NEXUS JARVIS: AUTONOMOUS EXECUTIVE VOICE AI */}
                          {app.id === 'app_nexus_jarvis' && (
                            <div className="space-y-3">
                              {/* Glowing Siri/Jarvis Voice Orb Header */}
                              <div className="p-4 rounded-2xl bg-gradient-to-br from-slate-950 via-indigo-950 to-slate-900 text-white shadow-md border border-indigo-500/30 text-center space-y-3 relative overflow-hidden">
                                <div className="flex items-center justify-between text-[10px] text-indigo-300 font-mono">
                                  <span>NEXUS HUD</span>
                                  <span className="flex items-center gap-1 text-emerald-400">
                                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
                                    <span>Active Listening</span>
                                  </span>
                                </div>

                                {/* Animated Fluid Holographic Orb */}
                                <div className="relative w-20 h-20 mx-auto my-1 flex items-center justify-center">
                                  <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-indigo-500 via-purple-500 to-cyan-400 opacity-70 blur-md animate-pulse" />
                                  <div className="w-16 h-16 rounded-full bg-gradient-to-br from-indigo-400 via-purple-600 to-pink-500 shadow-inner flex items-center justify-center ring-2 ring-white/40">
                                    <Sparkles size={22} className="text-white animate-spin" style={{ animationDuration: '8s' }} />
                                  </div>
                                </div>

                                {/* Live Audio Waveform Bars */}
                                <div className="flex items-end justify-center gap-1 h-6">
                                  {app.content.audioBars.map((h, i) => (
                                    <div 
                                      key={i} 
                                      className="w-1 rounded-full bg-gradient-to-t from-indigo-500 to-cyan-300"
                                      style={{ height: `${h}%` }}
                                    />
                                  ))}
                                </div>

                                <div className="text-[11px] text-slate-200 italic font-medium">
                                  {app.content.voicePrompt}
                                </div>
                              </div>

                              {/* Autonomous Agent Mesh Execution */}
                              <div className="space-y-1.5">
                                <span className="text-[10px] font-bold text-slate-700 uppercase tracking-wider">Autonomous Agent Tasks</span>
                                {app.content.agents.map((ag, i) => (
                                  <div key={i} className="p-2 rounded-xl bg-white border border-slate-200/90 flex items-center justify-between text-xs">
                                    <div>
                                      <div className="font-bold text-slate-900 text-[11px]">{ag.name}</div>
                                      <div className="text-[10px] text-slate-500">{ag.task}</div>
                                    </div>
                                    <span 
                                      className="text-[9px] font-mono font-bold px-2 py-0.5 rounded"
                                      style={{ backgroundColor: `${ag.color}15`, color: ag.color }}
                                    >
                                      {ag.status}
                                    </span>
                                  </div>
                                ))}
                              </div>
                            </div>
                          )}

                          {/* 02. HYPERTRADE APEX: QUANT TERMINAL */}
                          {app.id === 'app_hypertrade_apex' && (
                            <div className="space-y-3">
                              {/* Candlestick Header */}
                              <div className="p-3.5 rounded-2xl bg-slate-950 text-white shadow-md border border-emerald-500/30 space-y-2">
                                <div className="flex items-center justify-between">
                                  <span className="text-xs font-bold text-emerald-400 font-mono">{app.content.ticker}</span>
                                  <span className="text-[10px] font-bold text-emerald-400 bg-emerald-500/20 px-2 py-0.5 rounded">
                                    {app.content.change}
                                  </span>
                                </div>
                                <div className="text-2xl font-black font-mono tracking-tight text-white">{app.content.price}</div>
                                
                                {/* Realistic Candlestick Bar Graph Preview */}
                                <div className="h-16 flex items-end justify-between gap-1 pt-2 border-t border-slate-800 px-1">
                                  {[
                                    { h: 35, up: true }, { h: 50, up: true }, { h: 42, up: false }, 
                                    { h: 60, up: true }, { h: 55, up: false }, { h: 75, up: true }, 
                                    { h: 68, up: false }, { h: 90, up: true }, { h: 84, up: false }, { h: 98, up: true }
                                  ].map((c, i) => (
                                    <div key={i} className="flex-1 flex flex-col items-center justify-end h-full">
                                      <div className="w-0.5 bg-slate-700 h-2" />
                                      <div 
                                        className={`w-full rounded-2xs ${c.up ? 'bg-emerald-500' : 'bg-rose-500'}`}
                                        style={{ height: `${c.h}%` }}
                                      />
                                      <div className="w-0.5 bg-slate-700 h-1.5" />
                                    </div>
                                  ))}
                                </div>
                              </div>

                              {/* AI Quant Signal */}
                              <div className="p-2 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-900 text-[10px] font-bold flex items-center gap-1.5">
                                <Zap size={12} className="text-emerald-600 shrink-0" />
                                <span>{app.content.aiSignal}</span>
                              </div>

                              {/* Order Book Snippet */}
                              <div className="space-y-1 bg-white p-2.5 rounded-xl border border-slate-200/90 text-[10px] font-mono">
                                <div className="flex justify-between text-slate-400 pb-1 border-b border-slate-100">
                                  <span>PRICE (USD)</span>
                                  <span>DEPTH (BTC)</span>
                                </div>
                                {app.content.orderBook.map((ob, i) => (
                                  <div key={i} className="flex justify-between">
                                    <span className={ob.isAsk ? 'text-rose-600 font-bold' : 'text-emerald-600 font-bold'}>
                                      {ob.price}
                                    </span>
                                    <span className="text-slate-600">{ob.size}</span>
                                  </div>
                                ))}
                              </div>
                            </div>
                          )}

                          {/* 03. CYBERARENA: WEAPON LOADOUT VAULT */}
                          {app.id === 'app_cyber_arena' && (
                            <div className="space-y-3">
                              <div className="p-3.5 rounded-2xl bg-gradient-to-br from-slate-950 via-purple-950 to-pink-950 text-white shadow-md border border-pink-500/30 space-y-2">
                                <div className="flex items-center justify-between text-[10px] font-mono text-pink-300">
                                  <span>WEAPON LOADOUT VAULT</span>
                                  <span className="px-2 py-0.5 rounded-full bg-pink-500/20 text-pink-300 border border-pink-500/40 font-bold">
                                    {app.content.weaponRarity}
                                  </span>
                                </div>
                                <div className="text-base font-black text-white">{app.content.weaponName}</div>
                                
                                {/* 3D Laser Crosshair Graphic */}
                                <div className="w-full h-16 rounded-xl bg-black/60 border border-pink-500/20 flex items-center justify-center relative overflow-hidden">
                                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(236,72,153,0.3)_0%,transparent_70%)]" />
                                  <Crosshair size={28} className="text-pink-400 animate-spin" style={{ animationDuration: '12s' }} />
                                  <span className="absolute bottom-1 right-2 text-[8px] font-mono text-slate-400">FPS: 144</span>
                                </div>
                              </div>

                              {/* Weapon Stat Sliders */}
                              <div className="space-y-1.5 bg-white p-3 rounded-xl border border-slate-200/90">
                                {app.content.stats.map((st, i) => (
                                  <div key={i} className="space-y-0.5 text-[10px]">
                                    <div className="flex justify-between font-bold">
                                      <span className="text-slate-700">{st.label}</span>
                                      <span className="font-mono text-slate-900">{st.val}</span>
                                    </div>
                                    <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
                                      <div 
                                        className="h-full rounded-full" 
                                        style={{ width: `${st.pct}%`, backgroundColor: st.color }} 
                                      />
                                    </div>
                                  </div>
                                ))}
                              </div>

                              <div className="p-2 rounded-xl bg-purple-50 text-[10px] text-purple-900 font-semibold border border-purple-200 flex items-center gap-1.5">
                                <Radio size={12} className="text-purple-600 animate-pulse" />
                                <span>{app.content.squadVoice}</span>
                              </div>
                            </div>
                          )}

                          {/* 04. AEROLUX: PRIVATE JET & SUPERYACHT CHARTER */}
                          {app.id === 'app_aerolux_charter' && (
                            <div className="space-y-3">
                              <div className="p-3.5 rounded-2xl bg-gradient-to-br from-slate-950 via-stone-900 to-amber-950 text-white shadow-md border border-amber-500/30 space-y-2.5">
                                <div className="flex items-center justify-between text-[10px] font-mono text-amber-400">
                                  <span>FLIGHT RADAR CHARTER</span>
                                  <Plane size={13} className="text-amber-400 rotate-45" />
                                </div>
                                <div className="text-sm font-black text-amber-100">{app.content.route}</div>
                                
                                {/* Flight Telemetry Bar */}
                                <div className="flex items-center justify-between p-2 rounded-xl bg-black/60 border border-amber-500/20 text-[10px] font-mono">
                                  <span className="text-slate-400">{app.content.flightTime}</span>
                                  <span className="text-amber-400 font-bold">{app.content.price}</span>
                                </div>

                                <div className="text-[10px] text-slate-300 font-medium">
                                  Aircraft: <strong>{app.content.jetModel}</strong>
                                </div>
                              </div>

                              {/* VIP Concierge Amenities */}
                              <div className="space-y-1.5 bg-white p-3 rounded-xl border border-slate-200/90 text-xs">
                                <span className="text-[10px] font-bold text-slate-800 uppercase tracking-wider">Charter Amenities Included</span>
                                {app.content.amenities.map((am, i) => (
                                  <div key={i} className="flex items-center gap-1.5 text-[11px] text-slate-700">
                                    <Check size={12} className="text-amber-600 shrink-0" />
                                    <span>{am}</span>
                                  </div>
                                ))}
                              </div>

                              <div className="p-2 rounded-xl bg-amber-50 border border-amber-200 text-[10px] text-amber-900 font-semibold flex items-center justify-between">
                                <span>{app.content.conciergeStatus}</span>
                                <span className="font-bold text-amber-700">24/7 Live</span>
                              </div>
                            </div>
                          )}

                          {/* 05. STUDIOPULSE: 16-STEP BEAT SEQUENCER */}
                          {app.id === 'app_studiopulse_daw' && (
                            <div className="space-y-3">
                              {/* Sequencer Header */}
                              <div className="p-3 rounded-2xl bg-slate-950 text-white shadow-md border border-purple-500/30 flex items-center justify-between">
                                <div>
                                  <span className="text-[9px] text-purple-400 font-mono font-bold uppercase">MOBILE AUDIO DAW</span>
                                  <div className="text-xs font-black text-white">{app.content.project}</div>
                                </div>
                                <div className="text-right font-mono">
                                  <div className="text-xs font-bold text-purple-300">{app.content.bpm}</div>
                                  <div className="text-[9px] text-slate-400">{app.content.key}</div>
                                </div>
                              </div>

                              {/* 16-Step Pad Grid */}
                              <div className="p-3 rounded-2xl bg-slate-900 border border-slate-800 space-y-2">
                                <div className="text-[9px] font-mono text-slate-400 flex justify-between">
                                  <span>16-STEP BEAT MATRIX</span>
                                  <span className="text-purple-400 font-bold">128 BPM MASTER</span>
                                </div>

                                {app.content.tracks.map((tr, trackIdx) => (
                                  <div key={trackIdx} className="space-y-1">
                                    <span className="text-[8px] font-mono text-slate-400 block">{tr.name}</span>
                                    <div className="grid grid-cols-8 gap-1">
                                      {[...Array(8)].map((_, stepIdx) => {
                                        const isActive = tr.activeSteps.includes(stepIdx * 2);
                                        return (
                                          <div
                                            key={stepIdx}
                                            className={`h-4 rounded-xs transition-all ${
                                              isActive 
                                                ? 'shadow-sm' 
                                                : 'bg-slate-800'
                                            }`}
                                            style={isActive ? { backgroundColor: tr.color } : {}}
                                          />
                                        );
                                      })}
                                    </div>
                                  </div>
                                ))}
                              </div>

                              <div className="p-2 rounded-xl bg-purple-50 border border-purple-200 text-[10px] text-purple-900 font-semibold flex items-center gap-1.5">
                                <Disc size={12} className="text-purple-600 animate-spin" style={{ animationDuration: '4s' }} />
                                <span>{app.content.aiFeature}</span>
                              </div>
                            </div>
                          )}

                          {/* 06. MEDSCAN AI: CARDIAC & MRI SCANNER */}
                          {app.id === 'app_medscan_ai' && (
                            <div className="space-y-3">
                              {/* Live Cardiac Monitor */}
                              <div className="p-3.5 rounded-2xl bg-gradient-to-br from-slate-950 via-cyan-950 to-slate-900 text-white shadow-md border border-cyan-500/30 space-y-2">
                                <div className="flex items-center justify-between text-[10px] font-mono text-cyan-300">
                                  <span>LIVE ECG CARDIAC TELEMETRY</span>
                                  <span className="flex items-center gap-1 text-emerald-400 font-bold">
                                    <Heart size={11} className="fill-emerald-400 animate-pulse" />
                                    <span>{app.content.heartRate}</span>
                                  </span>
                                </div>

                                <div className="text-xs font-bold text-slate-200">{app.content.patient}</div>

                                {/* Animated ECG Waveform */}
                                <div className="h-12 bg-black/60 rounded-xl border border-cyan-500/20 p-1 flex items-center justify-center relative overflow-hidden">
                                  <svg className="w-full h-8 text-cyan-400 stroke-current" viewBox="0 0 200 40" fill="none">
                                    <path d="M0,20 L30,20 L40,5 L50,35 L60,10 L70,25 L80,20 L120,20 L130,5 L140,35 L150,10 L160,25 L170,20 L200,20" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                  </svg>
                                </div>

                                <div className="text-[10px] text-emerald-400 font-semibold">
                                  {app.content.heartRhythm}
                                </div>
                              </div>

                              {/* Biomarker Metrics */}
                              <div className="grid grid-cols-3 gap-1.5">
                                {app.content.biomarkers.map((bm, i) => (
                                  <div key={i} className="p-2 rounded-xl bg-white border border-slate-200/90 text-center space-y-0.5">
                                    <div className="text-[8px] text-slate-500 truncate">{bm.name}</div>
                                    <div className="text-[11px] font-bold font-mono" style={{ color: bm.color }}>{bm.val}</div>
                                    <div className="text-[8px] text-emerald-600 font-bold">{bm.status}</div>
                                  </div>
                                ))}
                              </div>

                              <div className="p-2 rounded-xl bg-sky-50 border border-sky-200 text-[10px] text-sky-900 font-semibold flex items-center justify-between">
                                <span>{app.content.diagnosticSummary}</span>
                              </div>
                            </div>
                          )}

                        </div>
                      ) : (
                        /* CODE VIEW */
                        <div className="h-[385px] overflow-y-auto p-4 space-y-3 bg-slate-950 text-slate-200 font-mono text-xs select-text">
                          <div className="flex items-center justify-between border-b border-slate-800 pb-2">
                            <span className="text-[10px] text-slate-400">{app.id}_widget.dart</span>
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                handleCopyCode(app.id, app.codeSnippet);
                              }}
                              className="px-2 py-1 rounded bg-slate-800 hover:bg-slate-700 text-[10px] text-slate-300 flex items-center gap-1 cursor-pointer"
                            >
                              {copiedCodeId === app.id ? <Check size={11} className="text-emerald-400" /> : <Copy size={11} />}
                              <span>{copiedCodeId === app.id ? 'Copied' : 'Copy'}</span>
                            </button>
                          </div>
                          <pre className="text-[10px] leading-relaxed text-indigo-300 overflow-x-auto whitespace-pre-wrap">
                            {app.codeSnippet}
                          </pre>
                          <div className="pt-2 border-t border-slate-800 text-[9px] text-slate-500 space-y-0.5">
                            <div>• Target: Android 15 & Flutter 3.24</div>
                            <div>• Architecture: Production Material 3</div>
                            <div>• Token Cost: 10 Tokens</div>
                          </div>
                        </div>
                      )}

                      {/* Card Bottom Action Bar */}
                      <div className="p-3 bg-white border-t border-slate-100 flex items-center justify-between gap-2 shrink-0">
                        <span className="text-[10px] font-mono font-bold text-slate-500 bg-slate-100 px-2 py-1 rounded-md">
                          10 Tokens
                        </span>

                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            handleLaunchInStudio(app);
                          }}
                          className="px-4 py-1.5 rounded-xl bg-gradient-to-r from-indigo-600 to-indigo-700 hover:from-indigo-500 hover:to-indigo-600 text-white font-extrabold text-xs shadow-sm flex items-center gap-1.5 cursor-pointer transition-all active:scale-95"
                        >
                          <Sparkles size={12} />
                          <span>Vibe Code This</span>
                          <ArrowRight size={12} />
                        </button>
                      </div>

                    </div>
                  </div>
                );
              })}
            </div>

            {/* CYCLICAL LOOP PROGRESS INDICATOR & DOTS */}
            <div className="mt-8 flex flex-col sm:flex-row items-center justify-between w-full max-w-4xl px-4 gap-3 text-xs text-slate-500 font-mono">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-indigo-600 animate-pulse" />
                <span className="font-bold text-slate-800">
                  Frame {currentIndex + 1} of {FIGMA_APPS.length}: {activeApp.title.split(':')[0]}
                </span>
              </div>

              {/* Dot Indicators */}
              <div className="flex items-center gap-2">
                {FIGMA_APPS.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setCurrentIndex(i)}
                    className={`h-2 rounded-full transition-all cursor-pointer ${
                      i === currentIndex 
                        ? 'w-7 bg-indigo-600 shadow-xs' 
                        : 'w-2 bg-slate-300 hover:bg-slate-400'
                    }`}
                    title={`Jump to Frame ${i + 1}`}
                  />
                ))}
              </div>

              <div className="text-[11px] text-slate-400">
                Hover to pause • Click sides to flip
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
