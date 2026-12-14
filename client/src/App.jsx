import React, { useState, useEffect, useRef } from 'react';
import { Routes, Route, useNavigate, useLocation, Navigate } from 'react-router-dom';
import { 
  Sparkles, Send, Smartphone, Tablet, Code, Download, Play, 
  Settings, RefreshCw, Layers, CheckCircle2, Bot, User, 
  ChevronRight, Terminal, Zap, Shield, HelpCircle, ExternalLink,
  Cpu, ZoomIn, ZoomOut, Check, SlidersHorizontal, Box,
  Palette, Home, ChevronDown, Folder, Bookmark, Server, FlaskConical, ImageIcon, Lock
} from 'lucide-react';
import GithubIcon from './components/GithubIcon';
import PhoneSimulator from './components/PhoneSimulator';
import { DEVICE_CATALOG } from './constants/devices';
import BuildModal from './components/BuildModal';
import CodeDrawer from './components/CodeDrawer';
import SettingsModal from './components/SettingsModal';
import LandingPage from './components/LandingPage';
import TemplatesPage from './pages/TemplatesPage';
import ShowcasePage from './pages/ShowcasePage';
import DocsPage from './pages/DocsPage';
import PricingPage from './pages/PricingPage';
import AuthModal from './components/AuthModal';
import LogoDesignerModal from './components/LogoDesignerModal';
import GitHubPushModal from './components/GitHubPushModal';
import ProjectsModal from './components/ProjectsModal';
import AIAgentsModal from './components/AIAgentsModal';
import BackendModal from './components/BackendModal';
import AITestSuiteModal from './components/AITestSuiteModal';
import ImageGeneratorModal from './components/ImageGeneratorModal';
import TokenModal from './components/TokenModal';
import AnimatedBackground from './components/AnimatedBackground';
import CustomCursor from './components/CustomCursor';
import VeyqoraLoader from './components/VeyqoraLoader';
import LegalPage from './pages/LegalPage';
import { apiFetch, setAuthToken } from './utils/api';

export default function App() {
  const navigate = useNavigate();
  const location = useLocation();
  const [pendingStudioRedirect, setPendingStudioRedirect] = useState(false);
  const [mobileTab, setMobileTab] = useState('chat'); // 'chat' | 'preview' for responsive mobile/tablet

  // Resizable Prompt Sidebar State (Adjustable for Large Screens)
  const [sidebarWidth, setSidebarWidth] = useState(() => {
    const saved = localStorage.getItem('veyqora_sidebar_width');
    return saved ? parseInt(saved, 10) : 480;
  });
  const [isResizing, setIsResizing] = useState(false);
  const resizeRef = useRef({ startX: 0, startWidth: 480 });

  useEffect(() => {
    const handleMouseMove = (e) => {
      if (!isResizing) return;
      const dx = e.clientX - resizeRef.current.startX;
      const maxW = Math.min(850, window.innerWidth - 380);
      const newWidth = Math.min(maxW, Math.max(340, resizeRef.current.startWidth + dx));
      setSidebarWidth(newWidth);
      localStorage.setItem('veyqora_sidebar_width', newWidth.toString());
    };

    const handleMouseUp = () => {
      if (isResizing) setIsResizing(false);
    };

    if (isResizing) {
      window.addEventListener('mousemove', handleMouseMove);
      window.addEventListener('mouseup', handleMouseUp);
    }
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
    };
  }, [isResizing]);

  const handleStartResize = (e) => {
    setIsResizing(true);
    resizeRef.current = {
      startX: e.clientX,
      startWidth: sidebarWidth,
    };
  };

  // User Auth State
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('veyqora_user') || localStorage.getItem('appcraft_user');
    return saved ? JSON.parse(saved) : null;
  });

  const [prompt, setPrompt] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatingStage, setGeneratingStage] = useState(0);
  const [appData, setAppData] = useState(null);
  
  // 16+ Device Switcher & Zoom State (Default: 60% Zoom for optimal viewport visibility)
  const [selectedDeviceId, setSelectedDeviceId] = useState('pixel_8');
  const [zoomScale, setZoomScale] = useState(0.6);
  const [isDeviceMenuOpen, setIsDeviceMenuOpen] = useState(false);

  // Modals State
  const [isBuildModalOpen, setIsBuildModalOpen] = useState(false);
  const [isCodeDrawerOpen, setIsCodeDrawerOpen] = useState(false);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [isLogoModalOpen, setIsLogoModalOpen] = useState(false);
  const [isGitHubModalOpen, setIsGitHubModalOpen] = useState(false);
  const [isProjectsModalOpen, setIsProjectsModalOpen] = useState(false);
  const [isAgentsModalOpen, setIsAgentsModalOpen] = useState(false);
  const [isBackendModalOpen, setIsBackendModalOpen] = useState(false);
  const [isAITestModalOpen, setIsAITestModalOpen] = useState(false);
  const [isImageModalOpen, setIsImageModalOpen] = useState(false);
  const [isTokenModalOpen, setIsTokenModalOpen] = useState(false);
  
  // Token System State: Free tier starts with 100 tokens, auto-refills every 24h
  const [tokens, setTokens] = useState(() => {
    const saved = localStorage.getItem('veyqora_tokens');
    return saved !== null ? parseInt(saved, 10) : 100;
  });
  const [maxTokens, setMaxTokens] = useState(100);
  const [tokenToast, setTokenToast] = useState(null);

  const syncTokenBalance = (newTokens, cost = 0, reason = '') => {
    if (typeof newTokens !== 'number') return;
    setTokens(newTokens);
    localStorage.setItem('veyqora_tokens', String(newTokens));
    if (cost > 0 && reason) {
      setTokenToast(`⚡ -${cost} Tokens: ${reason} (${newTokens} left)`);
      setTimeout(() => setTokenToast(null), 3500);
    }
  };

  const refreshTokenVault = () => {
    apiFetch('/api/tokens/balance')
      .then(r => r.json())
      .then(d => {
        if (d.success && typeof d.tokens === 'number') {
          setTokens(d.tokens);
          if (typeof d.maxTokens === 'number') setMaxTokens(d.maxTokens);
          localStorage.setItem('veyqora_tokens', d.tokens.toString());
        }
      })
      .catch(() => {});
  };

  // Sync with persistent server vault on mount and whenever user changes
  useEffect(() => {
    refreshTokenVault();
  }, [user?.id]);

  const handleRefillTokens = async () => {
    try {
      const res = await apiFetch('/api/tokens/refill', { 
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ force: false })
      });
      const d = await res.json();
      if (d.success) {
        setTokens(d.tokens);
        localStorage.setItem('veyqora_tokens', d.tokens.toString());
        setTokenToast(`⚡ 100 Free Tokens Refilled (Day ${d.currentDay}/5)!`);
        setTimeout(() => setTokenToast(null), 3500);
      } else {
        setTokenToast(`⏳ ${d.error || 'Daily 100 free tokens auto-refill after 24 hours.'}`);
        setTimeout(() => setTokenToast(null), 4000);
      }
    } catch {
      refreshTokenVault();
    }
  };

  const deductTokens = async (cost, reason = 'App Synthesis', localOnly = false) => {
    if (tokens < cost) {
      setIsTokenModalOpen(true);
      setTokenToast(`⚠️ Insufficient tokens (${tokens}/${cost} required for ${reason})`);
      setTimeout(() => setTokenToast(null), 4000);
      return false;
    }
    const rem = Math.max(0, tokens - cost);
    setTokens(rem);
    localStorage.setItem('veyqora_tokens', rem.toString());
    setTokenToast(`⚡ -${cost} Tokens: ${reason} (${rem} left)`);
    setTimeout(() => setTokenToast(null), 3500);

    if (!localOnly) {
      try {
        const res = await apiFetch('/api/tokens/consume', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ amount: cost, action: reason })
        });
        const d = await res.json();
        if (d.success && typeof d.remaining === 'number') {
          setTokens(d.remaining);
          localStorage.setItem('veyqora_tokens', d.remaining.toString());
        }
      } catch (e) {}
    }

    return true;
  };
  const [saveToast, setSaveToast] = useState(false);
  const [templates, setTemplates] = useState([]);

  useEffect(() => {
    fetch('/api/templates')
      .then(r => r.json())
      .then(d => {
        if (d.success) setTemplates(d.templates || []);
      })
      .catch(() => {});
  }, []);

  const handleSaveProject = async () => {
    if (!appData) return;
    try {
      const res = await apiFetch('/api/projects', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(appData),
      });
      const data = await res.json();
      if (data.success) {
        setSaveToast(true);
        setTimeout(() => setSaveToast(false), 2000);
      }
    } catch (e) {
      console.error('Save project error:', e);
    }
  };

  // Provider Settings
  const [provider, setProvider] = useState(() => localStorage.getItem('veyqora_provider') || localStorage.getItem('appcraft_provider') || 'pollinations');
  const [apiKey, setApiKey] = useState(() => localStorage.getItem('veyqora_api_key') || localStorage.getItem('appcraft_api_key') || '');
  const [model, setModel] = useState(() => localStorage.getItem('veyqora_model') || localStorage.getItem('appcraft_model') || 'smart-engine');
  
  const [chatHistory, setChatHistory] = useState([
    {
      id: 'welcome',
      sender: 'ai',
      text: "Hello! Welcome to Veyqora AI Studio.\n\nOur 4-Agent Autonomous Mesh (Architect, UI/UX Designer, Flutter Engineer, and Compiler QA) is ready. Describe the Android application you wish to build, and we will synthesize the architecture, multi-page screens, and compilable APK in real-time.",
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    }
  ]);

  const chatContainerRef = useRef(null);
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [activeTotalSeconds, setActiveTotalSeconds] = useState(18);
  const skipPacingRef = useRef(false);

  // Keep studio viewport locked to top on route navigation without hash
  useEffect(() => {
    if (!location.hash) {
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    }
  }, [location.pathname, location.hash]);

  // Scroll only inside the chat stream container (never hijack outer page scroll)
  useEffect(() => {
    const el = chatContainerRef.current;
    if (!el) return;
    el.scrollTo({ top: el.scrollHeight, behavior: 'smooth' });
  }, [chatHistory.length, isGenerating]);

  // Track generation elapsed timer
  useEffect(() => {
    let timer;
    if (isGenerating) {
      setElapsedSeconds(0);
      skipPacingRef.current = false;
      timer = setInterval(() => {
        setElapsedSeconds(prev => prev + 1);
      }, 1000);
    } else {
      setElapsedSeconds(0);
    }
    return () => clearInterval(timer);
  }, [isGenerating]);

  const stages = [
    { title: 'Neural System Architect', desc: 'Analyzing domain schema, state models & structuring 6-screen navigation tree...' },
    { title: 'Design Systems Lead', desc: 'Crafting Material 3 responsive tokens, adaptive layouts & color schemes...' },
    { title: 'Flutter & Dart Engineer', desc: 'Synthesizing reactive Dart widgets, Provider controllers & animations...' },
    { title: 'Full-Stack REST Backend', desc: 'Compiling Express.js endpoints, SQLite schema & promo code verification engine...' },
    { title: 'Security & QA Auditor', desc: 'Validating responsive constraints, sanitizing queries & linting code...' },
    { title: 'Android 15 AVD Runtime', desc: 'Hot-reloading compiled bytecode into Android 15 emulator display...' },
  ];

  const interruptibleWait = (ms) => {
    return new Promise((resolve) => {
      const step = 200;
      let remaining = ms;
      const interval = setInterval(() => {
        remaining -= step;
        if (skipPacingRef.current || remaining <= 0) {
          clearInterval(interval);
          resolve();
        }
      }, step);
    });
  };

  const handleSkipPacing = () => {
    skipPacingRef.current = true;
  };

  const handleLogin = (userData) => {
    setUser(userData);
    localStorage.setItem('veyqora_user', JSON.stringify(userData));
    if (pendingStudioRedirect) {
      navigate('/studio');
      setPendingStudioRedirect(false);
    }
  };

  const handleLogout = () => {
    setUser(null);
    setAuthToken('');
    localStorage.removeItem('veyqora_user');
    localStorage.removeItem('appcraft_user');
  };

  const handleGenerate = async (userPromptText) => {
    const text = userPromptText || prompt;
    if (!text || !text.trim() || isGenerating) return;

    // Dynamic token cost calculation:
    // Minor edits/color changes: 5 tokens
    // Standard app creation: 10 tokens
    // Large/complex build (>80 chars or multi-feature): 15 tokens
    const lowerText = text.toLowerCase();
    const isMinorTweak = appData && (
      lowerText.includes('change') || lowerText.includes('color') || 
      lowerText.includes('theme') || lowerText.includes('rename') || 
      lowerText.includes('add item') || lowerText.includes('remove') || text.length < 35
    );
    const isComplexBuild = text.length > 80 || 
      (lowerText.includes('and') && lowerText.includes('with') && lowerText.includes('screen')) || 
      lowerText.includes('full app') || lowerText.includes('banao') || lowerText.includes('multi');
    
    const requiredTokens = isMinorTweak ? 5 : isComplexBuild ? 15 : 10;
    const taskTitle = isMinorTweak ? 'Prompt Refinement' : isComplexBuild ? 'Complex App Synthesis' : 'Standard App Synthesis';

    // If insufficient tokens (and not using BYOK key), working stops and Token Modal opens
    if (!apiKey && tokens < requiredTokens) {
      setIsTokenModalOpen(true);
      setChatHistory(prev => [
        ...prev,
        {
          id: `token_warn_${Date.now()}`,
          sender: 'ai',
          text: `⚠️ **Working Paused • Token Limit Reached!**\n\nYou have **${tokens} tokens** remaining, but **${taskTitle}** requires **${requiredTokens} tokens**.\n\n• **Free 100 Daily Tokens** auto-refill every 24 hours.\n• **Pro Subscription**: Upgrade to Pro for **10,000 tokens** at ₹799/month.\n• **Instant Top-Up**: Top-up packs available from **₹49 (300 tokens)** to **₹799 (10,000 tokens)**.`,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        }
      ]);
      return;
    }

    const isQuickModPreview = appData && !lowerText.includes('banao') && !lowerText.includes('new app') && !lowerText.includes('create') && !lowerText.includes('fresh');
    setActiveTotalSeconds(isQuickModPreview ? 5 : 18);
    setIsGenerating(true);
    setGeneratingStage(0);

    // Add user message to chat history
    setChatHistory(prev => [
      ...prev,
      {
        id: `msg_${Date.now()}`,
        sender: 'user',
        text: text,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      }
    ]);
    setPrompt('');

    try {
      // Start API request in background (server enforces and deducts tokens atomically)
      const apiCall = apiFetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prompt: text,
          currentApp: appData,
          apiKey,
          model,
          provider,
        }),
      }).then(async (res) => {
        const json = await res.json();
        return { ok: res.ok, status: res.status, ...json };
      });

      // Adaptive multi-stage agent pipeline synthesis pacing
      // For modifications/fixes: swift 4s pacing; for new builds: ~18s engaging animation
      const stageDelay = isQuickModPreview ? 700 : 3200;

      await interruptibleWait(stageDelay);
      setGeneratingStage(1);
      await interruptibleWait(stageDelay);
      setGeneratingStage(2);
      await interruptibleWait(stageDelay);
      setGeneratingStage(3);
      await interruptibleWait(stageDelay);
      setGeneratingStage(4);
      await interruptibleWait(stageDelay);
      setGeneratingStage(5);
      await interruptibleWait(isQuickModPreview ? 500 : 1500);

      const data = await apiCall;

      if (typeof data.remainingTokens === 'number') {
        const isConv = data.isConversation || (data.app && data.app.isConversation);
        syncTokenBalance(data.remainingTokens, isConv || apiKey ? 0 : requiredTokens, taskTitle);
      }

      if (!data.ok || !data.success) {
        if (data.status === 402) {
          setIsTokenModalOpen(true);
        }
        throw new Error(data.error || 'Failed to synthesize application');
      }

      // If conversational response (e.g. user typed "hi")
      if (data.isConversation || (data.app && data.app.isConversation)) {
        const msg = data.message || data.app?.message || "I am ready. Please describe the app you want to build.";
        setChatHistory(prev => [
          ...prev,
          {
            id: `ai_${Date.now()}`,
            sender: 'ai',
            text: msg,
            timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          }
        ]);
        return;
      }

      setAppData(data.app);

      // Add full synthesized app message
      setChatHistory(prev => [
        ...prev,
        {
          id: `ai_${Date.now()}`,
          sender: 'ai',
          app: data.app,
          text: data.app.explanation || `Successfully synthesized **${data.app.name}** through our multi-agent pipeline.`,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          agentHandoffs: data.app.agentHandoffs || [
            { agent: 'App Architect Agent', action: 'Deconstructed requirement into models and routing' },
            { agent: 'UI/UX Designer Agent', action: 'Rendered clean Material 3 design and cards' },
            { agent: 'Flutter Engineer Agent', action: 'Synthesized bug-free Dart widgets with state' },
            { agent: 'Compiler QA Agent', action: 'Verified Android APK compilation readiness' },
          ],
        }
      ]);

    } catch (err) {
      console.error('Generation error:', err);
      setChatHistory(prev => [
        ...prev,
        {
          id: `err_${Date.now()}`,
          sender: 'ai',
          text: `⚠️ Synthesis error: ${err.message}`,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        }
      ]);
    } finally {
      setIsGenerating(false);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleGenerate();
    }
  };

  const handleExportZip = async () => {
    if (!appData) return;
    try {
      const res = await fetch('/api/export-zip', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          appName: appData.name,
          flutterCode: appData.flutterCode,
          appData,
        }),
      });
      const blob = await res.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `${appData.name.toLowerCase().replace(/[^a-z0-9]/g, '_')}_flutter_project.zip`;
      document.body.appendChild(a);
      a.click();
      a.remove();
    } catch (e) {
      console.error('Error downloading zip:', e);
    }
  };

  const currentDevice = DEVICE_CATALOG.find(d => d.id === selectedDeviceId) || DEVICE_CATALOG[3];

  const samplePrompts = [
    "Build a food delivery app with artisan pizza, burgers, cart, and live order tracking",
    "Design a doctor appointment app with specialist directory, calendar booking, and telehealth",
    "Create a modern crypto portfolio tracker with Bitcoin, Ethereum, and live graphs",
    "Build a fitness workout companion with routines, calorie counter, and daily streak",
  ];

  const handleLaunchStudioWithTemplate = async (template) => {
    if (template) {
      if (template.initialPrompt) {
        navigate('/studio');
        setTimeout(() => {
          handleGenerate(template.initialPrompt);
        }, 150);
        return;
      }
      try {
        const res = await fetch('/api/templates');
        const data = await res.json();
        const match = (data.templates || []).find(t => t.id === template.id);
        if (match) {
          setAppData(match);
        } else {
          setAppData(template);
        }
      } catch (e) {
        setAppData(template);
      }
    }
    navigate('/studio');
  };

  useEffect(() => {
    if (location.pathname === '/studio') {
      const saved = localStorage.getItem('veyqora_selected_template');
      if (saved) {
        try {
          const parsed = JSON.parse(saved);
          localStorage.removeItem('veyqora_selected_template');
          handleLaunchStudioWithTemplate(parsed);
        } catch {}
      }
    }
  }, [location.pathname]);

  // STUDIO WORKSPACE RENDERER
  const renderStudioWorkspace = () => (
    <div className="fixed inset-0 flex flex-col lg:flex-row h-[100dvh] w-full bg-[#F8FAFC] text-slate-800 overflow-hidden overscroll-none font-sans select-none">
      {/* Mobile Top Navigation Tab Switcher (< 1024px) */}
      <div className="lg:hidden flex items-center justify-between px-4 py-2 border-b border-slate-200 bg-white z-40 shrink-0 shadow-2xs">
        <div className="flex items-center gap-2">
          <button
            onClick={() => navigate('/')}
            className="p-1 rounded-lg hover:bg-slate-100 text-slate-500 hover:text-slate-800 transition-colors cursor-pointer"
            title="Return to Home Page"
          >
            <Home size={16} />
          </button>
          <img src="/veyqora-logo.png" alt="Veyqora" className="h-5 object-contain filter contrast-125" />
        </div>
        <div className="flex items-center p-0.5 bg-slate-100 rounded-xl border border-slate-200 text-xs">
          <button
            onClick={() => setMobileTab('chat')}
            className={`px-3 py-1 rounded-lg font-bold transition-all cursor-pointer ${
              mobileTab === 'chat' ? 'bg-white text-indigo-600 shadow-2xs' : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            Prompt Chat
          </button>
          <button
            onClick={() => setMobileTab('preview')}
            className={`px-3 py-1 rounded-lg font-bold transition-all cursor-pointer ${
              mobileTab === 'preview' ? 'bg-white text-indigo-600 shadow-2xs' : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            3D Simulator
          </button>
        </div>
      </div>

      {/* LEFT PANEL: Autonomous AI Studio (Resizable Width) */}
      <div 
        style={{ width: typeof window !== 'undefined' && window.innerWidth >= 1024 ? `${sidebarWidth}px` : undefined }}
        className={`w-full lg:min-w-[340px] lg:max-w-[850px] h-full flex flex-col border-r border-slate-200 bg-white shrink-0 z-20 shadow-xs relative ${
          mobileTab === 'chat' ? 'flex' : 'hidden lg:flex'
        }`}
      >
        {/* Brand Header */}
        <div className="h-14 px-5 border-b border-slate-200 flex items-center justify-between bg-white/90 backdrop-blur-md">
          <div className="flex items-center gap-2.5">
            <button
              onClick={() => navigate('/')}
              className="p-1.5 rounded-lg hover:bg-slate-100 text-slate-500 hover:text-slate-800 transition-colors cursor-pointer"
              title="Return to Home Page"
            >
              <Home size={17} />
            </button>
            <div className="flex items-center gap-2">
              <img 
                src="/veyqora-logo.png" 
                alt="Veyqora" 
                className="h-5 sm:h-5.5 object-contain filter contrast-125" 
              />
              <span className="px-1.5 py-0.5 rounded-md text-[9px] font-bold bg-indigo-50 text-indigo-600 border border-indigo-100">
                STUDIO
              </span>
            </div>

            {/* Quick Multi-Page Links in Studio */}
            <div className="hidden xl:flex items-center gap-1 pl-2 border-l border-slate-200 text-xs">
              <button
                onClick={() => navigate('/templates')}
                className="px-2 py-0.5 rounded-md text-slate-500 hover:text-indigo-600 hover:bg-slate-100 font-medium text-[11px] transition-colors cursor-pointer"
              >
                Templates
              </button>
              <button
                onClick={() => navigate('/showcase')}
                className="px-2 py-0.5 rounded-md text-slate-500 hover:text-indigo-600 hover:bg-slate-100 font-medium text-[11px] transition-colors cursor-pointer"
              >
                Showcase
              </button>
              <button
                onClick={() => navigate('/docs')}
                className="px-2 py-0.5 rounded-md text-slate-500 hover:text-indigo-600 hover:bg-slate-100 font-medium text-[11px] transition-colors cursor-pointer"
              >
                Docs
              </button>
              <button
                onClick={() => navigate('/pricing')}
                className="px-2 py-0.5 rounded-md text-slate-500 hover:text-indigo-600 hover:bg-slate-100 font-medium text-[11px] transition-colors cursor-pointer"
              >
                Pricing
              </button>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {/* Token Vault Badge */}
            <button
              onClick={() => setIsTokenModalOpen(true)}
              className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-gradient-to-r from-amber-50 to-orange-50 hover:from-amber-100 hover:to-orange-100 border border-amber-300 text-amber-900 text-[11px] font-bold transition-all shadow-2xs cursor-pointer active:scale-95"
              title="Veyqora Token Vault • 100 Free Tokens (Click to view & refill)"
            >
              <Zap size={12} className="text-amber-500 fill-amber-500" />
              <span className="font-mono">{tokens}</span>
              <span className="text-[9px] text-amber-700 uppercase font-semibold">Tkn</span>
            </button>

            {user ? (
              <button
                onClick={() => setIsAuthModalOpen(true)}
                className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-slate-100 hover:bg-slate-200 border border-slate-200 text-xs font-semibold text-slate-800 transition-colors cursor-pointer shadow-2xs"
                title="Manage Linked Accounts (Google / GitHub)"
              >
                <img 
                  src={user.avatar || `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(user.name || 'User')}`} 
                  alt={user.name} 
                  className="w-4 h-4 rounded-full object-cover ring-1 ring-slate-300"
                  onError={(e) => { e.target.src = 'https://github.com/github.png'; }} 
                />
                <span className="text-[11px] max-w-[75px] truncate font-bold">{user.name?.split(' ')[0] || 'User'}</span>
                {user.google && (
                  <span className="w-3.5 h-3.5 rounded-full bg-white flex items-center justify-center p-0.5 shadow-2xs" title={`Linked Google: ${user.google.email}`}>
                    <svg className="w-2.5 h-2.5" viewBox="0 0 24 24">
                      <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                      <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                      <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"/>
                      <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"/>
                    </svg>
                  </span>
                )}
                {user.github && (
                  <span className="w-3.5 h-3.5 rounded-full bg-slate-900 text-white flex items-center justify-center p-0.5" title={`Linked GitHub: @${user.github.username}`}>
                    <GithubIcon size={9} />
                  </span>
                )}
              </button>
            ) : (
              <button
                onClick={() => setIsAuthModalOpen(true)}
                className="px-2.5 py-1 rounded-full bg-indigo-50 border border-indigo-200 text-indigo-700 text-[10px] font-bold hover:bg-indigo-100 transition-colors cursor-pointer flex items-center gap-1"
              >
                <User size={12} />
                <span>Link Accounts</span>
              </button>
            )}

            <button
              onClick={() => setIsSettingsOpen(true)}
              className="p-1.5 rounded-lg text-slate-400 hover:text-slate-800 hover:bg-slate-100 transition-colors cursor-pointer"
              title="Settings"
            >
              <Settings size={16} />
            </button>
          </div>
        </div>

        {/* Interactive Autonomous AI Agent Mesh Status Pill */}
        <div 
          onClick={() => setIsAgentsModalOpen(true)}
          className="px-5 py-2.5 border-b border-slate-100 bg-slate-50/70 hover:bg-indigo-50/40 flex items-center justify-between text-xs cursor-pointer transition-colors group"
          title="Click to view 4 Autonomous AI Agents & run API diagnostics"
        >
          <div className="flex items-center gap-2 text-slate-600 font-medium">
            <Cpu size={14} className="text-indigo-600 group-hover:rotate-45 transition-transform" />
            <span className="font-semibold text-slate-900 group-hover:text-indigo-600">4 AI Agents:</span>
            <span className="text-[11px] text-slate-500">Architect • Designer • Coder • QA</span>
          </div>
          <span className="text-[10px] font-mono text-emerald-700 font-semibold bg-emerald-100/70 group-hover:bg-emerald-200/80 px-2 py-0.5 rounded-full flex items-center gap-1 transition-colors">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
            Mesh Online
          </span>
        </div>

        {/* Chat Stream & Thought Process */}
        <div ref={chatContainerRef} className="flex-1 overflow-y-auto overscroll-contain p-5 space-y-4 scrollbar-thin bg-white">
          {chatHistory.map((msg) => (
            <div key={msg.id} className="space-y-2">
              {msg.sender === 'user' ? (
                <div className="flex items-start gap-2.5 justify-end">
                  <div className="max-w-[85%] rounded-2xl rounded-tr-xs px-4 py-3 bg-gradient-to-r from-indigo-600 to-indigo-700 text-white text-xs font-medium shadow-sm">
                    <p className="leading-relaxed">{msg.text}</p>
                    <span className="text-[9px] text-indigo-200 mt-1 block text-right">{msg.timestamp}</span>
                  </div>
                  <div className="w-7 h-7 rounded-lg bg-indigo-100 text-indigo-700 flex items-center justify-center shrink-0 text-xs font-bold">
                    <User size={13} />
                  </div>
                </div>
              ) : (
                <div className="flex items-start gap-2.5">
                  <div className="w-7 h-7 rounded-lg bg-slate-900 text-white flex items-center justify-center shrink-0 shadow-xs">
                    <Bot size={14} />
                  </div>
                  <div className="max-w-[90%] space-y-2.5">
                    {/* Multi-Agent Pipeline Card */}
                    {msg.agentHandoffs && (
                      <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-2 text-[11px] text-slate-700 shadow-2xs">
                        <div className="flex items-center gap-1.5 text-slate-900 font-bold mb-1">
                          <Cpu size={12} className="text-indigo-600" />
                          <span>Multi-Agent Synthesis Log</span>
                        </div>
                        {msg.agentHandoffs.map((handoff, i) => (
                          <div key={i} className="flex items-start gap-2 text-slate-600">
                            <CheckCircle2 size={12} className="text-emerald-600 shrink-0 mt-0.5" />
                            <div>
                              <span className="font-semibold text-slate-900 text-[11px]">{handoff.agent}: </span>
                              <span className="text-slate-600 text-[11px]">{handoff.action}</span>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}

                    {/* App Description & Details */}
                    <div className="rounded-2xl rounded-tl-xs p-4 bg-[#F8FAFC] border border-slate-200 text-xs text-slate-700 space-y-2">
                      <p className="whitespace-pre-line leading-relaxed">{msg.text}</p>
                      
                      {msg.app && (
                        <div className="pt-2.5 border-t border-slate-200 flex items-center justify-between">
                          <span className="text-[11px] text-slate-500">
                            Target: <span className="font-bold text-slate-900">{msg.app.name}</span>
                          </span>
                          <button
                            onClick={() => setIsBuildModalOpen(true)}
                            className="px-3.5 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-[11px] flex items-center gap-1.5 shadow-sm transition-all cursor-pointer"
                          >
                            <Download size={12} /> Compile .APK
                          </button>
                        </div>
                      )}
                      <span className="text-[9px] text-slate-400 block text-right">{msg.timestamp}</span>
                    </div>
                  </div>
                </div>
              )}
            </div>
          ))}

          {/* Progressive Multi-Agent Progress Card */}
          {isGenerating && (
            <div className="flex items-start gap-2.5 animate-in fade-in duration-200">
              <div className="w-8 h-8 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-center shrink-0 shadow-xs relative overflow-hidden">
                <img src="/veyqora-icon.png" alt="Veyqora" className="w-6 h-6 object-contain animate-pulse" />
              </div>
              <div className="p-3.5 rounded-2xl rounded-tl-xs bg-indigo-50/90 border border-indigo-200/80 text-xs text-slate-800 space-y-2 shadow-sm w-full max-w-[88%]">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-indigo-950 flex items-center gap-1.5">
                    <Sparkles size={13} className="text-indigo-600 animate-spin" style={{ animationDuration: '3s' }} />
                    {stages[generatingStage]?.title || 'Multi-Agent Pipeline'}
                  </span>
                  <div className="flex items-center gap-1.5">
                    <span className="text-[10px] font-mono text-indigo-700 font-semibold px-1.5 py-0.5 rounded bg-indigo-100/70">
                      Stage {generatingStage + 1}/{stages.length}
                    </span>
                    <button
                      onClick={handleSkipPacing}
                      className="text-[9.5px] font-bold text-indigo-600 hover:text-indigo-900 bg-white border border-indigo-200 px-2 py-0.5 rounded-md shadow-2xs hover:bg-indigo-50 transition-colors cursor-pointer"
                      title="Skip to final compile"
                    >
                      ⏩ Skip Wait
                    </button>
                  </div>
                </div>
                <p className="text-[11px] text-indigo-800 font-medium leading-relaxed">
                  {stages[generatingStage]?.desc}
                </p>
                <div className="space-y-1">
                  <div className="flex items-center justify-between text-[9px] font-mono text-indigo-700">
                    <span>Multi-Agent Android 15 & Backend Compiler</span>
                    <span>{elapsedSeconds}s • Stage {generatingStage + 1}/6</span>
                  </div>
                  <div className="w-full bg-indigo-200/50 rounded-full h-1.5 overflow-hidden">
                    <div 
                      className="bg-gradient-to-r from-indigo-600 via-purple-600 to-cyan-500 h-full rounded-full transition-all duration-300" 
                      style={{ width: `${Math.min(99, Math.round(((generatingStage + 1) / (stages.length || 6)) * 100))}%` }}
                    />
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Suggestion Quick Tags & Curated Templates */}
        <div className="px-5 py-2.5 border-t border-slate-100 bg-slate-50/60">
          <div className="flex items-center justify-between mb-1.5">
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
              Quick Starters & Curated Templates
            </p>
            <span className="text-[9px] text-indigo-600 font-mono font-semibold">1-CLICK LOAD</span>
          </div>
          <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5">
            {templates.map((t) => (
              <button
                key={t.id}
                onClick={() => {
                  setAppData(t);
                  setChatHistory(prev => [
                    ...prev,
                    {
                      id: `tpl_${Date.now()}`,
                      sender: 'ai',
                      text: `Loaded curated template "${t.name}". Architecture, screens, and Flutter code ready in Android Studio simulator.`,
                      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
                      app: t,
                    }
                  ]);
                }}
                disabled={isGenerating}
                className="px-2.5 py-1 rounded-lg bg-indigo-50 hover:bg-indigo-100 text-indigo-700 border border-indigo-200 text-[11px] font-bold shrink-0 transition-colors cursor-pointer flex items-center gap-1"
                title={`Load ${t.name}`}
              >
                <span>{t.badge || t.name}</span>
              </button>
            ))}
            {samplePrompts.map((p, idx) => (
              <button
                key={idx}
                onClick={() => handleGenerate(p)}
                disabled={isGenerating}
                className="px-2.5 py-1 rounded-lg bg-white hover:bg-indigo-50 hover:text-indigo-600 hover:border-indigo-200 border border-slate-200 text-slate-600 text-[11px] shrink-0 transition-colors cursor-pointer truncate max-w-[200px]"
              >
                {p}
              </button>
            ))}
          </div>
        </div>

        {/* Spacious, Clean Light Prompt Input Area */}
        <div className="p-4 sm:p-5 border-t border-slate-200 bg-white">
          {tokens <= 0 && (
            <div className="mb-2.5 p-2.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 flex items-center justify-between text-xs font-semibold animate-pulse">
              <div className="flex items-center gap-2">
                <Lock size={13} className="text-rose-600 shrink-0" />
                <span>Working Paused: 0 tokens left. Free daily tokens exhausted.</span>
              </div>
              <button
                onClick={() => setIsTokenModalOpen(true)}
                className="px-2.5 py-1 rounded-lg bg-rose-600 hover:bg-rose-700 text-white text-[11px] font-bold cursor-pointer transition-all"
              >
                Top Up from ₹49
              </button>
            </div>
          )}

          <div className="relative rounded-2xl border-2 border-slate-200 focus-within:border-indigo-600 focus-within:ring-2 focus-within:ring-indigo-100 transition-all p-3.5 bg-[#F8FAFC]">
            <textarea
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder={tokens <= 0 
                ? "Daily tokens exhausted. Top up from ₹49 (300 tokens) or subscribe to Pro (10,000 tokens) to continue..."
                : "Describe your Android application requirements in detail (e.g., 'Create a doctor appointment app with video consultation and patient history')..."
              }
              rows={3}
              className="w-full bg-transparent border-none outline-none text-xs text-slate-900 placeholder:text-slate-400 resize-none font-medium leading-relaxed"
            />
            <div className="flex items-center justify-between pt-2 border-t border-slate-200/80 mt-1">
              <span className="text-[10px] text-slate-400">
                Press <kbd className="px-1.5 py-0.5 rounded bg-slate-200 font-mono text-[9px] text-slate-600">Enter</kbd> to build
              </span>
              <button
                onClick={() => {
                  if (tokens <= 0) {
                    setIsTokenModalOpen(true);
                  } else {
                    handleGenerate();
                  }
                }}
                disabled={(!prompt.trim() && tokens > 0) || isGenerating}
                className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 disabled:opacity-40 text-white font-bold text-xs flex items-center gap-1.5 shadow-sm shadow-indigo-200 transition-all active:scale-95 cursor-pointer"
              >
                {tokens <= 0 ? <Lock size={12} /> : <Send size={12} />}
                {tokens <= 0 ? 'Top Up to Build' : 'Generate App'}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Draggable Resizer Divider Handle (Desktop) */}
      <div
        onMouseDown={handleStartResize}
        className={`hidden lg:flex items-center justify-center w-2 -mr-1 z-30 cursor-col-resize transition-colors select-none ${
          isResizing ? 'bg-indigo-600' : 'bg-transparent hover:bg-indigo-500/50'
        }`}
        title="Drag to adjust prompt panel width"
      >
        <div className={`w-0.5 h-10 rounded-full transition-colors ${isResizing ? 'bg-white' : 'bg-slate-300'}`} />
      </div>

      {/* RIGHT MAIN PANEL: Canvas Viewport & Floating Studio Toolbar */}
      <div className={`flex-1 flex flex-col h-full overflow-hidden bg-[#F8FAFC] ${
        mobileTab === 'preview' ? 'flex' : 'hidden lg:flex'
      }`}>
        {/* Floating Top Studio Toolbar */}
        <header className="h-14 px-2.5 sm:px-4 border-b border-slate-200 bg-white flex items-center justify-between shrink-0 shadow-2xs z-40 relative gap-2 overflow-visible">
          {/* Left: 18+ Device Switcher Dropdown */}
          <div className="flex items-center gap-1.5 shrink-0">
            <div className="relative">
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setIsDeviceMenuOpen(!isDeviceMenuOpen);
                }}
                className="px-2.5 sm:px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200/80 border border-slate-200 flex items-center gap-1.5 text-xs font-bold text-slate-800 transition-colors cursor-pointer shrink-0"
                title="Click to change target device model"
              >
                <Smartphone size={13} className="text-indigo-600" />
                <span className="max-w-[100px] sm:max-w-[140px] truncate">{currentDevice.name}</span>
                <span className="hidden xl:inline text-[10px] text-slate-500 font-mono">({currentDevice.width}x{currentDevice.height})</span>
                <ChevronDown size={13} className={`text-slate-400 transition-transform ${isDeviceMenuOpen ? 'rotate-180' : ''}`} />
              </button>

              {/* 18+ Device Model Dropdown Menu */}
              {isDeviceMenuOpen && (
                <>
                  {/* Click-outside backdrop */}
                  <div 
                    className="fixed inset-0 z-[998]" 
                    onClick={() => setIsDeviceMenuOpen(false)} 
                  />
                  <div 
                    onClick={(e) => e.stopPropagation()}
                    className="absolute top-12 left-0 w-80 max-h-[420px] overflow-y-auto bg-white border border-slate-200 rounded-2xl shadow-2xl p-2 z-[999] animate-in fade-in slide-in-from-top-2 duration-150 scrollbar-thin"
                  >
                    <div className="px-3 py-1.5 text-[10px] font-bold text-slate-400 uppercase tracking-wider border-b border-slate-100 flex items-center justify-between">
                      <span>Select Target Device (18 Models)</span>
                      <span className="text-[9px] text-emerald-600 font-mono font-bold">Android 15 / iOS 18</span>
                    </div>
                    {DEVICE_CATALOG.map((dev) => (
                      <button
                        key={dev.id}
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectedDeviceId(dev.id);
                          setIsDeviceMenuOpen(false);
                        }}
                        className={`w-full p-2.5 rounded-xl flex items-center justify-between text-left transition-colors cursor-pointer ${
                          selectedDeviceId === dev.id ? 'bg-indigo-50 border border-indigo-200' : 'hover:bg-slate-50'
                        }`}
                      >
                        <div className="flex items-center gap-2">
                          {dev.type === 'tablet' ? <Tablet size={15} className="text-slate-500" /> : <Smartphone size={15} className="text-slate-500" />}
                          <div>
                            <div className="text-xs font-bold text-slate-900">{dev.name}</div>
                            <div className="text-[10px] text-slate-500 font-mono">{dev.width} x {dev.height} px • {dev.brand === 'Apple' ? 'iOS 18' : 'Android 15 (API 35)'}</div>
                          </div>
                        </div>
                        {selectedDeviceId === dev.id && <Check size={14} className="text-indigo-600" />}
                      </button>
                    ))}
                  </div>
                </>
              )}
            </div>
          </div>

          {/* Right Toolbar Actions - Compact and guaranteed to NEVER overflow */}
          <div className="flex items-center gap-1 sm:gap-1.5 shrink-0">
            {/* Zoom In / Zoom Out Controls (Default 60%) */}
            <div className="hidden sm:flex items-center p-0.5 bg-slate-100 rounded-xl border border-slate-200 text-xs shrink-0">
              <button
                onClick={() => setZoomScale(prev => Math.max(0.4, Number((prev - 0.1).toFixed(2))))}
                className="p-1 text-slate-500 hover:text-slate-900 cursor-pointer"
                title="Zoom Out"
              >
                <ZoomOut size={12} />
              </button>
              <span className="px-1.5 font-mono text-[10px] text-slate-700 font-bold">
                {Math.round(zoomScale * 100)}%
              </span>
              <button
                onClick={() => setZoomScale(prev => Math.min(1.5, Number((prev + 0.1).toFixed(2))))}
                className="p-1 text-slate-500 hover:text-slate-900 cursor-pointer"
                title="Zoom In"
              >
                <ZoomIn size={12} />
              </button>
              <button
                onClick={() => setZoomScale(0.6)}
                className={`px-1.5 py-0.5 text-[9px] font-semibold cursor-pointer border-l border-slate-200 transition-colors ${
                  zoomScale === 0.6 ? 'bg-indigo-600 text-white rounded-md' : 'text-slate-600 hover:text-slate-900'
                }`}
                title="Reset to 60% Default Viewport"
              >
                60% (Default)
              </button>
            </div>

            {/* Live Backend REST API & Database Inspector */}
            <button
              onClick={() => setIsBackendModalOpen(true)}
              disabled={!appData}
              className="px-2 py-1.5 rounded-xl bg-white hover:bg-emerald-50 text-slate-700 text-xs font-semibold border border-slate-200 flex items-center gap-1 transition-all shadow-xs cursor-pointer shrink-0 disabled:opacity-40"
              title="Inspect & Test Live Node.js Express REST Backend & Database"
            >
              <Server size={13} className="text-emerald-600" />
              <span className="hidden xl:inline">Backend API</span>
            </button>

            {/* AI Automated Test Suite */}
            <button
              onClick={() => setIsAITestModalOpen(true)}
              disabled={!appData}
              className="px-2 py-1.5 rounded-xl bg-white hover:bg-teal-50 text-slate-700 text-xs font-semibold border border-slate-200 flex items-center gap-1 transition-all shadow-xs cursor-pointer shrink-0 disabled:opacity-40"
              title="Run Automated AI Test Suite (API, UI, Database & Breakpoints)"
            >
              <FlaskConical size={13} className="text-teal-600" />
              <span className="hidden xl:inline">AI Tests</span>
            </button>

            {/* AI Image Studio */}
            <button
              onClick={() => setIsImageModalOpen(true)}
              disabled={!appData}
              className="px-2 py-1.5 rounded-xl bg-white hover:bg-purple-50 text-slate-700 text-xs font-semibold border border-slate-200 flex items-center gap-1 transition-all shadow-xs cursor-pointer shrink-0 disabled:opacity-40"
              title="AI Image Studio - Generate & Replace App Visual Assets"
            >
              <ImageIcon size={13} className="text-purple-600" />
              <span className="hidden xl:inline">AI Images</span>
            </button>

            {/* AI Agents Mesh Inspector */}
            <button
              onClick={() => setIsAgentsModalOpen(true)}
              className="px-2 py-1.5 rounded-xl bg-white hover:bg-indigo-50 text-slate-700 text-xs font-semibold border border-slate-200 flex items-center gap-1 transition-all shadow-xs cursor-pointer shrink-0"
              title="Inspect 4 AI Agents & Run Live Audits"
            >
              <Cpu size={13} className="text-indigo-600" />
              <span className="hidden xl:inline">AI Agents</span>
            </button>

            {/* Projects Manager Button */}
            <button
              onClick={() => setIsProjectsModalOpen(true)}
              className="px-2 py-1.5 rounded-xl bg-white hover:bg-slate-50 text-slate-700 text-xs font-semibold border border-slate-200 flex items-center gap-1 transition-all shadow-xs cursor-pointer shrink-0"
              title="Browse Saved Projects"
            >
              <Folder size={13} className="text-indigo-600" />
              <span className="hidden xl:inline">Projects</span>
            </button>

            {/* Save Current Project */}
            {appData && (
              <button
                onClick={handleSaveProject}
                className="px-2 py-1.5 rounded-xl bg-white hover:bg-indigo-50 text-slate-700 text-xs font-semibold border border-slate-200 flex items-center gap-1 transition-all shadow-xs cursor-pointer shrink-0"
                title="Save Project to Engine"
              >
                {saveToast ? <Check size={13} className="text-emerald-600" /> : <Bookmark size={13} className="text-amber-500" />}
                <span className="hidden xl:inline">{saveToast ? 'Saved!' : 'Save'}</span>
              </button>
            )}

            {/* In-App Logo Designer */}
            <button
              onClick={() => setIsLogoModalOpen(true)}
              disabled={!appData}
              className="px-2 py-1.5 rounded-xl bg-white hover:bg-slate-50 disabled:opacity-40 text-slate-700 text-xs font-semibold border border-slate-200 flex items-center gap-1 transition-all shadow-xs cursor-pointer shrink-0"
              title="Design App Launcher Icon"
            >
              <Palette size={13} className="text-amber-500" />
              <span className="hidden xl:inline">Logo</span>
            </button>

            {/* Push to GitHub Button */}
            <button
              onClick={() => setIsGitHubModalOpen(true)}
              disabled={!appData}
              className="px-2 py-1.5 rounded-xl bg-slate-900 hover:bg-black disabled:opacity-40 text-white text-xs font-bold shadow-xs flex items-center gap-1 transition-all cursor-pointer shrink-0"
              title="Push Repository to GitHub"
            >
              <GithubIcon size={13} />
              <span className="hidden xl:inline">GitHub</span>
            </button>

            {/* Export Full Flutter ZIP */}
            <button
              onClick={handleExportZip}
              disabled={!appData}
              className="px-2 py-1.5 rounded-xl bg-white hover:bg-slate-50 disabled:opacity-40 text-slate-700 text-xs font-semibold border border-slate-200 flex items-center gap-1 transition-all shadow-xs cursor-pointer shrink-0"
              title="Download Complete Flutter Project ZIP"
            >
              <Download size={13} className="text-indigo-600" />
              <span className="hidden xl:inline">ZIP</span>
            </button>

            {/* Compile APK Button */}
            <button
              onClick={() => setIsBuildModalOpen(true)}
              disabled={!appData}
              className="px-2.5 sm:px-3 py-1.5 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 disabled:opacity-40 text-white text-xs font-bold shadow-sm shadow-emerald-200 flex items-center gap-1 transition-all active:scale-95 cursor-pointer shrink-0 whitespace-nowrap"
            >
              <Smartphone size={13} />
              <span>Compile APK</span>
            </button>
          </div>
        </header>

        {/* Canvas Workspace Viewport with Dot Grid & Interactive Animated Background */}
        <main 
          onClick={() => {
            if (isDeviceMenuOpen) setIsDeviceMenuOpen(false);
          }}
          className="flex-1 min-h-0 overflow-auto overscroll-contain flex items-center justify-center p-4 sm:p-6 relative canvas-grid scrollbar-thin"
        >
          <AnimatedBackground variant="studio" />
          <PhoneSimulator 
            appData={appData} 
            selectedDeviceId={selectedDeviceId}
            zoom={zoomScale}
            isGenerating={isGenerating}
            generatingStage={generatingStage}
            stages={stages}
            elapsedSeconds={elapsedSeconds}
            totalSeconds={activeTotalSeconds}
            onSkipGeneration={handleSkipPacing}
            onSelectDevice={setSelectedDeviceId}
            onGeneratePrompt={handleGenerate}
          />
        </main>
      </div>

      {/* MODALS */}
      {/* 1. In-App Logo Designer */}
      <LogoDesignerModal
        isOpen={isLogoModalOpen}
        onClose={() => setIsLogoModalOpen(false)}
        appName={appData?.name || 'MyApp'}
        appTheme={appData?.theme}
      />

      {/* 2. Push to GitHub Modal */}
      <GitHubPushModal
        isOpen={isGitHubModalOpen}
        onClose={() => setIsGitHubModalOpen(false)}
        appData={appData}
        tokens={tokens}
        onDeductTokens={deductTokens}
        onSyncTokens={syncTokenBalance}
        onOpenTokens={() => setIsTokenModalOpen(true)}
      />


      {/* 4. APK Compilation & QR Code Modal */}
      <BuildModal
        isOpen={isBuildModalOpen}
        onClose={() => setIsBuildModalOpen(false)}
        appData={appData}
        tokens={tokens}
        onDeductTokens={deductTokens}
        onSyncTokens={syncTokenBalance}
        onOpenTokens={() => setIsTokenModalOpen(true)}
      />

      {/* 5. Code Inspector Drawer */}
      <CodeDrawer
        isOpen={isCodeDrawerOpen}
        onClose={() => setIsCodeDrawerOpen(false)}
        appData={appData}
      />

      {/* 6. Settings Modal */}
      <SettingsModal
        isOpen={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
        apiKey={apiKey}
        setApiKey={setApiKey}
        model={model}
        setModel={setModel}
        provider={provider}
        setProvider={setProvider}
      />

      {/* 7. Saved Projects Modal */}
      <ProjectsModal
        isOpen={isProjectsModalOpen}
        onClose={() => setIsProjectsModalOpen(false)}
        onLoadProject={(proj) => {
          setAppData(proj);
          setChatHistory(prev => [
            ...prev,
            {
              id: `load_${Date.now()}`,
              sender: 'ai',
              text: `Loaded project "${proj.name}". Fully functional architecture and Flutter code synthesized for Android 15.`,
              timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
              app: proj,
            }
          ]);
        }}
      />

      {/* 8. Autonomous AI Agent Mesh Inspector Modal */}
      <AIAgentsModal
        isOpen={isAgentsModalOpen}
        onClose={() => setIsAgentsModalOpen(false)}
      />

      {/* 9. Production Backend REST API & Database Inspector Modal */}
      <BackendModal
        isOpen={isBackendModalOpen}
        onClose={() => setIsBackendModalOpen(false)}
        appData={appData}
      />

      {/* 10. Automated AI Test Suite & QA Modal */}
      <AITestSuiteModal
        isOpen={isAITestModalOpen}
        onClose={() => setIsAITestModalOpen(false)}
        appData={appData}
      />

      {/* 11. AI Image Studio & Visual Asset Generation Modal */}
      <ImageGeneratorModal
        isOpen={isImageModalOpen}
        onClose={() => setIsImageModalOpen(false)}
        appData={appData}
        onUpdateApp={setAppData}
        tokens={tokens}
        onDeductTokens={deductTokens}
        onSyncTokens={syncTokenBalance}
        onOpenTokens={() => setIsTokenModalOpen(true)}
      />


    </div>
  );

  return (
    <>
      <CustomCursor />

      <Routes>
        <Route 
          path="/" 
          element={
            <LandingPage
              onLaunchStudio={handleLaunchStudioWithTemplate}
              onOpenAuth={() => setIsAuthModalOpen(true)}
              user={user}
              tokens={tokens}
              maxTokens={maxTokens}
              onOpenTokens={() => setIsTokenModalOpen(true)}
              onRefillTokens={handleRefillTokens}
            />
          } 
        />
        <Route 
          path="/templates" 
          element={
            <TemplatesPage
              tokens={tokens}
              onOpenTokens={() => setIsTokenModalOpen(true)}
              user={user}
              onOpenAuth={() => setIsAuthModalOpen(true)}
              onLaunchStudioWithTemplate={handleLaunchStudioWithTemplate}
            />
          } 
        />
        <Route 
          path="/showcase" 
          element={
            <ShowcasePage
              tokens={tokens}
              onOpenTokens={() => setIsTokenModalOpen(true)}
              user={user}
              onOpenAuth={() => setIsAuthModalOpen(true)}
            />
          } 
        />
        <Route 
          path="/docs" 
          element={
            <DocsPage
              tokens={tokens}
              onOpenTokens={() => setIsTokenModalOpen(true)}
              user={user}
              onOpenAuth={() => setIsAuthModalOpen(true)}
            />
          } 
        />
        <Route 
          path="/pricing" 
          element={
            <PricingPage
              tokens={tokens}
              onOpenTokens={() => setIsTokenModalOpen(true)}
              user={user}
              onOpenAuth={() => setIsAuthModalOpen(true)}
              onRefillTokens={handleRefillTokens}
              onTokenUpdate={(newBal) => syncTokenBalance(newBal)}
            />
          } 
        />
        <Route 
          path="/studio" 
          element={renderStudioWorkspace()} 
        />
        <Route path="/privacy" element={<LegalPage section="privacy" tokens={tokens} onOpenTokens={() => setIsTokenModalOpen(true)} user={user} onOpenAuth={() => setIsAuthModalOpen(true)} />} />
        <Route path="/terms" element={<LegalPage section="terms" tokens={tokens} onOpenTokens={() => setIsTokenModalOpen(true)} user={user} onOpenAuth={() => setIsAuthModalOpen(true)} />} />
        <Route path="/refund-policy" element={<LegalPage section="refund" tokens={tokens} onOpenTokens={() => setIsTokenModalOpen(true)} user={user} onOpenAuth={() => setIsAuthModalOpen(true)} />} />
        <Route path="/contact" element={<LegalPage section="contact" tokens={tokens} onOpenTokens={() => setIsTokenModalOpen(true)} user={user} onOpenAuth={() => setIsAuthModalOpen(true)} />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>

      {/* Global Auth Modal */}
      <AuthModal
        isOpen={isAuthModalOpen}
        onClose={() => {
          setIsAuthModalOpen(false);
          setPendingStudioRedirect(false);
        }}
        user={user}
        onLogin={handleLogin}
        onLogout={handleLogout}
      />

      {/* Global Token Modal */}
      <TokenModal
        isOpen={isTokenModalOpen}
        onClose={() => setIsTokenModalOpen(false)}
        tokens={tokens}
        maxTokens={maxTokens}
        onRefill={handleRefillTokens}
        onTokenUpdate={(newBal) => syncTokenBalance(newBal)}
        user={user}
      />

      {/* Global Token Toast */}
      {tokenToast && (
        <div className="fixed bottom-6 right-6 z-50 px-4 py-2.5 rounded-2xl bg-slate-900/90 text-white text-xs font-bold shadow-xl border border-slate-700/60 backdrop-blur-md flex items-center gap-2 animate-fade-in">
          <Zap size={14} className="text-amber-400 fill-amber-400" />
          <span>{tokenToast}</span>
        </div>
      )}
    </>
  );
}
