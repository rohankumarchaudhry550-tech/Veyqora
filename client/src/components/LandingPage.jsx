import React, { useState, useEffect, useRef } from 'react';
import { 
  Sparkles, Smartphone, ArrowRight, Zap, Shield, Cpu, 
  Download, Code2, Layers, CheckCircle2, QrCode, 
  Palette, RefreshCw, Box, ExternalLink, ChevronDown, Check,
  Tablet, Globe, Lock, Play, Pause, Star, Server, FlaskConical, ImageIcon,
  Terminal, Flame, Award, Heart, ShoppingCart, Compass, CheckCircle,
  TrendingUp, BarChart3, Wifi, BatteryCharging, Send, Search,
  ArrowLeft, Plus, Minus, Trash2, MapPin, Clock, CreditCard,
  ChevronRight, User, CheckCheck, SlidersHorizontal, Share2,
  SkipForward, SkipBack, Volume2, Volume1, VolumeX, Power, Music, Headphones, Radio,
  RotateCcw, Dumbbell, Activity, Coins, Wallet, Calendar, Plane, Palmtree,
  Eye, EyeOff, Mic, Rocket, GitBranch, Database, Workflow, Layout,
  Paperclip, Monitor, Maximize2, Minimize2, Copy, Wand2, X, MessageSquare, CornerDownLeft, Bot
} from 'lucide-react';
import { Link } from 'react-router-dom';
import Navbar from './Navbar';
import GithubIcon from './GithubIcon';
import AnimatedBackground from './AnimatedBackground';
import FigmaDesignCanvas from './FigmaDesignCanvas';
import Footer from './Footer';

export default function LandingPage({ 
  onLaunchStudio, 
  onOpenAuth, 
  user, 
  tokens = 100, 
  maxTokens = 100, 
  onOpenTokens, 
  onRefillTokens 
}) {
  const [openFaq, setOpenFaq] = useState(null);
  const [heroPrompt, setHeroPrompt] = useState('');
  const [activeHeroTab, setActiveHeroTab] = useState('split'); // 'split' | 'phone' | 'flutter' | 'backend'
  const [activeDemoApp, setActiveDemoApp] = useState('food'); // 'food' | 'crypto' | 'fitness' | 'cafe' | 'music' | 'travel'
  const [scrollProgress, setScrollProgress] = useState(0);

  // Veyqora Studio & Copilot States
  const [deviceViewport, setDeviceViewport] = useState('mobile'); // 'mobile' | 'tablet'
  const [attachedFile, setAttachedFile] = useState(null);
  const [copilotInput, setCopilotInput] = useState('');
  const [isCopilotThinking, setIsCopilotThinking] = useState(false);
  const copilotChatContainerRef = useRef(null);

  const [copilotMessages, setCopilotMessages] = useState([
    {
      id: 'msg-init-1',
      sender: 'user',
      text: 'Build a gourmet food delivery app with woodfired pizzas, cart calculation, and live tracking',
      time: '11:24 AM'
    },
    {
      id: 'msg-init-2',
      sender: 'ai',
      text: 'Synthesized CraveDash Delivery with 6-screen multi-page architecture, Material 3 Flutter widgets, and Express.js SQLite backend.',
      time: '11:24 AM',
      steps: [
        'Screen 1/6: Home catalog with hero drops compiled',
        'Screen 2/6: Dynamic keyword search & filter matrix',
        'Screen 3/6: Rich modal item details & variant selector',
        'Screen 4/6: Reactive Cart Provider with coupon validation',
        'Screen 5/6: Order tracking with live GPS biker telemetry',
        'Screen 6/6: Profile & digital loyalty stamps ledger',
        'Wired live Express REST endpoints: POST /api/v1/orders'
      ]
    }
  ]);

  // Autonomous Multi-App Experience Tour (14s cycle with automated multi-page journey)
  const DEMO_APP_KEYS = ['food', 'crypto', 'fitness', 'cafe', 'music', 'travel'];
  const [isAutoTourActive, setIsAutoTourActive] = useState(false);
  const [tourTimeMs, setTourTimeMs] = useState(0); // 0 to 14000 ms
  const [userInteracted, setUserInteracted] = useState(false);
  const [userInteractTimer, setUserInteractTimer] = useState(null);
  const [isAppTransitioning, setIsAppTransitioning] = useState(false);

  // Interactive In-Phone Virtual Mobile Sandbox Multi-Page State
  const [phoneNavTab, setPhoneNavTab] = useState('home'); // 'home' | 'explore' | 'cart' | 'profile' | 'detail'
  const [previousTab, setPreviousTab] = useState('home');
  const [selectedDetailItem, setSelectedDetailItem] = useState(null);
  const [detailQuantity, setDetailQuantity] = useState(1);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [phoneCart, setPhoneCart] = useState({});
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [phoneToast, setPhoneToast] = useState('');
  const [likedItems, setLikedItems] = useState({});

  // App-specific rich interactive states
  const [cryptoSwapped, setCryptoSwapped] = useState(false);
  const [cryptoHideBalance, setCryptoHideBalance] = useState(false);
  const [loggedSetsCount, setLoggedSetsCount] = useState(2);
  const [caloriesBurned, setCaloriesBurned] = useState(420);
  const [cafeStampsCount, setCafeStampsCount] = useState(8);
  const [isPlayingMusic, setIsPlayingMusic] = useState(true);
  const [activeTrackIndex, setActiveTrackIndex] = useState(0);
  const [travelReservationMade, setTravelReservationMade] = useState(false);

  // Vibe Coding Studio & AI Mesh State
  const [isVoiceListening, setIsVoiceListening] = useState(false);
  const [activeVibeModel, setActiveVibeModel] = useState('Gemini 2.5 Pro');

  // Hero Phone Hardware Button Simulation States
  const [heroPhonePoweredOn, setHeroPhonePoweredOn] = useState(true);
  const [heroVolumeLevel, setHeroVolumeLevel] = useState(70);
  const [showHeroVolumeHud, setShowHeroVolumeHud] = useState(false);
  const volumeHudTimerRef = useRef(null);

  const triggerHeroVolume = (delta) => {
    if (!heroPhonePoweredOn) return;
    const newVol = Math.min(100, Math.max(0, heroVolumeLevel + delta));
    setHeroVolumeLevel(newVol);
    setShowHeroVolumeHud(true);
    if (volumeHudTimerRef.current) clearTimeout(volumeHudTimerRef.current);
    volumeHudTimerRef.current = setTimeout(() => {
      setShowHeroVolumeHud(false);
    }, 2000);
  };

  const toggleHeroPower = () => {
    setHeroPhonePoweredOn(prev => !prev);
    if (heroPhonePoweredOn) {
      setShowHeroVolumeHud(false);
    }
  };

  const handleToggleVoiceVibe = () => {
    if (isVoiceListening) {
      setIsVoiceListening(false);
      return;
    }
    setIsVoiceListening(true);
    triggerPhoneToast('🎙️ Listening: Speak your vibe...');
    
    setTimeout(() => {
      const voiceVibes = [
        'Build a luxury sneaker drop app with 3D unboxing, Apple Pay, and live countdown timer',
        'Create a dark cyberpunk crypto wallet with instant token swap, candlestick charts, and wallet connect',
        'Design an artisan sourdough pizza kitchen with custom toppings builder and live biker GPS tracking',
        'Design a luxury modern villa rental app with interactive 3D virtual tour and instant booking'
      ];
      const randomVibe = voiceVibes[Math.floor(Math.random() * voiceVibes.length)];
      setHeroPrompt(randomVibe);
      setIsVoiceListening(false);
      triggerPhoneToast('✨ Vibe Transcribed! Click Synthesize to Build');
    }, 1800);
  };

  const handleStudioClick = (template = null) => {
    onLaunchStudio(template);
  };

  const handlePromptSubmit = (e) => {
    e?.preventDefault?.();
    if (!heroPrompt.trim()) {
      handleStudioClick();
      return;
    }
    // Launch studio with custom prompt
    onLaunchStudio({
      id: 'custom_prompt',
      name: heroPrompt.length > 25 ? heroPrompt.substring(0, 22) + '...' : heroPrompt,
      initialPrompt: heroPrompt
    });
  };

  const handleEnhancePrompt = () => {
    const raw = heroPrompt.trim();
    const polished = raw
      ? `Fullstack production app: ${raw}. Include responsive Material 3 UI, SQLite data persistence, Express REST endpoints with JWT auth, real-time search filtering, dynamic cart/checkout state, and signed release APK.`
      : `Build an artisan coffee order ahead app with espresso catalog, oat milk customization, digital stamp loyalty card, and live barista order queue.`;
    setHeroPrompt(polished);
    triggerPhoneToast('✨ Prompt Enhanced with Fullstack Architecture!');
  };

  const handleAttachMockup = () => {
    if (attachedFile) {
      setAttachedFile(null);
      triggerPhoneToast('Removed attachment');
      return;
    }
    setAttachedFile({
      name: 'mobile_figma_wireframe_v2.png',
      size: '2.4 MB'
    });
    triggerPhoneToast('📎 Mockup Attached: mobile_figma_wireframe_v2.png');
  };

  const handleCopilotSubmit = (e, overrideQuery = null) => {
    e?.preventDefault?.();
    const rawQuery = typeof overrideQuery === 'string' ? overrideQuery : copilotInput;
    if (!rawQuery.trim() || isCopilotThinking) return;

    const query = rawQuery.trim();
    const userMsg = {
      id: `usr_${Date.now()}`,
      sender: 'user',
      text: query,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };
    setCopilotMessages(prev => [...prev, userMsg]);
    setCopilotInput('');
    setIsCopilotThinking(true);

    setTimeout(() => {
      const lower = query.toLowerCase();
      let replyText = '';
      let replySteps = [];

      if (lower.includes('discount') || lower.includes('coupon') || lower.includes('promo') || lower.includes('20%')) {
        replyText = 'Applied promotional code VEYQORA20 (20% off) to your active cart!';
        replySteps = ['Validated coupon rules with SQLite backend', 'Recalculated subtotal & applied 20% discount'];
        triggerPhoneToast('🏷️ Code VEYQORA20 applied (-20%)!');
      } else if (lower.includes('burger') || lower.includes('wagyu') || lower.includes('food')) {
        replyText = 'Added Double Smash Wagyu Burger ($14.00) to your live cart.';
        replySteps = ['Updated Cart Provider state', 'Persisted cart item to session storage'];
        setPhoneCart(prev => ({ ...prev, 'food-2': (prev['food-2'] || 0) + 1 }));
        triggerPhoneToast('🍔 Added Wagyu Burger to Cart!');
      } else if (lower.includes('crypto') || lower.includes('trading') || lower.includes('trade')) {
        replyText = 'Switched active workspace to HyperTrade Apex Terminal with real-time candlestick telemetry.';
        replySteps = ['Loaded order book WebSocket simulator', 'Rendered dark institutional trading HUD'];
        setActiveDemoApp('crypto');
        triggerPhoneToast('📈 Switched to HyperTrade Apex!');
      } else if (lower.includes('music') || lower.includes('beat') || lower.includes('daw')) {
        replyText = 'Switched active workspace to StudioPulse Beat Sequencer with 16-step matrix.';
        replySteps = ['Initialized 128 BPM audio clock', 'Rendered step sequencer matrix'];
        setActiveDemoApp('music');
        triggerPhoneToast('🎵 Switched to StudioPulse!');
      } else if (lower.includes('dark') || lower.includes('theme')) {
        replyText = 'Updated design tokens to High-Contrast OLED Dark Mode.';
        replySteps = ['Overrode Material 3 ColorSchemeSeed', 'Refreshed canvas shaders'];
        triggerPhoneToast('🌙 Applied Dark Mode Tokens!');
      } else {
        replyText = `Understood: "${query}". Updated application schema, re-compiled Dart widgets, and hot-reloaded the live preview.`;
        replySteps = ['Parsed semantic user instruction', 'Updated responsive widget constraints', 'Executed instant edge hot-reload'];
        triggerPhoneToast('✨ App Hot-Reloaded!');
      }

      setCopilotMessages(prev => [
        ...prev,
        {
          id: `ai_${Date.now()}`,
          sender: 'ai',
          text: replyText,
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          steps: replySteps
        }
      ]);
      setIsCopilotThinking(false);
      setTimeout(() => {
        if (copilotChatContainerRef.current) {
          copilotChatContainerRef.current.scrollTo({
            top: copilotChatContainerRef.current.scrollHeight,
            behavior: 'smooth',
          });
        }
      }, 50);
    }, 700);
  };

  // Demo Apps Data for Interactive Hero Mockup (Comprehensive Multi-Page Catalog)
  const HERO_DEMO_APPS = {
    food: {
      name: 'CraveDash Delivery',
      tagline: 'Gourmet street food & pizzas delivered in 25 mins',
      accent: '#EA580C',
      accentDark: '#C2410C',
      categories: ['All', 'Pizzas', 'Burgers', 'Sushi & Bowls', 'Tacos', 'Desserts'],
      heroTitle: 'Woodfired Truffle Pizzas',
      heroSubtitle: 'Hand-stretched sourdough with fresh mozzarella & black truffle',
      heroImage: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=800&auto=format&fit=crop&q=80',
      category: 'Artisan Pizzas',
      price: '$18.50',
      numericPrice: 18.50,
      originalPrice: '$24.00',
      badge: 'Bestseller 40% Off',
      items: [
        {
          id: 'food-1',
          name: 'Woodfired Truffle Pizza',
          category: 'Pizzas',
          price: '$18.50',
          numericPrice: 18.50,
          rating: 4.9,
          reviews: 620,
          tag: 'Bestseller',
          meta: '25 mins • 640 kcal',
          img: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=600&auto=format&fit=crop&q=80',
          desc: 'Hand-stretched sourdough crust, organic Fior di Latte mozzarella, shaved Umbrian black truffles, and fresh garden basil baked in a 900° wood stone oven.'
        },
        {
          id: 'food-2',
          name: 'Double Smash Wagyu Burger',
          category: 'Burgers',
          price: '$14.00',
          numericPrice: 14.00,
          rating: 4.8,
          reviews: 490,
          tag: 'Popular',
          meta: '18 mins • 720 kcal',
          img: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600&auto=format&fit=crop&q=80',
          desc: 'Twin aged Wagyu beef patties smashed crispy with melted sharp cheddar, caramelized shallots, house truffle aioli on a toasted brioche bun.'
        },
        {
          id: 'food-3',
          name: 'Tokyo Teriyaki Salmon Bowl',
          category: 'Sushi & Bowls',
          price: '$16.80',
          numericPrice: 16.80,
          rating: 4.9,
          reviews: 340,
          tag: 'Healthy',
          meta: '20 mins • 510 kcal',
          img: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=600&auto=format&fit=crop&q=80',
          desc: 'Seared Pacific salmon glazed with reduction teriyaki sauce, Hass avocado slices, edamame, pickled cucumber, and furikake over short-grain sushi rice.'
        },
        {
          id: 'food-4',
          name: 'Crispy Birria Quesatacos (3x)',
          category: 'Tacos',
          price: '$13.50',
          numericPrice: 13.50,
          rating: 4.9,
          reviews: 780,
          tag: 'Chef Choice',
          meta: '15 mins • 580 kcal',
          img: 'https://images.unsplash.com/photo-1551504734-5ee1c4a1479b?w=600&auto=format&fit=crop&q=80',
          desc: 'Slow-simmered Jalisco shredded beef brisket folded with melted Oaxaca cheese in grilled corn tortillas, served with rich cilantro-lime consommé broth.'
        },
        {
          id: 'food-5',
          name: 'Pugliese Burrata Caprese',
          category: 'Pizzas',
          price: '$12.00',
          numericPrice: 12.00,
          rating: 4.7,
          reviews: 215,
          tag: 'Fresh',
          meta: '10 mins • 380 kcal',
          img: 'https://images.unsplash.com/photo-1592417817098-8f3d6910985c?w=600&auto=format&fit=crop&q=80',
          desc: 'Whole fresh Italian burrata ball surrounded by colorful heirloom cherry tomatoes, 12-year aged Modena balsamic reduction, and extra-virgin olive oil.'
        },
        {
          id: 'food-6',
          name: 'Molten Belgian Chocolate Cake',
          category: 'Desserts',
          price: '$8.50',
          numericPrice: 8.50,
          rating: 5.0,
          reviews: 890,
          tag: 'Sweet Treat',
          meta: '12 mins • 440 kcal',
          img: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=600&auto=format&fit=crop&q=80',
          desc: 'Warm Belgian dark chocolate lava cake with a rich molten center, dusted with Dutch cocoa and served with Madagascar vanilla bean gelato.'
        }
      ],
      flutterSnippet: `class FoodApp extends StatelessWidget {
  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      theme: ThemeData(
        useMaterial3: true,
        colorSchemeSeed: Color(0xFFEA580C),
      ),
      home: FoodHomeScreen(),
    );
  }
}`,
      backendSnippet: `// GET /api/v1/apps/crave_dash/items
router.get('/items', (req, res) => {
  const items = db.query('SELECT * FROM products');
  res.json({ success: true, count: items.length, items });
});`
    },
    crypto: {
      name: 'CryptoSphere Vault',
      tagline: 'Multi-chain decentralized portfolio & Web3 wallet',
      accent: '#7C3AED',
      accentDark: '#6D28D9',
      categories: ['All', 'Layer 1', 'DeFi', 'AI & Data', 'Gaming', 'Staking'],
      heroTitle: 'Total Balance: $48,924.50',
      heroSubtitle: '+14.8% past 24 hours across 6 connected chains',
      heroImage: 'https://images.unsplash.com/photo-1639762681485-074b7f938ba0?w=800&auto=format&fit=crop&q=80',
      category: 'Major Assets',
      price: '$67,450.00',
      numericPrice: 67450.00,
      originalPrice: '$62,100.00',
      badge: 'Bullish Breakout',
      items: [
        {
          id: 'crypto-1',
          name: 'Bitcoin (BTC)',
          category: 'Layer 1',
          price: '$67,450.00',
          numericPrice: 67450.00,
          rating: 5.0,
          reviews: 12400,
          tag: '+4.2% 24h',
          meta: 'Mkt Cap: $1.32T • Rank #1',
          img: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=600&auto=format&fit=crop&q=80',
          desc: 'The original decentralized digital currency and global immutable store of value, secured by proof-of-work consensus.'
        },
        {
          id: 'crypto-2',
          name: 'Ethereum (ETH)',
          category: 'Layer 1',
          price: '$3,520.10',
          numericPrice: 3520.10,
          rating: 4.9,
          reviews: 9400,
          tag: '+6.8% 24h',
          meta: 'Mkt Cap: $422B • Rank #2',
          img: 'https://images.unsplash.com/photo-1622979135225-d2ba269bc1df?w=600&auto=format&fit=crop&q=80',
          desc: 'The global open-source decentralized computing platform powering smart contracts, DeFi ecosystems, and rollups.'
        },
        {
          id: 'crypto-3',
          name: 'Solana (SOL)',
          category: 'Layer 1',
          price: '$178.40',
          numericPrice: 178.40,
          rating: 4.9,
          reviews: 6300,
          tag: '+11.4% 24h',
          meta: 'Mkt Cap: $84B • 65k TPS',
          img: 'https://images.unsplash.com/photo-1621416894569-0f39ed31d247?w=600&auto=format&fit=crop&q=80',
          desc: 'High-speed Proof-of-History layer-1 blockchain built for blazing-fast decentralized finance, consumer dApps, and payments.'
        },
        {
          id: 'crypto-4',
          name: 'Chainlink (LINK)',
          category: 'AI & Data',
          price: '$18.90',
          numericPrice: 18.90,
          rating: 4.8,
          reviews: 4100,
          tag: '+8.3% 24h',
          meta: 'Mkt Cap: $11.2B • Oracle',
          img: 'https://images.unsplash.com/photo-1642543492481-44e81e3914a7?w=600&auto=format&fit=crop&q=80',
          desc: 'The industry-standard Web3 services platform connecting real-world data and verifiable off-chain computation to smart contracts.'
        },
        {
          id: 'crypto-5',
          name: 'Render Network (RNDR)',
          category: 'AI & Data',
          price: '$9.85',
          numericPrice: 9.85,
          rating: 4.9,
          reviews: 3200,
          tag: '+19.2% 24h',
          meta: 'Mkt Cap: $3.8B • AI GPU',
          img: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=600&auto=format&fit=crop&q=80',
          desc: 'Decentralized GPU-based rendering and AI inference network enabling scalable 3D generation and machine learning compute.'
        },
        {
          id: 'crypto-6',
          name: 'Avalanche (AVAX)',
          category: 'Layer 1',
          price: '$34.60',
          numericPrice: 34.60,
          rating: 4.7,
          reviews: 2800,
          tag: '+5.1% 24h',
          meta: 'Mkt Cap: $13.5B • Subnets',
          img: 'https://images.unsplash.com/photo-1622979135240-caa6648190b6?w=600&auto=format&fit=crop&q=80',
          desc: 'Eco-friendly smart contracts platform with near-instant transaction finality and customizable institutional subnets.'
        }
      ],
      flutterSnippet: `class CryptoVaultApp extends StatelessWidget {
  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      theme: ThemeData(
        useMaterial3: true,
        brightness: Brightness.dark,
        colorSchemeSeed: Color(0xFF7C3AED),
      ),
      home: CryptoPortfolioScreen(),
    );
  }
}`,
      backendSnippet: `// GET /api/v1/apps/crypto_vault/portfolio
router.get('/portfolio', async (req, res) => {
  const balances = await getLiveTokens(req.user.id);
  res.json({ success: true, totalUsd: 48924.50, balances });
});`
    },
    fitness: {
      name: 'FitForge Pro',
      tagline: 'Adaptive workout programs, sets logger & athletic metrics',
      accent: '#059669',
      accentDark: '#047857',
      categories: ['All', 'Strength', 'HIIT Cardio', 'Mobility', 'Core', 'Nutrition'],
      heroTitle: 'Chest & Back Hypertrophy',
      heroSubtitle: '45 mins • 420 kcal • 5 Sets to Failure',
      heroImage: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=800&auto=format&fit=crop&q=80',
      category: 'Daily Workout',
      price: '$29.99/mo',
      numericPrice: 29.99,
      originalPrice: '$49.99/mo',
      badge: 'Daily Recommended',
      items: [
        {
          id: 'fit-1',
          name: 'Incline Dumbbell Press',
          category: 'Strength',
          price: '$29.99/mo',
          numericPrice: 29.99,
          rating: 4.9,
          reviews: 820,
          tag: 'Hypertrophy',
          meta: '4 Sets • 12 Reps • 140 kcal',
          img: 'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?w=600&auto=format&fit=crop&q=80',
          desc: 'Focus on upper clavicular pectoral development with 30-degree incline and controlled 3-second negative eccentric tempo.'
        },
        {
          id: 'fit-2',
          name: 'Weighted Lat Pull-Ups',
          category: 'Strength',
          price: '$29.99/mo',
          numericPrice: 29.99,
          rating: 4.9,
          reviews: 640,
          tag: 'V-Taper',
          meta: '3 Sets • 8 Reps • 110 kcal',
          img: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?w=600&auto=format&fit=crop&q=80',
          desc: 'Target latissimus dorsi and upper back thickness using strict range of motion with progressive weight belt loading.'
        },
        {
          id: 'fit-3',
          name: 'Barbell Romanian Deadlift',
          category: 'Strength',
          price: '$29.99/mo',
          numericPrice: 29.99,
          rating: 4.8,
          reviews: 510,
          tag: 'Posterior',
          meta: '4 Sets • 10 Reps • 190 kcal',
          img: 'https://images.unsplash.com/photo-1574680096145-d05b474e2155?w=600&auto=format&fit=crop&q=80',
          desc: 'Maximum hamstring elongation and glute activation with neutral spine, hinged hips, and loaded barbell descent.'
        },
        {
          id: 'fit-4',
          name: 'HIIT Assault Bike Sprints',
          category: 'HIIT Cardio',
          price: '$29.99/mo',
          numericPrice: 29.99,
          rating: 4.9,
          reviews: 930,
          tag: 'Fat Burn',
          meta: '8 Rounds • 20s Work • 220 kcal',
          img: 'https://images.unsplash.com/photo-1540497077202-7c8a3999166f?w=600&auto=format&fit=crop&q=80',
          desc: 'High-intensity anaerobic power intervals designed to trigger peak VO2 max and 24-hour excess post-exercise oxygen consumption.'
        },
        {
          id: 'fit-5',
          name: 'Hanging Leg Raises to Bar',
          category: 'Core',
          price: '$29.99/mo',
          numericPrice: 29.99,
          rating: 4.7,
          reviews: 380,
          tag: 'Deep Core',
          meta: '3 Sets • 15 Reps • 80 kcal',
          img: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=600&auto=format&fit=crop&q=80',
          desc: 'Strict gymnastic leg raises targeting the rectus abdominis, hip flexors, and scapular depression stabilizers.'
        },
        {
          id: 'fit-6',
          name: 'Spinal Decompression & Yoga Flow',
          category: 'Mobility',
          price: '$29.99/mo',
          numericPrice: 29.99,
          rating: 5.0,
          reviews: 490,
          tag: 'Recovery',
          meta: '25 mins • Full Mobility • 90 kcal',
          img: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=600&auto=format&fit=crop&q=80',
          desc: 'Restorative sequence combining pigeon pose, thoracic extensions, and diaphragmatic breathing for joint longevity.'
        }
      ],
      flutterSnippet: `class FitForgeApp extends StatelessWidget {
  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      theme: ThemeData(
        useMaterial3: true,
        colorSchemeSeed: Color(0xFF059669),
      ),
      home: WorkoutDashboardScreen(),
    );
  }
}`,
      backendSnippet: `// POST /api/v1/apps/fit_forge/workouts/log
router.post('/workouts/log', (req, res) => {
  const log = db.insertWorkout(req.body);
  res.status(201).json({ success: true, logId: log.id });
});`
    },
    cafe: {
      name: 'Roast & Brew Cafe',
      tagline: 'Single-origin roasts & handcrafted iced cold brews',
      accent: '#D97706',
      accentDark: '#B45309',
      categories: ['All', 'Cold Brews', 'Espresso', 'Pastries', 'Teas', 'Beans'],
      heroTitle: 'Madagascar Vanilla Cold Brew',
      heroSubtitle: 'Steeped for 18 hours with organic oat milk & cream',
      heroImage: 'https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?w=800&auto=format&fit=crop&q=80',
      category: 'Signature Brews',
      price: '$6.50',
      numericPrice: 6.50,
      originalPrice: '$8.00',
      badge: 'Barista Special',
      items: [
        {
          id: 'cafe-1',
          name: 'Iced Madagascar Cold Brew',
          category: 'Cold Brews',
          price: '$6.50',
          numericPrice: 6.50,
          rating: 5.0,
          reviews: 580,
          tag: 'Signature',
          meta: '18h Steeped • Oat Milk Foam',
          img: 'https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?w=600&auto=format&fit=crop&q=80',
          desc: 'Single-origin Ethiopian Yirgacheffe slow-steeped in cold filtered water for 18 hours, finished with vanilla bean cloud foam.'
        },
        {
          id: 'cafe-2',
          name: 'Artisan Almond Croissant',
          category: 'Pastries',
          price: '$4.75',
          numericPrice: 4.75,
          rating: 4.9,
          reviews: 410,
          tag: 'Fresh Baked',
          meta: 'Baked 6:00 AM • Organic Butter',
          img: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=600&auto=format&fit=crop&q=80',
          desc: 'Twice-baked French butter croissant filled with velvety almond frangipane cream, topped with toasted sliced almonds.'
        },
        {
          id: 'cafe-3',
          name: 'Spanish Cortado Double',
          category: 'Espresso',
          price: '$4.50',
          numericPrice: 4.50,
          rating: 4.8,
          reviews: 280,
          tag: 'Balanced',
          meta: 'Equal Ratio • Steamed Milk',
          img: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=600&auto=format&fit=crop&q=80',
          desc: 'Double shot of our seasonal espresso cut with equal parts velvety steamed whole milk in a heavy fluted Gibraltar tumbler.'
        },
        {
          id: 'cafe-4',
          name: 'Ceremonial Matcha Cloud Latte',
          category: 'Teas',
          price: '$6.25',
          numericPrice: 6.25,
          rating: 4.9,
          reviews: 490,
          tag: 'Antioxidant',
          meta: 'First Harvest Uji • Oat Milk',
          img: 'https://images.unsplash.com/photo-1536256263959-770b48d82b0a?w=600&auto=format&fit=crop&q=80',
          desc: 'Authentic stone-ground Uji ceremonial matcha hand-whisked with hot water, layered over iced organic oat milk.'
        },
        {
          id: 'cafe-5',
          name: 'Smoked Salmon Everything Bagel',
          category: 'Pastries',
          price: '$8.90',
          numericPrice: 8.90,
          rating: 4.7,
          reviews: 320,
          tag: 'Savory',
          meta: 'Wild Salmon • Dill Cream Cheese',
          img: 'https://images.unsplash.com/photo-1525351484163-7529414344d8?w=600&auto=format&fit=crop&q=80',
          desc: 'Freshly toasted New York style everything bagel with whipped herb cream cheese, Scottish smoked salmon, red onion, and capers.'
        },
        {
          id: 'cafe-6',
          name: 'Ethiopian Heirloom Whole Beans',
          category: 'Beans',
          price: '$18.00',
          numericPrice: 18.00,
          rating: 5.0,
          reviews: 210,
          tag: 'Whole Bean 250g',
          meta: 'Washed Process • Floral & Citrus',
          img: 'https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=600&auto=format&fit=crop&q=80',
          desc: 'Direct-trade heirloom varietal roasted light-medium, featuring tasting notes of jasmine flower, bergamot tea, and ripe peach.'
        }
      ],
      flutterSnippet: `class RoastBrewApp extends StatelessWidget {
  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      theme: ThemeData(
        useMaterial3: true,
        colorSchemeSeed: Color(0xFFD97706),
      ),
      home: CafeCatalogScreen(),
    );
  }
}`,
      backendSnippet: `// POST /api/v1/apps/roast_brew/orders
router.post('/orders', (req, res) => {
  const order = db.createOrder(req.body);
  res.status(201).json({ success: true, orderId: order.id, etaMins: 10 });
});`
    },
    music: {
      name: 'BeatFlow Spatial Stream',
      tagline: 'Lossless 24-bit audio & curated personalized playlists',
      accent: '#EC4899',
      accentDark: '#DB2777',
      categories: ['For You', 'Trending Top 50', 'Lo-Fi Chill', 'Electronic', 'Acoustic', 'Podcasts'],
      heroTitle: 'Midnight City (Lo-Fi Chill Edition)',
      heroSubtitle: 'Playing in Dolby Atmos Spatial Audio • 320 kbps Lossless',
      heroImage: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=800&auto=format&fit=crop&q=80',
      category: 'Spatial Audio',
      price: 'Hi-Res Lossless',
      numericPrice: 9.99,
      originalPrice: '$14.99/mo',
      badge: 'Trending #1',
      items: [
        {
          id: 'music-1',
          name: 'Midnight City (Lo-Fi Chill)',
          category: 'Lo-Fi Chill',
          price: 'Single',
          numericPrice: 1.29,
          rating: 4.9,
          reviews: 1420,
          tag: 'Playing Now',
          meta: '3:28 • 1.4M Streams',
          img: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=600&auto=format&fit=crop&q=80',
          desc: 'Mellow vinyl crackles, warm Rhodes electric piano, and hypnotic downtempo drum breaks recorded live in Tokyo.'
        },
        {
          id: 'music-2',
          name: 'Neon Cyberwave Runner',
          category: 'Electronic',
          price: 'Track',
          numericPrice: 1.29,
          rating: 4.8,
          reviews: 890,
          tag: 'Synthwave',
          meta: '4:12 • 890K Streams',
          img: 'https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?w=600&auto=format&fit=crop&q=80',
          desc: 'Driving analog synth arpeggios and punchy Roland 808 basslines reminiscent of retro-futuristic cyberpunk anime.'
        },
        {
          id: 'music-3',
          name: 'Acoustic Sunday Sunrise',
          category: 'Acoustic',
          price: 'Single',
          numericPrice: 1.29,
          rating: 4.9,
          reviews: 620,
          tag: 'Chillout',
          meta: '2:55 • 620K Streams',
          img: 'https://images.unsplash.com/photo-1510915361894-db8b60106cb1?w=600&auto=format&fit=crop&q=80',
          desc: 'Gentle fingerpicked cedar guitar woven with delicate upright acoustic bass and warm analog tape saturation.'
        },
        {
          id: 'music-4',
          name: 'Deep Focus Binaural 432Hz',
          category: 'For You',
          price: 'Session',
          numericPrice: 1.29,
          rating: 5.0,
          reviews: 2100,
          tag: 'Study Flow',
          meta: '45 mins • 2.1M Streams',
          img: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=600&auto=format&fit=crop&q=80',
          desc: 'Scientifically calibrated alpha wave frequency soundscape engineered for deep programming concentration and flow state.'
        },
        {
          id: 'music-5',
          name: 'Tokyo Midnight Jazz Club',
          category: 'Trending Top 50',
          price: 'Live EP',
          numericPrice: 1.29,
          rating: 4.8,
          reviews: 430,
          tag: 'Live Session',
          meta: '5:04 • 430K Streams',
          img: 'https://images.unsplash.com/photo-1511192336575-5a79af67a629?w=600&auto=format&fit=crop&q=80',
          desc: 'Vintage ribbon microphone recording of live tenor saxophone and brushes over snare in a hidden Ginza basement club.'
        },
        {
          id: 'music-6',
          name: 'Aurora Borealis Ambient Drift',
          category: 'Electronic',
          price: 'Ambient',
          numericPrice: 1.29,
          rating: 4.9,
          reviews: 350,
          tag: 'Sleep Aid',
          meta: '7:10 • 350K Streams',
          img: 'https://images.unsplash.com/photo-1465847899084-d164df4dedc6?w=600&auto=format&fit=crop&q=80',
          desc: 'Subtle atmospheric textures and lush reverbs captured live under the northern lights in Tromso, Norway.'
        }
      ],
      flutterSnippet: `class BeatFlowApp extends StatelessWidget {
  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      theme: ThemeData.dark().copyWith(
        colorScheme: ColorScheme.fromSeed(seedColor: Color(0xFFEC4899), brightness: Brightness.dark),
      ),
      home: AudioPlayerVisualizerScreen(),
    );
  }
}`,
      backendSnippet: `// GET /api/v1/apps/beat_flow/stream/:trackId
router.get('/stream/:trackId', async (req, res) => {
  const stream = await audioVault.getStream(req.params.trackId);
  res.setHeader('Content-Type', 'audio/flac');
  stream.pipe(res);
});`
    },
    travel: {
      name: 'NomadLux Stays',
      tagline: 'Private cliffside villas & boutique luxury chalets',
      accent: '#0284C7',
      accentDark: '#0369A1',
      categories: ['All', 'Cliffside Villas', 'Alpine Chalets', 'Desert Domes', 'Forest Cabins', 'Islands'],
      heroTitle: 'Villa Uluwatu Cliffside',
      heroSubtitle: 'Private infinity pool overlooking the Indian Ocean • Bali',
      heroImage: 'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?w=800&auto=format&fit=crop&q=80',
      category: 'Boutique Escapes',
      price: '$340/night',
      numericPrice: 340.00,
      originalPrice: '$480/night',
      badge: 'Superhost Choice',
      items: [
        {
          id: 'travel-1',
          name: 'Villa Uluwatu Cliffside',
          category: 'Cliffside Villas',
          price: '$340/night',
          numericPrice: 340.00,
          rating: 4.98,
          reviews: 142,
          tag: 'Bestseller',
          meta: 'Bali, Indonesia • 4 Guests',
          img: 'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?w=600&auto=format&fit=crop&q=80',
          desc: 'Dramatic cliffside villa perched 100 meters above the surf with 180-degree sunset panoramas, private chef and heated infinity pool.'
        },
        {
          id: 'travel-2',
          name: 'Santorini Caldera Cave Suite',
          category: 'Cliffside Villas',
          price: '$420/night',
          numericPrice: 420.00,
          rating: 4.99,
          reviews: 210,
          tag: 'Romantic',
          meta: 'Oia, Greece • 2 Guests',
          img: 'https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?w=600&auto=format&fit=crop&q=80',
          desc: 'Whitewashed cave architecture featuring private outdoor jacuzzi, volcanic Aegean sea views, and complimentary champagne.'
        },
        {
          id: 'travel-3',
          name: 'Zermatt Alpine Glass Chalet',
          category: 'Alpine Chalets',
          price: '$560/night',
          numericPrice: 560.00,
          rating: 4.95,
          reviews: 98,
          tag: 'Matterhorn View',
          meta: 'Zermatt, Switzerland • 6 Guests',
          img: 'https://images.unsplash.com/photo-1502784444187-359ac186c5bb?w=600&auto=format&fit=crop&q=80',
          desc: 'Direct ski-in / ski-out timber lodge with floor-to-ceiling glass viewing the Matterhorn, outdoor cedar sauna and stone fireplace.'
        },
        {
          id: 'travel-4',
          name: 'Kyoto Arashiyama Ryokan',
          category: 'Forest Cabins',
          price: '$290/night',
          numericPrice: 290.00,
          rating: 4.96,
          reviews: 180,
          tag: 'Zen Retreat',
          meta: 'Kyoto, Japan • 2 Guests',
          img: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=600&auto=format&fit=crop&q=80',
          desc: 'Traditional cedar machiya nestled inside a bamboo grove, complete with private hinoki wood onsen bath and seasonal Kaiseki breakfast.'
        },
        {
          id: 'travel-5',
          name: 'Amalfi Coast Cliff House',
          category: 'Cliffside Villas',
          price: '$490/night',
          numericPrice: 490.00,
          rating: 4.97,
          reviews: 115,
          tag: 'Seaview',
          meta: 'Positano, Italy • 4 Guests',
          img: 'https://images.unsplash.com/photo-1533105079780-92b9be482077?w=600&auto=format&fit=crop&q=80',
          desc: 'Perched on the pastel cliffs of Positano with bougainvillea terraces, private lemon grove, and steps leading directly to private sea coves.'
        },
        {
          id: 'travel-6',
          name: 'Sedona Red Rock Glass Dome',
          category: 'Desert Domes',
          price: '$310/night',
          numericPrice: 310.00,
          rating: 4.93,
          reviews: 164,
          tag: 'Stargazing',
          meta: 'Sedona, Arizona • 2 Guests',
          img: 'https://images.unsplash.com/photo-1518780664697-55e3ad937233?w=600&auto=format&fit=crop&q=80',
          desc: 'Geometric geodesic glass dome for 360-degree dark-sky stargazing, nestled against sacred vortex red sandstone formations.'
        }
      ],
      flutterSnippet: `class NomadLuxApp extends StatelessWidget {
  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      theme: ThemeData(
        useMaterial3: true,
        colorSchemeSeed: Color(0xFF0284C7),
      ),
      home: DestinationExplorationScreen(),
    );
  }
}`,
      backendSnippet: `// POST /api/v1/apps/nomad_lux/bookings
router.post('/bookings', async (req, res) => {
  const reservation = await db.createStayReservation(req.body);
  res.status(201).json({ success: true, bookingId: reservation.id, status: 'confirmed' });
});`
    }
  };

  const DEMO_APPS_LIST = [
    { key: 'food', label: 'Food Delivery', icon: '🍕', prompt: 'Build an artisan food delivery app with burgers, pizzas, and live tracking' },
    { key: 'crypto', label: 'Web3 Crypto', icon: '💎', prompt: 'Create a modern crypto portfolio tracker with Bitcoin, Ethereum, and live DEX swap' },
    { key: 'fitness', label: 'Fitness & Gym', icon: '💪', prompt: 'Design an athletic fitness tracker with adaptive workouts and sets logger' },
    { key: 'cafe', label: 'Specialty Cafe', icon: '☕', prompt: 'Build a specialty cafe app with single-origin beans, loyalty stamp card, and mobile order ahead' },
    { key: 'music', label: 'BeatFlow Music', icon: '🎵', prompt: 'Create a spatial audio music player with lossless streaming, animated visualizer, and playlists' },
    { key: 'travel', label: 'NomadLux Travel', icon: '✈️', prompt: 'Design a luxury boutique villa booking app with destination search and instant reservations' },
  ];

  const currentHeroApp = HERO_DEMO_APPS[activeDemoApp] || HERO_DEMO_APPS.food;

  // Helper to trigger in-phone toast notification
  const triggerPhoneToast = (msg) => {
    setPhoneToast(msg);
    setTimeout(() => {
      setPhoneToast((prev) => (prev === msg ? '' : prev));
    }, 2200);
  };

  // Demo app switch handler that updates sandbox state with ultra-smooth crossfade
  const handleSelectDemoApp = (key, promptText) => {
    if (key === activeDemoApp) return;
    setIsAppTransitioning(true);
    setTimeout(() => {
      setActiveDemoApp(key);
      setPhoneNavTab('home');
      setSelectedDetailItem(null);
      setSearchQuery('');
      setSelectedCategory('All');
      setOrderPlaced(false);
      setCryptoSwapped(false);
      setTravelReservationMade(false);
      setTourTimeMs(0);
      
      // Seed initial cart with 2 default items
      const app = HERO_DEMO_APPS[key];
      if (app && app.items && app.items.length > 0) {
        setPhoneCart({
          [app.items[0].id]: { ...app.items[0], qty: 1 },
          ...(app.items[1] ? { [app.items[1].id]: { ...app.items[1], qty: 2 } } : {})
        });
      }
      setTimeout(() => {
        setIsAppTransitioning(false);
      }, 50);
    }, 280);
  };

  // Helper when user manually clicks or scrolls inside the phone (pauses tour for 15s)
  const handleManualPhoneInteraction = () => {
    setUserInteracted(true);
    if (userInteractTimer) clearTimeout(userInteractTimer);
    const timer = setTimeout(() => {
      setUserInteracted(false);
    }, 15000); // 15 seconds pause on manual interaction
    setUserInteractTimer(timer);
  };

  // Scroll Progress Indicator & Reveal on Scroll IntersectionObserver
  useEffect(() => {
    const handleScroll = () => {
      const totalScroll = document.documentElement.scrollHeight - window.innerHeight;
      if (totalScroll > 0) {
        setScrollProgress((window.scrollY / totalScroll) * 100);
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('reveal-visible');
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -40px 0px' }
    );

    const elements = document.querySelectorAll('.reveal-on-scroll');
    elements.forEach((el) => observer.observe(el));

    return () => {
      window.removeEventListener('scroll', handleScroll);
      observer.disconnect();
    };
  }, []);

  // Autonomous Guided Walkthrough Tour (14s complete cycle)
  useEffect(() => {
    if (!isAutoTourActive || userInteracted) return;

    const interval = setInterval(() => {
      setTourTimeMs((prev) => {
        const nextTime = prev + 100;

        // Stage 1: 0ms to 3500ms -> Home catalog view
        // Stage 2: 3500ms -> Auto-open primary item detail
        if (prev < 3500 && nextTime >= 3500) {
          const app = HERO_DEMO_APPS[activeDemoApp];
          if (app && app.items && app.items.length > 0) {
            setSelectedDetailItem(app.items[0]);
            setPhoneNavTab('detail');
          }
        }

        // Stage 3: 7500ms -> Auto-execute action & navigate to Cart/Action
        if (prev < 7500 && nextTime >= 7500) {
          const app = HERO_DEMO_APPS[activeDemoApp];
          if (app && app.items && app.items.length > 0) {
            if (activeDemoApp === 'food' || activeDemoApp === 'cafe') {
              handleAddToCart(app.items[0], 1);
            } else if (activeDemoApp === 'crypto') {
              setCryptoSwapped(true);
              triggerPhoneToast('Swapped 0.5 ETH → 9.87 SOL! Tx: 0x7fa...82c1');
            } else if (activeDemoApp === 'fitness') {
              setLoggedSetsCount(3);
              setCaloriesBurned((c) => c + 35);
              triggerPhoneToast('Set 3/4 Logged! +35 kcal burned 🔥');
            } else if (activeDemoApp === 'music') {
              setIsPlayingMusic(true);
              triggerPhoneToast('Now Streaming in Dolby Atmos');
            } else if (activeDemoApp === 'travel') {
              setTravelReservationMade(true);
              triggerPhoneToast('Villa Uluwatu Reserved! Check-in: Nov 14');
            }
          }
          setPhoneNavTab('cart');
        }

        // Stage 4: 10500ms -> Auto-confirm order / status display
        if (prev < 10500 && nextTime >= 10500) {
          if (activeDemoApp === 'food' || activeDemoApp === 'cafe') {
            setOrderPlaced(true);
          } else if (activeDemoApp === 'crypto') {
            setCryptoSwapped(true);
          } else if (activeDemoApp === 'travel') {
            setTravelReservationMade(true);
          }
        }

        // Stage 5: 14000ms -> Smooth transition into NEXT app!
        if (nextTime >= 14000) {
          const currentIdx = DEMO_APP_KEYS.indexOf(activeDemoApp);
          const nextIdx = (currentIdx + 1) % DEMO_APP_KEYS.length;
          const nextKey = DEMO_APP_KEYS[nextIdx];

          setIsAppTransitioning(true);
          setTimeout(() => {
            const nextApp = HERO_DEMO_APPS[nextKey];
            setActiveDemoApp(nextKey);
            setPhoneNavTab('home');
            setSelectedDetailItem(null);
            setSearchQuery('');
            setSelectedCategory('All');
            setOrderPlaced(false);
            setCryptoSwapped(false);
            setTravelReservationMade(false);
            if (nextApp?.items && nextApp.items.length > 0) {
              setPhoneCart({
                [nextApp.items[0].id]: { ...nextApp.items[0], qty: 1 },
                ...(nextApp.items[1] ? { [nextApp.items[1].id]: { ...nextApp.items[1], qty: 2 } } : {})
              });
            }
            setTimeout(() => {
              setIsAppTransitioning(false);
            }, 60);
          }, 320);

          return 0;
        }

        return nextTime;
      });
    }, 100);

    return () => clearInterval(interval);
  }, [isAutoTourActive, userInteracted, activeDemoApp]);

  // Seed initial cart on first mount
  useEffect(() => {
    const app = HERO_DEMO_APPS[activeDemoApp];
    if (app && app.items && app.items.length > 0 && Object.keys(phoneCart).length === 0) {
      setPhoneCart({
        [app.items[0].id]: { ...app.items[0], qty: 1 },
        ...(app.items[1] ? { [app.items[1].id]: { ...app.items[1], qty: 2 } } : {})
      });
    }
  }, []);

  // Cart operations
  const handleAddToCart = (item, qtyToAdd = 1, e = null) => {
    if (e) e.stopPropagation();
    setPhoneCart((prev) => {
      const existing = prev[item.id];
      const newQty = existing ? existing.qty + qtyToAdd : qtyToAdd;
      return {
        ...prev,
        [item.id]: { ...item, qty: newQty }
      };
    });
    triggerPhoneToast(`Added "${item.name}" to cart`);
  };

  const handleUpdateCartQty = (itemId, delta) => {
    setPhoneCart((prev) => {
      const item = prev[itemId];
      if (!item) return prev;
      const newQty = item.qty + delta;
      if (newQty <= 0) {
        const copy = { ...prev };
        delete copy[itemId];
        return copy;
      }
      return {
        ...prev,
        [itemId]: { ...item, qty: newQty }
      };
    });
  };

  const handleOpenDetail = (item) => {
    setSelectedDetailItem(item);
    setDetailQuantity(1);
    setPreviousTab(phoneNavTab === 'detail' ? 'home' : phoneNavTab);
    setPhoneNavTab('detail');
  };

  const handleToggleLike = (itemId, e = null) => {
    if (e) e.stopPropagation();
    setLikedItems((prev) => ({
      ...prev,
      [itemId]: !prev[itemId]
    }));
  };

  // Cart totals calculation
  const totalCartCount = Object.values(phoneCart).reduce((sum, item) => sum + (item.qty || 1), 0);
  const cartSubtotal = Object.values(phoneCart).reduce((sum, item) => sum + ((item.numericPrice || 10) * (item.qty || 1)), 0);
  const deliveryFee = totalCartCount > 0 ? 2.50 : 0.00;
  const promoDiscount = totalCartCount > 0 ? 3.00 : 0.00;
  const cartTax = totalCartCount > 0 ? (cartSubtotal * 0.08) : 0.00;
  const cartTotal = Math.max(0, cartSubtotal + deliveryFee - promoDiscount + cartTax);

  const faqs = [
    {
      q: 'How does the 100 Free Tokens system work?',
      a: 'Every user starts with 100 Free Tokens. Synthesizing a brand new 6-screen application costs 10 tokens, prompt refinements cost 5 tokens, and full APK packaging costs 15 tokens. You can refill your 100 tokens at any time directly from the Token Vault!'
    },
    {
      q: 'How do subscriptions and Razorpay payments work?',
      a: 'Veyqora integrates Razorpay Checkout supporting UPI (GPay, PhonePe, Paytm, BHIM), RuPay/Visa/MasterCard, and NetBanking. You can start free with 100 daily starter tokens (auto-refilling for 5 days), buy instant top-up packs from ₹49 (300 tokens), or upgrade to Pro Builder (₹799/mo for 10,000 tokens).'
    },
    {
      q: 'Does Veyqora produce real, working Android .APK files?',
      a: 'Yes! We run an optimized headless Gradle and Flutter compilation engine that outputs genuine Android .APK files. You can download the APK directly or scan a QR code with your mobile camera to install it instantly over Wi-Fi.'
    },
    {
      q: 'Is the generated code 100% native Flutter Dart?',
      a: 'Yes. You receive a clean, modular Flutter project with MaterialApp, Material 3 theming, reactive StatefulWidgets, multi-page routing, pubspec.yaml, and AndroidManifest.xml. You can open and run it directly in Android Studio or VS Code.'
    },
    {
      q: 'How does 1-click GitHub push work?',
      a: 'Enter your GitHub Personal Access Token and repository name in our GitHub modal. Our backend uses the official GitHub REST API to create a remote repository (Public or Private) and commits all generated files automatically.'
    }
  ];

  return (
    <div className="w-full min-h-screen bg-[#F8FAFC] text-slate-900 font-sans selection:bg-indigo-500 selection:text-white relative overflow-x-hidden">
      {/* Top Floating Scroll Progress Bar */}
      <div className="fixed top-0 left-0 right-0 h-[3px] bg-slate-200/30 z-50 pointer-events-none">
        <div 
          className="h-full bg-gradient-to-r from-indigo-500 via-purple-500 to-cyan-400 transition-all duration-75 ease-out shadow-sm shadow-indigo-500/50"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      {/* Global Interactive Animated Aurora & Constellations Background */}
      <AnimatedBackground variant="landing" className="fixed inset-0 pointer-events-none z-0" />

      {/* Top Floating Navbar with Animated Mobile Toggle */}
      <Navbar 
        tokens={tokens} 
        onOpenTokens={onOpenTokens} 
        user={user} 
        onOpenAuth={onOpenAuth} 
        onLaunchStudio={handleStudioClick} 
      />

      {/* VEYQORA HERO SECTION */}
      <section className="relative pt-12 sm:pt-16 pb-16 px-4 sm:px-6 flex flex-col items-center justify-center z-10">
        <div className="max-w-5xl mx-auto text-center space-y-5">
          {/* Release Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/95 border border-indigo-200/90 text-indigo-700 text-xs font-bold shadow-sm shadow-indigo-100 backdrop-blur-md">
            <Sparkles size={13} className="text-indigo-600 animate-spin" style={{ animationDuration: '4s' }} />
            <span className="tracking-wide">VEYQORA 2.0 • AUTONOMOUS MULTI-PAGE AI SOFTWARE ENGINEER</span>
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
          </div>

          {/* Master Headline */}
          <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-[76px] font-black tracking-tight text-slate-900 leading-[1.05]">
            Build full-stack apps with AI. <br className="hidden sm:inline" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 via-purple-600 to-cyan-500 animated-gradient-text">
              Idea to production in seconds.
            </span>
          </h1>

          {/* Subtitle */}
          <p className="text-sm sm:text-base md:text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed font-normal">
            Describe your application in natural language. Veyqora generates production-ready 6-screen Flutter Dart code, Express REST backend APIs, relational SQLite databases, and signed .APK packages in 60 seconds.
          </p>

          {/* THE SIGNATURE VEYQORA PROMPT BOX */}
          <form onSubmit={handlePromptSubmit} className="max-w-3xl mx-auto pt-3 w-full">
            <div className="p-4 rounded-3xl bg-white border-2 border-slate-200/90 shadow-2xl shadow-indigo-500/5 focus-within:border-indigo-500 focus-within:ring-4 focus-within:ring-indigo-500/10 transition-all text-left space-y-3">
              
              {/* Attached file preview if present */}
              {attachedFile && (
                <div className="flex items-center justify-between px-3 py-1.5 rounded-xl bg-indigo-50/90 border border-indigo-200 text-xs text-indigo-900 font-medium animate-fade-in">
                  <div className="flex items-center gap-2">
                    <Paperclip size={13} className="text-indigo-600" />
                    <span className="font-semibold">{attachedFile.name}</span>
                    <span className="text-[10px] text-indigo-500">({attachedFile.size})</span>
                  </div>
                  <button type="button" onClick={() => setAttachedFile(null)} className="hover:text-indigo-700 cursor-pointer">
                    <X size={13} />
                  </button>
                </div>
              )}

              {/* Textarea */}
              <textarea
                value={heroPrompt}
                onChange={(e) => setHeroPrompt(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault();
                    handlePromptSubmit(e);
                  }
                }}
                placeholder={isVoiceListening ? "🎙️ Listening to your voice prompt..." : "Ask Veyqora to build an Uber clone with live map & driver tracking, an artisan sneaker marketplace, or a crypto portfolio..."}
                rows={3}
                className="w-full bg-transparent border-none outline-none text-sm sm:text-base text-slate-800 placeholder:text-slate-400 font-medium resize-none"
              />

              {/* Bottom Tool Row */}
              <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-2.5 border-t border-slate-100">
                {/* Left Utility Badges & Tools */}
                <div className="flex items-center gap-2 flex-wrap w-full sm:w-auto">
                  {/* Attach Button */}
                  <button
                    type="button"
                    onClick={handleAttachMockup}
                    className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs font-semibold transition-all cursor-pointer ${
                      attachedFile ? 'bg-indigo-50 border-indigo-200 text-indigo-700' : 'bg-slate-50 hover:bg-slate-100 border-slate-200 text-slate-600'
                    }`}
                    title="Attach Wireframe, Screenshot, or Figma mockup"
                  >
                    <Paperclip size={13} />
                    <span className="hidden xs:inline">Attach Mockup</span>
                  </button>

                  {/* Postgres / Database Badge */}
                  <div className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-slate-50 border border-slate-200 text-[11px] font-semibold text-slate-700 select-none">
                    <Database size={12} className="text-emerald-500" />
                    <span className="hidden sm:inline">SQLite / Postgres DB</span>
                  </div>

                  {/* Enhance Prompt Button */}
                  <button
                    type="button"
                    onClick={handleEnhancePrompt}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-purple-50 hover:bg-purple-100 border border-purple-200/80 text-xs font-bold text-purple-700 transition-colors cursor-pointer"
                    title="Enhance prompt with full-stack specifications"
                  >
                    <Wand2 size={13} />
                    <span>Polish Prompt</span>
                  </button>

                  {/* Voice Dictation */}
                  <button
                    type="button"
                    onClick={handleToggleVoiceVibe}
                    className={`p-2 rounded-xl border transition-all cursor-pointer ${
                      isVoiceListening ? 'bg-rose-500 border-rose-600 text-white animate-pulse' : 'bg-slate-50 hover:bg-slate-100 border-slate-200 text-slate-600'
                    }`}
                    title="Voice input"
                  >
                    <Mic size={14} />
                  </button>
                </div>

                {/* Right Action Button */}
                <div className="flex items-center gap-2 w-full sm:w-auto justify-end">
                  <div className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-amber-50 text-amber-900 border border-amber-200 text-[11px] font-mono font-bold">
                    <Zap size={11} className="text-amber-500 fill-amber-500" />
                    <span>10 Tokens</span>
                  </div>
                  <button
                    type="submit"
                    className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-indigo-600 via-indigo-700 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white text-xs sm:text-sm font-bold shadow-md shadow-indigo-500/20 flex items-center gap-2 transition-all active:scale-95 cursor-pointer"
                  >
                    <Sparkles size={14} />
                    <span>Generate App</span>
                    <ArrowRight size={14} />
                  </button>
                </div>
              </div>
            </div>

            {/* Quick Inspiration Prompt Pills */}
            <div className="pt-3.5 flex items-center justify-center gap-2 flex-wrap">
              {[
                { label: '⚡ AI SaaS Billing Portal', prompt: 'Build an AI SaaS billing portal with subscription plans, usage tier meters, and Stripe invoices' },
                { label: '🛒 Luxury Watch E-Commerce', prompt: 'Create a luxury Swiss watch boutique with 3D product showcase, cart checkout, and certificate verification' },
                { label: '📈 Crypto Trading Terminal', prompt: 'Design an institutional crypto trading terminal with live candlestick depth, order book, and AI breakout signals' },
                { label: '🏥 MedScan Telehealth Patient Hub', prompt: 'Build a hospital-grade telehealth patient hub with appointment booking, vital telemetry, and lab results' },
                { label: '🎵 StudioPulse Beat Sequencer', prompt: 'Build a mobile music DAW with 16-step illuminated beat sequencer matrix and tempo slider' },
                { label: '✈️ AeroLux Private Jet Charter', prompt: 'Create an on-demand private jet charter app with live flight radar, route selector, and VIP concierge' }
              ].map((chip, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => {
                    setHeroPrompt(chip.prompt);
                    triggerPhoneToast(`Loaded: ${chip.label}`);
                  }}
                  className={`px-3 py-1 rounded-full bg-white border border-slate-200 hover:border-indigo-300 hover:bg-indigo-50/50 text-slate-600 hover:text-slate-900 text-[11px] font-semibold transition-all shadow-2xs cursor-pointer ${
                    idx >= 3 ? 'hidden sm:inline-flex' : 'inline-flex'
                  }`}
                >
                  {chip.label}
                </button>
              ))}
            </div>
          </form>

          {/* Social Proof Stats Bar */}
          <div className="reveal-on-scroll pt-5 grid grid-cols-2 md:grid-cols-4 gap-3 max-w-4xl mx-auto">
            <div className="p-3 rounded-2xl bg-white/90 border border-slate-200/90 shadow-2xs backdrop-blur-xs text-center space-y-0.5">
              <div className="text-xl font-black text-indigo-600">100 Free Tokens</div>
              <div className="text-[10px] text-slate-500 font-semibold uppercase">Starter Credits Included</div>
            </div>
            <div className="p-3 rounded-2xl bg-white/90 border border-slate-200/90 shadow-2xs backdrop-blur-xs text-center space-y-0.5">
              <div className="text-xl font-black text-purple-600">6-Screen Architecture</div>
              <div className="text-[10px] text-slate-500 font-semibold uppercase">Multi-Page Navigation</div>
            </div>
            <div className="p-3 rounded-2xl bg-white/90 border border-slate-200/90 shadow-2xs backdrop-blur-xs text-center space-y-0.5">
              <div className="text-xl font-black text-emerald-600">Full-Stack Code</div>
              <div className="text-[10px] text-slate-500 font-semibold uppercase">Flutter 3.24 & Express</div>
            </div>
            <div className="p-3 rounded-2xl bg-white/90 border border-slate-200/90 shadow-2xs backdrop-blur-xs text-center space-y-0.5">
              <div className="text-xl font-black text-teal-600">&lt; 30 Seconds</div>
              <div className="text-[10px] text-slate-500 font-semibold uppercase">Prompt to Working App</div>
            </div>
          </div>
        </div>

        {/* VEYQORA LIVE INTERACTIVE STUDIO WINDOW (Clean, Spacious, No-Overflow Layout) */}
        <div id="demo" className="reveal-on-scroll mt-12 w-full max-w-6xl mx-auto relative z-20">
          {/* Glassmorphic Browser/Studio Window Frame */}
          <div className="rounded-3xl p-4 sm:p-6 bg-gradient-to-b from-white/95 via-slate-50/90 to-white/95 border border-slate-200/90 shadow-2xl backdrop-blur-xl relative overflow-hidden">
            
            {/* Top Stage Header Controls - Clean, Minimalist, No Overflow */}
            <div className="flex flex-col md:flex-row items-center justify-between pb-3.5 border-b border-slate-200/80 gap-3">
              {/* macOS Window Controls + Project Pill */}
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-1.5">
                  <span className="w-3 h-3 rounded-full bg-rose-400" />
                  <span className="w-3 h-3 rounded-full bg-amber-400" />
                  <span className="w-3 h-3 rounded-full bg-emerald-400" />
                </div>
                <div className="flex items-center gap-2 px-3 py-1 rounded-xl bg-slate-100 border border-slate-200 text-xs font-bold text-slate-800">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                  <span>Veyqora Studio 2.0 • Autonomous 6-Screen Multi-Page Sandbox</span>
                </div>
              </div>

              {/* View Modes & Launch Studio - Perfectly Aligned, No Wrapping */}
              <div className="flex items-center gap-2.5 flex-wrap justify-end">
                <div className="flex items-center p-1 rounded-xl bg-slate-100 border border-slate-200/80 text-xs font-bold text-slate-600">
                  <button
                    type="button"
                    onClick={() => setActiveHeroTab('split')}
                    className={`px-3 py-1 rounded-lg flex items-center gap-1.5 cursor-pointer transition-all ${
                      activeHeroTab === 'split' ? 'bg-white text-indigo-600 shadow-xs' : 'hover:text-slate-900'
                    }`}
                  >
                    <Layers size={13} />
                    <span>Split Studio</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveHeroTab('phone')}
                    className={`px-3 py-1 rounded-lg flex items-center gap-1.5 cursor-pointer transition-all ${
                      activeHeroTab === 'phone' ? 'bg-white text-indigo-600 shadow-xs' : 'hover:text-slate-900'
                    }`}
                  >
                    <Smartphone size={13} />
                    <span>Device Only</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveHeroTab('flutter')}
                    className={`px-3 py-1 rounded-lg flex items-center gap-1.5 cursor-pointer transition-all ${
                      activeHeroTab === 'flutter' ? 'bg-white text-indigo-600 shadow-xs' : 'hover:text-slate-900'
                    }`}
                  >
                    <Code2 size={13} />
                    <span>Flutter Dart</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveHeroTab('backend')}
                    className={`px-3 py-1 rounded-lg flex items-center gap-1.5 cursor-pointer transition-all ${
                      activeHeroTab === 'backend' ? 'bg-white text-emerald-600 shadow-xs' : 'hover:text-slate-900'
                    }`}
                  >
                    <Server size={13} />
                    <span>REST API</span>
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => handleStudioClick(currentHeroApp)}
                  className="px-3.5 py-1.5 rounded-xl bg-gradient-to-r from-indigo-600 to-indigo-700 hover:from-indigo-500 hover:to-indigo-600 text-white text-xs font-bold shadow-xs flex items-center gap-1.5 cursor-pointer transition-transform active:scale-95 shrink-0"
                >
                  <span>Open in Studio</span>
                  <ArrowRight size={13} />
                </button>
              </div>
            </div>

            {/* Dedicated Multi-Page Template Switcher Bar (Spacious, Elegant, No Overflow!) */}
            <div className="flex items-center justify-between gap-3 pt-3 pb-1 border-b border-slate-100 flex-wrap">
              <div className="flex items-center gap-2 text-xs font-bold text-slate-600">
                <Box size={14} className="text-indigo-600" />
                <span>Production 6-Screen Templates:</span>
              </div>
              <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar py-0.5">
                {[
                  { key: 'food', label: 'CraveDash Delivery', icon: '🍔' },
                  { key: 'crypto', label: 'HyperTrade Apex', icon: '📈' },
                  { key: 'fitness', label: 'PulseFit Workout', icon: '⚡' },
                  { key: 'cafe', label: 'RoastBrew Artisan', icon: '☕' },
                  { key: 'music', label: 'StudioPulse DAW', icon: '🎵' },
                  { key: 'travel', label: 'NomadLux Stays', icon: '✈️' }
                ].map((item) => (
                  <button
                    key={item.key}
                    type="button"
                    onClick={() => {
                      setActiveDemoApp(item.key);
                      triggerPhoneToast(`Loaded: ${item.label}`);
                    }}
                    className={`px-3 py-1 rounded-xl flex items-center gap-1.5 cursor-pointer transition-all shrink-0 text-xs ${
                      activeDemoApp === item.key 
                        ? 'bg-slate-900 text-white shadow-xs font-bold' 
                        : 'bg-slate-100 hover:bg-slate-200 text-slate-600 font-semibold'
                    }`}
                  >
                    <span>{item.icon}</span>
                    <span>{item.label}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Stage Body */}
            <div className="pt-6 pb-2 flex items-center justify-center relative min-h-[500px]">
              
              {/* TAB 1: SPLIT STUDIO VIEW OR PHONE VIEW */}
              {(activeHeroTab === 'split' || activeHeroTab === 'phone') && (
                <div className="flex flex-col lg:flex-row items-center justify-center gap-8 w-full">
                  
                  {/* Left Column: On desktop split view, show AI Copilot; on mobile, hide it so the Smartphone sandbox is the immediate hero! */}
                  {activeHeroTab === 'split' ? (
                    <div className="hidden lg:flex lg:w-[380px] xl:w-[420px] h-[675px] rounded-3xl bg-white border border-slate-200/90 shadow-xl flex-col justify-between overflow-hidden shrink-0 text-left">
                      {/* Copilot Header */}
                      <div className="p-3.5 border-b border-slate-100 bg-slate-50/80 flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <div className="w-7 h-7 rounded-xl bg-gradient-to-tr from-indigo-600 to-purple-600 flex items-center justify-center text-white shadow-xs">
                            <Bot size={14} className="text-white" />
                          </div>
                          <div>
                            <div className="text-xs font-extrabold text-slate-900 flex items-center gap-1.5">
                              <span>Veyqora AI Copilot</span>
                              <span className="w-2 h-2 rounded-full bg-emerald-500 inline-block animate-pulse" />
                            </div>
                            <div className="text-[10px] text-slate-500 font-medium">Gemini 2.5 Pro & Claude 3.7</div>
                          </div>
                        </div>
                        <div className="px-2 py-0.5 rounded-lg bg-indigo-50 border border-indigo-200 text-[10px] font-mono font-bold text-indigo-700">
                          10 Tokens/task
                        </div>
                      </div>

                      {/* Copilot Chat Stream */}
                      <div ref={copilotChatContainerRef} className="flex-1 p-4 overflow-y-auto overscroll-contain space-y-3 text-xs phone-scroll">
                        {copilotMessages.map((msg) => (
                          <div key={msg.id} className={`flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'} space-y-1`}>
                            <div className="text-[10px] text-slate-400 px-1">{msg.time}</div>
                            {msg.sender === 'user' ? (
                              <div className="px-3.5 py-2 rounded-2xl rounded-tr-xs bg-slate-900 text-white font-medium max-w-[85%] shadow-xs leading-relaxed">
                                {msg.text}
                              </div>
                            ) : (
                              <div className="px-3.5 py-3 rounded-2xl rounded-tl-xs bg-slate-50 border border-slate-200/80 text-slate-800 font-medium max-w-[95%] shadow-2xs space-y-2 leading-relaxed">
                                <p>{msg.text}</p>
                                {msg.steps && msg.steps.length > 0 && (
                                  <div className="pt-2 border-t border-slate-200/60 space-y-1.5">
                                    {msg.steps.map((st, i) => (
                                      <div key={i} className="flex items-center gap-2 text-[11px] text-slate-600">
                                        <CheckCircle2 size={12} className="text-emerald-500 shrink-0" />
                                        <span>{st}</span>
                                      </div>
                                    ))}
                                  </div>
                                )}
                              </div>
                            )}
                          </div>
                        ))}

                        {isCopilotThinking && (
                          <div className="flex items-center gap-2 p-3 rounded-2xl bg-indigo-50/60 border border-indigo-100 text-indigo-700 text-xs font-semibold animate-pulse">
                            <Sparkles size={14} className="text-indigo-600 animate-spin" />
                            <span>Veyqora AI is re-synthesizing components...</span>
                          </div>
                        )}
                      </div>

                      {/* Quick Suggestion Chips */}
                      <div className="px-3 py-2 border-t border-slate-100 bg-slate-50/50 flex items-center gap-1.5 overflow-x-auto no-scrollbar">
                        {[
                          { text: '🏷️ 20% Off Coupon' },
                          { text: '🍔 Add Wagyu Burger' },
                          { text: '📈 Switch to Crypto' },
                          { text: '🎵 Switch to DAW' },
                          { text: '🌙 OLED Dark Mode' }
                        ].map((item, i) => (
                          <button
                            key={i}
                            type="button"
                            onClick={() => {
                              handleCopilotSubmit({ preventDefault: () => {} }, item.text);
                            }}
                            className="px-2.5 py-1 rounded-full bg-white border border-slate-200 hover:border-indigo-300 text-[10px] font-semibold text-slate-600 hover:text-slate-900 shrink-0 transition-colors cursor-pointer"
                          >
                            {item.text}
                          </button>
                        ))}
                      </div>

                      {/* Copilot Input Box */}
                      <form onSubmit={handleCopilotSubmit} className="p-3 border-t border-slate-200/80 bg-white flex items-center gap-2">
                        <input
                          type="text"
                          value={copilotInput}
                          onChange={(e) => setCopilotInput(e.target.value)}
                          placeholder="Ask AI to modify design or tweak state..."
                          className="flex-1 bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-800 placeholder:text-slate-400 outline-none focus:border-indigo-400 focus:bg-white transition-colors"
                        />
                        <button
                          type="submit"
                          disabled={!copilotInput.trim() || isCopilotThinking}
                          className="p-2 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-xs hover:from-indigo-500 hover:to-purple-500 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer transition-all active:scale-95 shrink-0"
                        >
                          <Send size={13} />
                        </button>
                      </form>
                    </div>
                  ) : (
                    <div className="max-w-xs text-left space-y-3.5 order-2 md:order-1">
                      <div className="p-4 rounded-2xl bg-white border border-slate-200/90 shadow-xs space-y-2.5 text-xs">
                        <div className="flex items-center justify-between border-b border-slate-100 pb-2">
                          <span className="text-[11px] font-bold text-slate-900">Engine Architecture</span>
                          <span className="text-[9px] font-mono font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">Production Ready</span>
                        </div>
                        <div className="flex items-center justify-between font-semibold text-slate-700">
                          <span>Architecture:</span>
                          <span className="font-mono text-indigo-600 font-bold">Material 3 / Bloc</span>
                        </div>
                        <div className="flex items-center justify-between font-semibold text-slate-700">
                          <span>Photorealistic Assets:</span>
                          <span className="font-mono text-emerald-600 font-bold">4K Unsplash Bound</span>
                        </div>
                        <div className="flex items-center justify-between font-semibold text-slate-700">
                          <span>Backend State:</span>
                          <span className="font-mono text-teal-600 font-bold">Express + SQLite</span>
                        </div>
                        <div className="flex items-center justify-between font-semibold text-slate-700">
                          <span>APK Compile:</span>
                          <span className="font-mono text-purple-600 font-bold">Gradle 8.4 Ready</span>
                        </div>
                      </div>

                      <button
                        onClick={() => handleStudioClick(currentHeroApp)}
                        className="w-full py-2.5 rounded-xl bg-gradient-to-r from-indigo-600 to-indigo-700 hover:from-indigo-500 hover:to-indigo-600 text-white text-xs font-bold flex items-center justify-center gap-2 shadow-sm shadow-indigo-200 cursor-pointer transition-transform active:scale-98"
                      >
                        <span>Open & Edit in Studio</span>
                        <ArrowRight size={14} />
                      </button>
                    </div>
                  )}

                  {/* Center Column: Ultra-Modern Titanium Smartphone Simulation Frame */}
                  <div className="relative order-1 md:order-2 shrink-0 group">
                    {/* Dynamic Ambient Radiant Aura that matches active app */}
                    <div 
                      className="absolute -inset-6 rounded-[60px] opacity-35 blur-3xl pointer-events-none -z-10 transition-all duration-1000 ease-spring"
                      style={{ background: `radial-gradient(circle, ${currentHeroApp.accent} 0%, transparent 72%)` }}
                    />

                    {/* Left Hardware Buttons (Action Button + Volume Rockers) */}
                    <div className="absolute -left-[5px] top-24 w-1.5 h-7 rounded-l-md bg-slate-700 border-l border-white/20 shadow-xs" title="Action Button" />
                    <button 
                      type="button"
                      onClick={() => triggerHeroVolume(10)} 
                      className="absolute -left-[6px] top-36 w-2 h-12 rounded-l-md bg-slate-700 hover:bg-indigo-500 active:bg-indigo-600 border-l border-white/30 shadow-md cursor-pointer transition-colors z-40" 
                      title="Volume Up (+10%)"
                    >
                      <span className="sr-only">Volume Up</span>
                    </button>
                    <button 
                      type="button"
                      onClick={() => triggerHeroVolume(-10)} 
                      className="absolute -left-[6px] top-52 w-2 h-12 rounded-l-md bg-slate-700 hover:bg-indigo-500 active:bg-indigo-600 border-l border-white/30 shadow-md cursor-pointer transition-colors z-40" 
                      title="Volume Down (-10%)"
                    >
                      <span className="sr-only">Volume Down</span>
                    </button>

                    {/* Right Hardware Button (Power / Lock Key) */}
                    <button 
                      type="button"
                      onClick={toggleHeroPower} 
                      className={`absolute -right-[6px] top-36 w-2 h-16 rounded-r-md border-r border-white/30 shadow-md cursor-pointer transition-colors z-40 ${
                        heroPhonePoweredOn ? 'bg-slate-700 hover:bg-rose-500 active:bg-rose-600' : 'bg-emerald-500 hover:bg-emerald-600 animate-pulse'
                      }`} 
                      title={heroPhonePoweredOn ? "Turn Display Off (Lock Phone)" : "Turn Display On (Wake Phone)"}
                    >
                      <span className="sr-only">Power</span>
                    </button>

                    {/* Phone Outer Chassis */}
                    <div 
                      onClickCapture={handleManualPhoneInteraction}
                      onWheelCapture={handleManualPhoneInteraction}
                      onTouchStartCapture={handleManualPhoneInteraction}
                      className="w-[340px] sm:w-[355px] h-[675px] rounded-[50px] bg-gradient-to-b from-slate-900 via-slate-950 to-black p-2.5 shadow-[0_30px_90px_-20px_rgba(0,0,0,0.7),0_0_50px_-10px_rgba(99,102,241,0.2)] border-[5px] border-slate-700/80 ring-1 ring-white/15 relative overflow-hidden flex flex-col justify-between transition-transform duration-500 hover:scale-[1.008]"
                    >
                      {/* Top Bezel Speaker Micro-mesh */}
                      <div className="w-12 h-1 rounded-full bg-slate-800/90 mx-auto -mb-0.5 ring-1 ring-white/10 z-30 shrink-0" />

                      {/* Top Phone Status Bar + Dynamic Island */}
                      <div className="h-7 px-4 flex items-center justify-between text-white text-[10px] font-mono z-30 shrink-0 select-none">
                        <span className="font-semibold tracking-tight text-white/90">9:41</span>

                        {/* Interactive Morphing Dynamic Island */}
                        <div 
                          className={`h-5 rounded-full bg-black shadow-inner flex items-center justify-between px-2.5 transition-all duration-300 ease-spring ring-1 ring-white/10 ${
                            activeDemoApp === 'music' && isPlayingMusic
                              ? 'w-32 bg-slate-950'
                              : orderPlaced
                              ? 'w-32 bg-emerald-950/90 border border-emerald-500/30'
                              : 'w-22'
                          }`}
                        >
                          {/* Left icon / status inside Dynamic Island */}
                          {activeDemoApp === 'music' && isPlayingMusic ? (
                            <div className="flex items-center gap-1 text-[8px] text-pink-400 font-bold truncate max-w-[62px]">
                              <span className="w-1.5 h-1.5 rounded-full bg-pink-500 animate-ping shrink-0" />
                              <span className="truncate">Lossless</span>
                            </div>
                          ) : orderPlaced ? (
                            <div className="flex items-center gap-1 text-[8px] text-emerald-400 font-bold truncate max-w-[62px]">
                              <span>🛵</span>
                              <span className="truncate">ETA 22m</span>
                            </div>
                          ) : (
                            <div className="w-1.5 h-1.5 rounded-full bg-black" />
                          )}

                          {/* Center Camera Punch Hole */}
                          <div className="w-3 h-3 rounded-full bg-slate-950 ring-1 ring-white/20 flex items-center justify-center shrink-0">
                            <div className="w-1.5 h-1.5 rounded-full bg-indigo-900" />
                          </div>

                          {/* Right widget / visualizer */}
                          {activeDemoApp === 'music' && isPlayingMusic ? (
                            <div className="flex items-end gap-0.5 h-2.5 shrink-0">
                              <span className="w-0.5 bg-pink-400 rounded-full animate-eq-1" />
                              <span className="w-0.5 bg-pink-400 rounded-full animate-eq-2" />
                              <span className="w-0.5 bg-pink-400 rounded-full animate-eq-3" />
                            </div>
                          ) : orderPlaced ? (
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse shrink-0" />
                          ) : (
                            <div className="w-1.5 h-1.5 rounded-full bg-indigo-500/30" />
                          )}
                        </div>

                        {/* Status Icons */}
                        <div className="flex items-center gap-1.5 text-white/90">
                          <span className="text-[8px] font-bold tracking-tight text-white/70">5G</span>
                          <Wifi size={11} />
                          <BatteryCharging size={12} className="text-emerald-400" />
                        </div>
                      </div>

                      {/* Photorealistic Glass Glare Sheen Overlay across screen */}
                      <div className="phone-glass-sheen pointer-events-none absolute inset-0 rounded-[44px] z-35 opacity-40" />

                      {/* Floating In-Screen Android 15 / iOS Modern Volume Slider Overlay */}
                      {showHeroVolumeHud && (
                        <div className="absolute left-3 top-28 z-50 flex items-center gap-2 animate-scale-up pointer-events-none">
                          <div className="w-8.5 h-28 rounded-2xl bg-slate-900/90 backdrop-blur-md p-1.5 flex flex-col items-center justify-between shadow-2xl border border-white/20">
                            {/* Speaker Icon */}
                            <div className="text-white/80 pt-0.5">
                              {heroVolumeLevel === 0 ? (
                                <VolumeX size={12} className="text-rose-400" />
                              ) : heroVolumeLevel > 50 ? (
                                <Volume2 size={12} className="text-indigo-400" />
                              ) : (
                                <Volume1 size={12} className="text-indigo-300" />
                              )}
                            </div>

                            {/* Volume Level Bar Track */}
                            <div className="w-2 flex-1 my-1.5 bg-slate-700/80 rounded-full overflow-hidden flex flex-col justify-end p-0.5">
                              <div 
                                className="w-full bg-gradient-to-t from-indigo-500 to-purple-400 rounded-full transition-all duration-150"
                                style={{ height: `${heroVolumeLevel}%` }}
                              />
                            </div>

                            {/* Volume Percent */}
                            <span className="text-[8px] font-mono text-white/90 font-bold pb-0.5">
                              {heroVolumeLevel}%
                            </span>
                          </div>
                        </div>
                      )}

                      {/* Display Screen (On vs Off Condition) */}
                      {!heroPhonePoweredOn ? (
                        <div 
                          onClick={toggleHeroPower}
                          className="flex-1 rounded-[34px] bg-black text-white flex flex-col items-center justify-between py-16 px-4 cursor-pointer relative overflow-hidden select-none animate-fade-in z-30"
                          title="Display is OFF • Click Power Button or Tap Screen to Wake"
                        >
                          {/* Subtle OLED Clock & Date */}
                          <div className="space-y-1 text-center pt-8">
                            <div className="text-5xl font-extralight tracking-tight font-mono text-white/85">
                              9:41
                            </div>
                            <div className="text-xs text-white/40 font-medium">
                              Thursday, October 29
                            </div>
                          </div>

                          {/* Biometric / Tap to Wake Cue */}
                          <div className="flex flex-col items-center gap-2 text-center text-white/30">
                            <div className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center animate-pulse">
                              <Power size={20} className="text-white/60" />
                            </div>
                            <span className="text-[10px] font-mono tracking-wider uppercase text-white/40">
                              Display Off • Tap to Wake
                            </span>
                          </div>

                          {/* Bottom hint */}
                          <div className="text-[9px] text-white/25 font-mono">
                            Veyqora Mobile Sandbox
                          </div>
                        </div>
                      ) : (
                        /* In-Phone App Viewport */
                        <div className={`flex-1 rounded-[34px] bg-[#FAFAFC] overflow-hidden flex flex-col text-left relative min-h-0 transition-all duration-400 ease-spring ${isAppTransitioning ? 'opacity-0 scale-[0.97] blur-xs' : 'opacity-100 scale-100 blur-0'}`}>
                      
                      {/* Floating In-App Toast */}
                      {phoneToast && (
                        <div className="absolute top-12 left-3 right-3 z-50 bg-white/95 text-slate-800 text-[10px] font-bold py-1.5 px-3 rounded-full shadow-lg backdrop-blur-md flex items-center justify-center gap-1.5 border border-slate-200/90 animate-fade-in pointer-events-none">
                          <CheckCircle2 size={12} className="text-emerald-400 shrink-0" />
                          <span className="truncate">{phoneToast}</span>
                        </div>
                      )}

                      {/* Top App Header */}
                      <div className="px-3.5 py-2.5 border-b border-slate-200/80 bg-white/95 backdrop-blur-md flex items-center justify-between shrink-0 z-20">
                        {phoneNavTab === 'detail' ? (
                          <>
                            <button 
                              onClick={() => setPhoneNavTab(previousTab || 'home')} 
                              className="flex items-center gap-1 text-[11px] font-bold text-slate-700 hover:text-slate-900 cursor-pointer"
                            >
                              <ArrowLeft size={14} />
                              <span>Back</span>
                            </button>
                            <span className="text-[11px] font-bold text-slate-900 truncate max-w-[150px]">
                              {selectedDetailItem?.name || 'Item Details'}
                            </span>
                            <button 
                              onClick={(e) => selectedDetailItem && handleToggleLike(selectedDetailItem.id, e)} 
                              className="w-7 h-7 rounded-full bg-slate-100 flex items-center justify-center text-slate-600 hover:text-rose-500 cursor-pointer"
                            >
                              <Heart size={13} className={likedItems[selectedDetailItem?.id] ? 'fill-rose-500 text-rose-500' : ''} />
                            </button>
                          </>
                        ) : (
                          <>
                            <div className="flex flex-col">
                              <span className="text-[11px] font-extrabold text-slate-900 leading-tight flex items-center gap-1">
                                {currentHeroApp.name}
                              </span>
                              <span className="text-[8px] font-semibold text-slate-400 truncate max-w-[160px] flex items-center gap-1">
                                {activeDemoApp === 'crypto' ? (
                                  <>
                                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse shrink-0" />
                                    <span>Ethereum Mainnet • 14 Gwei</span>
                                  </>
                                ) : activeDemoApp === 'fitness' ? (
                                  <>
                                    <Flame size={9} className="text-orange-500 shrink-0" />
                                    <span>5-Day Streak • Active Session</span>
                                  </>
                                ) : activeDemoApp === 'cafe' ? (
                                  <>
                                    <span className="w-1.5 h-1.5 rounded-full bg-amber-500 shrink-0" />
                                    <span>Roastery Lab • Pickup in 10m</span>
                                  </>
                                ) : activeDemoApp === 'music' ? (
                                  <>
                                    <Headphones size={9} className="text-pink-500 shrink-0" />
                                    <span>Dolby Atmos • 24-bit Lossless</span>
                                  </>
                                ) : activeDemoApp === 'travel' ? (
                                  <>
                                    <Plane size={9} className="text-sky-500 shrink-0" />
                                    <span>VIP Member • Bali Sanctuary</span>
                                  </>
                                ) : (
                                  <>
                                    <MapPin size={8} className="text-rose-500 shrink-0" />
                                    <span>Marina Bay, Tower 4 • 25 min</span>
                                  </>
                                )}
                              </span>
                            </div>
                            <div className="flex items-center gap-1.5">
                              <button
                                onClick={() => setPhoneNavTab('explore')}
                                className="w-7 h-7 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-slate-700 cursor-pointer transition-colors"
                                title="Search"
                              >
                                <Search size={12} />
                              </button>
                              <button
                                onClick={() => setPhoneNavTab('cart')}
                                className="relative w-7 h-7 rounded-full flex items-center justify-center text-white cursor-pointer shadow-xs transition-transform active:scale-95"
                                style={{ backgroundColor: currentHeroApp.accent }}
                                title="App Action"
                              >
                                {activeDemoApp === 'crypto' ? (
                                  <Coins size={12} />
                                ) : activeDemoApp === 'fitness' ? (
                                  <Activity size={12} />
                                ) : activeDemoApp === 'music' ? (
                                  <Music size={12} />
                                ) : activeDemoApp === 'travel' ? (
                                  <Calendar size={12} />
                                ) : (
                                  <>
                                    <ShoppingCart size={12} />
                                    {totalCartCount > 0 && (
                                      <span className="absolute -top-1 -right-1 min-w-[15px] h-[15px] px-1 rounded-full bg-rose-600 text-[8px] font-black text-white flex items-center justify-center ring-2 ring-white">
                                        {totalCartCount}
                                      </span>
                                    )}
                                  </>
                                )}
                              </button>
                            </div>
                          </>
                        )}
                      </div>

                      {/* In-Phone Scrollable Body Viewport */}
                      <div className="flex-1 min-h-0 overflow-y-auto phone-scroll p-3 space-y-3.5 select-none bg-slate-50/50">

                        {/* SCREEN 1: HOME TAB */}
                        {phoneNavTab === 'home' && (
                          <div className="space-y-3.5 animate-page-slide-in">
                            {/* APP-SPECIFIC MODULES */}

                            {/* 1. CRYPTO SPECIFIC HERO */}
                            {activeDemoApp === 'crypto' && (
                              <div className="space-y-3 animate-fade-in">
                                {/* Portfolio Net Worth Card */}
                                <div className="p-3.5 rounded-2xl bg-gradient-to-br from-indigo-600 via-indigo-700 to-purple-700 text-white shadow-md space-y-2 border border-indigo-400/30">
                                  <div className="flex items-center justify-between text-[10px] text-indigo-100">
                                    <span className="font-semibold">Total Portfolio Net Worth</span>
                                    <button 
                                      onClick={() => setCryptoHideBalance(!cryptoHideBalance)}
                                      className="p-1 rounded-md hover:bg-white/10 text-indigo-200 hover:text-white cursor-pointer transition-colors"
                                    >
                                      {cryptoHideBalance ? <Eye size={12} /> : <EyeOff size={12} />}
                                    </button>
                                  </div>
                                  <div>
                                    <div className="text-xl font-mono font-black tracking-tight">
                                      {cryptoHideBalance ? '••••••••' : '$48,924.50'}
                                    </div>
                                    <div className="text-[9px] font-bold text-emerald-400 flex items-center gap-1 pt-0.5">
                                      <TrendingUp size={10} />
                                      <span>+$3,412.80 (24h ▲ +14.8%)</span>
                                    </div>
                                  </div>

                                  {/* Quick Actions */}
                                  <div className="grid grid-cols-4 gap-1.5 pt-1">
                                    <button 
                                      onClick={() => triggerPhoneToast('Deposit address copied: 0x8f...4e1b')}
                                      className="py-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-center text-[9px] font-bold cursor-pointer transition-all"
                                    >
                                      ↓ Deposit
                                    </button>
                                    <button 
                                      onClick={() => triggerPhoneToast('Send transfer modal opened')}
                                      className="py-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-center text-[9px] font-bold cursor-pointer transition-all"
                                    >
                                      ↑ Send
                                    </button>
                                    <button 
                                      onClick={() => triggerPhoneToast('DEX swap aggregator active')}
                                      className="py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-center text-[9px] font-bold cursor-pointer transition-all"
                                    >
                                      🔄 Swap
                                    </button>
                                    <button 
                                      onClick={() => triggerPhoneToast('Staking 4.2 ETH earning 8.2% APR')}
                                      className="py-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-center text-[9px] font-bold cursor-pointer transition-all"
                                    >
                                      💎 Stake
                                    </button>
                                  </div>
                                </div>

                                {/* Interactive Instant DEX Swap Box */}
                                <div className="p-3 rounded-2xl bg-white border border-slate-200/90 shadow-2xs space-y-2">
                                  <div className="flex items-center justify-between text-[10px] font-bold text-slate-800">
                                    <span>Instant DEX Swap</span>
                                    <span className="text-[8px] font-mono text-emerald-600 font-semibold">0.1% Slippage</span>
                                  </div>
                                  <div className="p-2 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between text-[10px]">
                                    <span className="font-mono font-bold text-slate-800">0.50 ETH</span>
                                    <span className="font-bold text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded-md">Ethereum</span>
                                  </div>
                                  <div className="flex justify-center -my-1 text-slate-400">
                                    <div className="w-5 h-5 rounded-full bg-slate-200 flex items-center justify-center text-[10px]">↓</div>
                                  </div>
                                  <div className="p-2 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between text-[10px]">
                                    <span className="font-mono font-bold text-slate-800">9.87 SOL</span>
                                    <span className="font-bold text-purple-600 bg-purple-50 px-2 py-0.5 rounded-md">Solana</span>
                                  </div>
                                  <button
                                    onClick={() => {
                                      setCryptoSwapped(true);
                                      triggerPhoneToast('Swapped 0.5 ETH → 9.87 SOL! Tx: 0x7fa...82c1');
                                    }}
                                    className={`w-full py-2 rounded-xl text-white text-[10px] font-bold shadow-xs transition-all cursor-pointer ${
                                      cryptoSwapped ? 'bg-emerald-600' : 'bg-indigo-600 hover:bg-indigo-700'
                                    }`}
                                  >
                                    {cryptoSwapped ? '✓ Swap Executed (Tx Confirmed)' : 'Execute Instant Swap'}
                                  </button>
                                </div>
                              </div>
                            )}

                            {/* 2. FITNESS SPECIFIC HERO */}
                            {activeDemoApp === 'fitness' && (
                              <div className="space-y-3 animate-fade-in">
                                {/* Calorie Dial & Activity Progress */}
                                <div className="p-3.5 rounded-2xl bg-gradient-to-br from-emerald-950 via-slate-900 to-slate-900 text-white shadow-md space-y-2.5 border border-emerald-500/20">
                                  <div className="flex items-center justify-between text-[10px] text-slate-300">
                                    <span className="font-semibold">Today's Calorie Burn Goal</span>
                                    <span className="text-emerald-400 font-mono font-bold">
                                      {Math.min(100, Math.round((caloriesBurned / 600) * 100))}%
                                    </span>
                                  </div>
                                  <div className="space-y-1">
                                    <div className="text-xl font-mono font-black text-white">
                                      {caloriesBurned} <span className="text-xs font-normal text-emerald-300">/ 600 kcal</span>
                                    </div>
                                    <div className="w-full h-2 rounded-full bg-slate-800 overflow-hidden">
                                      <div 
                                        className="h-full bg-gradient-to-r from-emerald-400 to-teal-300 transition-all duration-500 rounded-full"
                                        style={{ width: `${Math.min(100, Math.round((caloriesBurned / 600) * 100))}%` }}
                                      />
                                    </div>
                                  </div>
                                  <div className="flex items-center justify-between text-[9px] text-slate-300 pt-1 border-t border-white/10">
                                    <span>🔥 Peak BPM: 142</span>
                                    <span>⏱ Active: 48 mins</span>
                                    <span>💪 Sets: {loggedSetsCount}/4</span>
                                  </div>
                                </div>

                                {/* Active Routine Logger Banner */}
                                <div className="p-3 rounded-2xl bg-white border border-slate-200/90 shadow-2xs space-y-2">
                                  <div className="flex items-center justify-between text-[10px] font-bold text-slate-800">
                                    <span>Today's Chest & Back Session</span>
                                    <span className="text-[8px] bg-emerald-50 text-emerald-700 px-2 py-0.5 rounded-full font-bold">In Progress</span>
                                  </div>
                                  <div className="flex items-center justify-between text-[9px] text-slate-600 bg-slate-50 p-2 rounded-xl">
                                    <div>
                                      <div className="font-bold text-slate-900">Dumbbell Incline Bench Press</div>
                                      <div className="text-slate-400 text-[8px]">Set {loggedSetsCount} of 4 • 12 Reps @ 32 kg</div>
                                    </div>
                                    <button
                                      onClick={() => {
                                        setLoggedSetsCount((s) => s + 1);
                                        setCaloriesBurned((c) => c + 35);
                                        triggerPhoneToast(`Set ${loggedSetsCount + 1} Logged! +35 kcal burned 🔥`);
                                      }}
                                      className="px-2.5 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-[9px] cursor-pointer shadow-xs active:scale-95 transition-transform"
                                    >
                                      + Log Set
                                    </button>
                                  </div>
                                </div>
                              </div>
                            )}

                            {/* 3. MUSIC SPECIFIC HERO */}
                            {activeDemoApp === 'music' && (
                              <div className="space-y-3 animate-fade-in">
                                {/* Now Playing Player Card */}
                                <div className="p-3.5 rounded-2xl bg-gradient-to-br from-pink-950 via-slate-900 to-purple-950 text-white shadow-md space-y-3 border border-pink-500/20">
                                  <div className="flex items-center justify-between text-[10px] text-pink-300">
                                    <span className="font-semibold flex items-center gap-1.5">
                                      <Headphones size={12} />
                                      <span>Spatial Audio Streaming</span>
                                    </span>
                                    {/* Equalizer Sound Waves */}
                                    <div className="flex items-end gap-0.5 h-3">
                                      <span className={`w-0.5 bg-pink-400 rounded-full transition-all ${isPlayingMusic ? 'h-3 animate-pulse' : 'h-1'}`} />
                                      <span className={`w-0.5 bg-pink-400 rounded-full transition-all ${isPlayingMusic ? 'h-2 animate-bounce' : 'h-1.5'}`} />
                                      <span className={`w-0.5 bg-pink-400 rounded-full transition-all ${isPlayingMusic ? 'h-3.5 animate-pulse' : 'h-2'}`} />
                                      <span className={`w-0.5 bg-pink-400 rounded-full transition-all ${isPlayingMusic ? 'h-1.5 animate-bounce' : 'h-1'}`} />
                                    </div>
                                  </div>

                                  <div className="flex items-center gap-3">
                                    <img 
                                      src={currentHeroApp.items[activeTrackIndex]?.img || currentHeroApp.heroImage} 
                                      alt="Cover" 
                                      className="w-14 h-14 rounded-xl object-cover shrink-0 shadow-md ring-1 ring-white/20" 
                                    />
                                    <div className="flex-1 min-w-0">
                                      <div className="text-xs font-black truncate">{currentHeroApp.items[activeTrackIndex]?.name || 'Midnight City'}</div>
                                      <div className="text-[9px] text-pink-200/80 truncate">{currentHeroApp.items[activeTrackIndex]?.meta || 'Lossless'}</div>
                                      <span className="inline-block mt-1 px-1.5 py-0.5 rounded text-[7px] font-bold bg-pink-500/30 text-pink-300 border border-pink-500/40">
                                        FLAC 24-bit 96kHz
                                      </span>
                                    </div>
                                  </div>

                                  {/* Scrubber */}
                                  <div className="space-y-1">
                                    <div className="w-full h-1 rounded-full bg-white/20 overflow-hidden">
                                      <div className="h-full w-2/5 bg-pink-400 rounded-full" />
                                    </div>
                                    <div className="flex items-center justify-between text-[8px] text-slate-400 font-mono">
                                      <span>1:42</span>
                                      <span>3:28</span>
                                    </div>
                                  </div>

                                  {/* Audio Controls */}
                                  <div className="flex items-center justify-center gap-4 pt-0.5">
                                    <button 
                                      onClick={() => {
                                        setActiveTrackIndex((i) => (i - 1 + currentHeroApp.items.length) % currentHeroApp.items.length);
                                        triggerPhoneToast('Switched to previous track');
                                      }}
                                      className="w-7 h-7 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white cursor-pointer"
                                    >
                                      <SkipBack size={12} />
                                    </button>
                                    <button 
                                      onClick={() => {
                                        setIsPlayingMusic(!isPlayingMusic);
                                        triggerPhoneToast(isPlayingMusic ? 'Playback Paused' : 'Playing in Spatial Audio');
                                      }}
                                      className="w-10 h-10 rounded-full bg-pink-500 hover:bg-pink-400 flex items-center justify-center text-white cursor-pointer shadow-md transition-transform active:scale-95"
                                    >
                                      {isPlayingMusic ? <Pause size={16} /> : <Play size={16} className="ml-0.5" />}
                                    </button>
                                    <button 
                                      onClick={() => {
                                        setActiveTrackIndex((i) => (i + 1) % currentHeroApp.items.length);
                                        triggerPhoneToast('Switched to next track');
                                      }}
                                      className="w-7 h-7 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white cursor-pointer"
                                    >
                                      <SkipForward size={12} />
                                    </button>
                                  </div>
                                </div>
                              </div>
                            )}

                            {/* 4. CAFE SPECIFIC HERO */}
                            {activeDemoApp === 'cafe' && (
                              <div className="space-y-3 animate-fade-in">
                                {/* Loyalty Stamp Card */}
                                <div className="p-3.5 rounded-2xl bg-gradient-to-br from-amber-950 via-slate-900 to-slate-900 text-white shadow-md space-y-2 border border-amber-500/20">
                                  <div className="flex items-center justify-between text-[10px] text-amber-300">
                                    <span className="font-semibold">Roast & Brew Rewards</span>
                                    <span className="font-mono font-bold text-amber-400">{cafeStampsCount} / 10 Stamps</span>
                                  </div>
                                  <div className="text-[11px] font-bold">
                                    {cafeStampsCount >= 10 ? '🎉 Free Drink Reward Unlocked!' : `${10 - cafeStampsCount} more stamps to free cold brew!`}
                                  </div>

                                  {/* 10 Stamps Display */}
                                  <div className="grid grid-cols-5 gap-1.5 py-1">
                                    {[...Array(10)].map((_, idx) => (
                                      <div 
                                        key={idx} 
                                        className={`h-7 rounded-lg flex items-center justify-center text-xs font-bold border ${
                                          idx < cafeStampsCount 
                                            ? 'bg-amber-500 border-amber-400 text-white shadow-xs' 
                                            : 'bg-white/5 border-white/10 text-white/20'
                                        }`}
                                      >
                                        ☕
                                      </div>
                                    ))}
                                  </div>

                                  <button
                                    onClick={() => {
                                      const nextCount = cafeStampsCount >= 10 ? 1 : cafeStampsCount + 1;
                                      setCafeStampsCount(nextCount);
                                      triggerPhoneToast(`Loyalty Card Stamped! (${nextCount}/10)`);
                                    }}
                                    className="w-full py-1.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-extrabold text-[9px] cursor-pointer shadow-xs transition-colors"
                                  >
                                    + Tap to Stamp Loyalty Card
                                  </button>
                                </div>
                              </div>
                            )}

                            {/* 5. TRAVEL SPECIFIC HERO */}
                            {activeDemoApp === 'travel' && (
                              <div className="space-y-3 animate-fade-in">
                                <div className="p-3.5 rounded-2xl bg-gradient-to-br from-sky-950 via-slate-900 to-slate-900 text-white shadow-md space-y-2 border border-sky-500/20">
                                  <div className="flex items-center justify-between text-[10px] text-sky-300">
                                    <span className="font-semibold">Featured Sanctuary</span>
                                    <span className="bg-sky-500/30 text-sky-300 px-1.5 py-0.5 rounded text-[8px] font-bold">Verified Luxury</span>
                                  </div>
                                  <div className="text-xs font-black">Villa Uluwatu Cliffside • Bali</div>
                                  <div className="text-[9px] text-slate-300">Private heated infinity pool over the surf with personal chef.</div>
                                  <div className="pt-1 flex items-center justify-between">
                                    <span className="font-mono font-bold text-sky-300 text-xs">$340 / night</span>
                                    <button
                                      onClick={() => {
                                        setTravelReservationMade(true);
                                        triggerPhoneToast('Reservation Confirmed! Check-in: Nov 14');
                                      }}
                                      className={`px-3 py-1.5 rounded-xl text-white font-bold text-[9px] shadow-xs cursor-pointer transition-all ${
                                        travelReservationMade ? 'bg-emerald-600' : 'bg-sky-600 hover:bg-sky-500'
                                      }`}
                                    >
                                      {travelReservationMade ? '✓ Villa Reserved' : 'Reserve Villa →'}
                                    </button>
                                  </div>
                                </div>
                              </div>
                            )}

                            {/* COMMON CATALOG & SECTION CARDS */}
                            {/* Search Bar / Jump to Explore */}
                            <div 
                              onClick={() => setPhoneNavTab('explore')}
                              className="flex items-center gap-2 px-3 py-2 rounded-xl bg-white border border-slate-200/90 shadow-2xs text-slate-400 text-[10px] cursor-pointer hover:border-slate-300 transition-all"
                            >
                              <Search size={12} className="text-slate-400 shrink-0" />
                              <span className="truncate">Search {currentHeroApp.category.toLowerCase()}, options & items...</span>
                            </div>

                            {/* Horizontal Categories Filter */}
                            <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar py-0.5">
                              {currentHeroApp.categories.map((cat) => (
                                <button
                                  key={cat}
                                  onClick={() => {
                                    setSelectedCategory(cat);
                                    setPhoneNavTab('explore');
                                  }}
                                  className={`px-2.5 py-1 rounded-full text-[9px] font-bold whitespace-nowrap transition-all cursor-pointer ${
                                    selectedCategory === cat
                                      ? 'text-white shadow-2xs'
                                      : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'
                                  }`}
                                  style={selectedCategory === cat ? { backgroundColor: currentHeroApp.accent } : {}}
                                >
                                  {cat}
                                </button>
                              ))}
                            </div>

                            {/* Hero Promotional Banner (Clickable!) */}
                            <div 
                              onClick={() => handleOpenDetail(currentHeroApp.items[0])}
                              className="p-3.5 rounded-2xl text-white shadow-xs space-y-1 relative overflow-hidden cursor-pointer group transition-transform active:scale-[0.99]"
                              style={{ background: `linear-gradient(135deg, ${currentHeroApp.accent}, #0F172A)` }}
                            >
                              <img 
                                src={currentHeroApp.heroImage} 
                                alt={currentHeroApp.heroTitle}
                                className="absolute inset-0 w-full h-full object-cover opacity-35 mix-blend-overlay group-hover:scale-105 transition-transform duration-500 pointer-events-none" 
                              />
                              <div className="relative z-10 space-y-1">
                                <div className="flex items-center justify-between">
                                  <span className="px-1.5 py-0.5 rounded text-[8px] font-extrabold bg-white/20 uppercase tracking-wider backdrop-blur-xs">
                                    {currentHeroApp.badge}
                                  </span>
                                  <span className="text-[9px] font-bold text-amber-300 flex items-center gap-0.5">
                                    <Star size={10} className="fill-amber-300" /> 4.9 (1.8k)
                                  </span>
                                </div>
                                <h4 className="text-xs font-black leading-tight pt-0.5">{currentHeroApp.heroTitle}</h4>
                                <p className="text-[9px] opacity-85 leading-snug line-clamp-2">{currentHeroApp.heroSubtitle}</p>
                                <div className="pt-1 flex items-center justify-between text-[9px]">
                                  <span className="font-extrabold text-amber-300 font-mono text-[11px]">{currentHeroApp.price}</span>
                                  <span className="px-2 py-0.5 rounded-md bg-white text-slate-900 font-bold text-[8px] shadow-xs">
                                    Explore →
                                  </span>
                                </div>
                              </div>
                            </div>

                            {/* Section: "Featured Catalog" (4 items grid) */}
                            <div className="space-y-2">
                              <div className="flex items-center justify-between text-[11px] font-extrabold text-slate-800">
                                <span>Featured Catalog</span>
                                <button 
                                  onClick={() => setPhoneNavTab('explore')}
                                  className="text-[9px] font-bold text-indigo-600 hover:underline cursor-pointer"
                                >
                                  See All ({currentHeroApp.items.length})
                                </button>
                              </div>

                              <div className="grid grid-cols-2 gap-2.5">
                                {currentHeroApp.items.slice(0, 4).map((item) => (
                                  <div 
                                    key={item.id} 
                                    onClick={() => handleOpenDetail(item)}
                                    className="p-2 rounded-2xl bg-white border border-slate-200/90 flex flex-col justify-between space-y-1.5 shadow-2xs hover:shadow-xs hover:border-slate-300 transition-all cursor-pointer group"
                                  >
                                    <div className="relative w-full h-20 rounded-xl overflow-hidden bg-slate-100">
                                      <img 
                                        src={item.img} 
                                        alt={item.name} 
                                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" 
                                      />
                                      <button 
                                        onClick={(e) => handleToggleLike(item.id, e)}
                                        className="absolute top-1 right-1 w-5 h-5 rounded-full bg-white/80 backdrop-blur-xs flex items-center justify-center text-slate-500 hover:text-rose-500 cursor-pointer shadow-2xs"
                                      >
                                        <Heart size={10} className={likedItems[item.id] ? 'fill-rose-500 text-rose-500' : ''} />
                                      </button>
                                      <span className="absolute bottom-1 left-1 px-1.5 py-0.5 rounded-md bg-black/60 backdrop-blur-xs text-[7px] font-bold text-white uppercase">
                                        {item.tag}
                                      </span>
                                    </div>

                                    <div>
                                      <div className="text-[10px] font-bold text-slate-900 truncate leading-tight group-hover:text-indigo-600 transition-colors">
                                        {item.name}
                                      </div>
                                      <div className="flex items-center gap-1 text-[8px] text-slate-400 font-semibold pt-0.5">
                                        <Star size={9} className="text-amber-400 fill-amber-400" />
                                        <span>{item.rating}</span>
                                        <span>•</span>
                                        <span className="truncate">{item.meta.split('•')[0]}</span>
                                      </div>
                                    </div>

                                    <div className="flex items-center justify-between pt-1 border-t border-slate-100">
                                      <span className="text-[10px] font-mono font-extrabold text-slate-900">{item.price}</span>
                                      <button 
                                        onClick={(e) => handleAddToCart(item, 1, e)}
                                        className="w-6 h-6 rounded-lg text-white flex items-center justify-center shadow-xs cursor-pointer hover:opacity-90 active:scale-90 transition-transform" 
                                        style={{ backgroundColor: currentHeroApp.accent }}
                                        title="Select Item"
                                      >
                                        <Plus size={12} />
                                      </button>
                                    </div>
                                  </div>
                                ))}
                              </div>
                            </div>

                            {/* Section: Specials & Additional Items */}
                            <div className="space-y-2">
                              <div className="text-[11px] font-extrabold text-slate-800">Special Highlights</div>
                              <div className="space-y-2">
                                {currentHeroApp.items.slice(4).map((item) => (
                                  <div 
                                    key={item.id}
                                    onClick={() => handleOpenDetail(item)}
                                    className="p-2.5 rounded-2xl bg-white border border-slate-200/90 flex items-center gap-3 shadow-2xs hover:shadow-xs transition-all cursor-pointer group"
                                  >
                                    <img 
                                      src={item.img} 
                                      alt={item.name} 
                                      className="w-16 h-16 rounded-xl object-cover shrink-0 group-hover:scale-105 transition-transform" 
                                    />
                                    <div className="flex-1 min-w-0 space-y-0.5">
                                      <div className="text-[10px] font-bold text-slate-900 truncate leading-tight group-hover:text-indigo-600 transition-colors">
                                        {item.name}
                                      </div>
                                      <div className="text-[8px] text-slate-500 line-clamp-1">{item.desc}</div>
                                      <div className="flex items-center gap-2 pt-1">
                                        <span className="text-[10px] font-mono font-extrabold text-slate-900">{item.price}</span>
                                        <span className="text-[8px] font-bold text-amber-500 flex items-center gap-0.5">
                                          <Star size={8} className="fill-amber-500" /> {item.rating}
                                        </span>
                                      </div>
                                    </div>
                                    <button 
                                      onClick={(e) => handleAddToCart(item, 1, e)}
                                      className="w-7 h-7 rounded-xl text-white flex items-center justify-center shadow-xs shrink-0 cursor-pointer hover:opacity-90 active:scale-90 transition-transform"
                                      style={{ backgroundColor: currentHeroApp.accent }}
                                    >
                                      <Plus size={13} />
                                    </button>
                                  </div>
                                ))}
                              </div>
                            </div>

                            {/* Section: Community Feedback Card */}
                            <div className="p-3 rounded-2xl bg-white border border-slate-200/90 text-center space-y-1 shadow-2xs">
                              <div className="flex items-center justify-center gap-1 text-amber-400">
                                {[...Array(5)].map((_, i) => (
                                  <Star key={i} size={11} className="fill-amber-400" />
                                ))}
                              </div>
                              <div className="text-[10px] font-bold text-slate-900">4.9 / 5.0 Community Rating</div>
                              <div className="text-[8px] text-slate-500">Live native Flutter 3.24 & Express architecture</div>
                            </div>
                            <div className="h-4" />
                          </div>
                        )}

                        {/* SCREEN 2: EXPLORE TAB */}
                        {phoneNavTab === 'explore' && (
                          <div className="space-y-3 animate-page-slide-in">
                            {/* Search input with live query */}
                            <div className="relative">
                              <Search size={12} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                              <input
                                type="text"
                                placeholder={`Search ${currentHeroApp.name}...`}
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className="w-full pl-8 pr-7 py-2 rounded-xl bg-white border border-slate-200 text-[10px] text-slate-800 focus:outline-none focus:ring-1 focus:ring-indigo-500 shadow-2xs"
                              />
                              {searchQuery && (
                                <button 
                                  onClick={() => setSearchQuery('')}
                                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[10px] text-slate-400 hover:text-slate-600 font-bold"
                                >
                                  ✕
                                </button>
                              )}
                            </div>

                            {/* Category Filter Pills */}
                            <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar py-0.5">
                              {currentHeroApp.categories.map((cat) => (
                                <button
                                  key={cat}
                                  onClick={() => setSelectedCategory(cat)}
                                  className={`px-2.5 py-1 rounded-full text-[9px] font-bold whitespace-nowrap transition-all cursor-pointer ${
                                    selectedCategory === cat
                                      ? 'text-white shadow-2xs'
                                      : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'
                                  }`}
                                  style={selectedCategory === cat ? { backgroundColor: currentHeroApp.accent } : {}}
                                >
                                  {cat}
                                </button>
                              ))}
                            </div>

                            {/* Filtered Grid */}
                            {(() => {
                              const filtered = currentHeroApp.items.filter((item) => {
                                const matchCat = selectedCategory === 'All' || item.category === selectedCategory;
                                const matchSearch = !searchQuery.trim() || 
                                  item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                                  item.desc.toLowerCase().includes(searchQuery.toLowerCase());
                                return matchCat && matchSearch;
                              });

                              if (filtered.length === 0) {
                                return (
                                  <div className="p-8 text-center space-y-2 bg-white rounded-2xl border border-slate-200">
                                    <Search size={22} className="mx-auto text-slate-300" />
                                    <div className="text-[11px] font-bold text-slate-800">No items found</div>
                                    <div className="text-[8px] text-slate-400">Try adjusting your keyword or category filter</div>
                                    <button
                                      onClick={() => {
                                        setSearchQuery('');
                                        setSelectedCategory('All');
                                      }}
                                      className="px-3 py-1 rounded-lg bg-indigo-50 text-indigo-600 text-[9px] font-bold cursor-pointer"
                                    >
                                      Clear Filters
                                    </button>
                                  </div>
                                );
                              }

                              return (
                                <div className="grid grid-cols-2 gap-2.5">
                                  {filtered.map((item) => (
                                    <div 
                                      key={item.id} 
                                      onClick={() => handleOpenDetail(item)}
                                      className="p-2 rounded-2xl bg-white border border-slate-200/90 flex flex-col justify-between space-y-1.5 shadow-2xs hover:shadow-xs transition-all cursor-pointer group"
                                    >
                                      <div className="relative w-full h-20 rounded-xl overflow-hidden bg-slate-100">
                                        <img 
                                          src={item.img} 
                                          alt={item.name} 
                                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" 
                                        />
                                        <span className="absolute bottom-1 left-1 px-1.5 py-0.5 rounded-md bg-black/60 backdrop-blur-xs text-[7px] font-bold text-white uppercase">
                                          {item.tag}
                                        </span>
                                      </div>

                                      <div>
                                        <div className="text-[10px] font-bold text-slate-900 truncate leading-tight group-hover:text-indigo-600 transition-colors">
                                          {item.name}
                                        </div>
                                        <div className="flex items-center gap-1 text-[8px] text-slate-400 font-semibold pt-0.5">
                                          <Star size={9} className="text-amber-400 fill-amber-400" />
                                          <span>{item.rating}</span>
                                          <span>•</span>
                                          <span className="truncate">{item.meta.split('•')[0]}</span>
                                        </div>
                                      </div>

                                      <div className="flex items-center justify-between pt-1 border-t border-slate-100">
                                        <span className="text-[10px] font-mono font-extrabold text-slate-900">{item.price}</span>
                                        <button 
                                          onClick={(e) => handleAddToCart(item, 1, e)}
                                          className="w-6 h-6 rounded-lg text-white flex items-center justify-center shadow-xs cursor-pointer hover:opacity-90 active:scale-90 transition-transform" 
                                          style={{ backgroundColor: currentHeroApp.accent }}
                                        >
                                          <Plus size={12} />
                                        </button>
                                      </div>
                                    </div>
                                  ))}
                                </div>
                              );
                            })()}
                            <div className="h-4" />
                          </div>
                        )}

                        {/* SCREEN 3: CART / ACTION TAB */}
                        {phoneNavTab === 'cart' && (
                          <div className="space-y-3 animate-page-slide-in">
                            {orderPlaced ? (
                              <div className="p-4 rounded-2xl bg-white border border-emerald-200 shadow-xs text-center space-y-3 animate-fade-in my-auto">
                                <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto shadow-2xs">
                                  <CheckCheck size={24} />
                                </div>
                                <div className="space-y-0.5">
                                  <div className="text-xs font-black text-slate-900">🎉 Order Confirmed!</div>
                                  <div className="text-[9px] text-slate-500">Your delivery has been dispatched.</div>
                                  <div className="text-[10px] font-bold font-mono text-emerald-600 pt-1">Estimated Arrival: 22 Mins</div>
                                </div>

                                {/* Live Step Tracker */}
                                <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200 text-left space-y-2 text-[8px] font-bold">
                                  <div className="flex items-center gap-2 text-emerald-600">
                                    <div className="w-2 h-2 rounded-full bg-emerald-500" />
                                    <span>1. Order Received by Kitchen (Done)</span>
                                  </div>
                                  <div className="flex items-center gap-2 text-indigo-600">
                                    <div className="w-2 h-2 rounded-full bg-indigo-500 animate-ping" />
                                    <span>2. Preparing Fresh Sourdough & Toppings</span>
                                  </div>
                                  <div className="flex items-center gap-2 text-slate-400">
                                    <div className="w-2 h-2 rounded-full bg-slate-300" />
                                    <span>3. Out for Delivery with Rider</span>
                                  </div>
                                </div>

                                <button
                                  onClick={() => {
                                    setOrderPlaced(false);
                                    setPhoneNavTab('home');
                                  }}
                                  className="w-full py-2 rounded-xl text-white text-[10px] font-bold shadow-xs cursor-pointer hover:opacity-90"
                                  style={{ backgroundColor: currentHeroApp.accent }}
                                >
                                  Continue Exploring
                                </button>
                              </div>
                            ) : totalCartCount === 0 ? (
                              <div className="p-8 rounded-2xl bg-white border border-slate-200 text-center space-y-3 my-auto">
                                <div className="w-12 h-12 rounded-full bg-slate-100 text-slate-400 flex items-center justify-center mx-auto">
                                  <ShoppingCart size={20} />
                                </div>
                                <div className="space-y-0.5">
                                  <div className="text-xs font-bold text-slate-900">Your Cart is Empty</div>
                                  <div className="text-[9px] text-slate-400">Add items from the catalog to get started!</div>
                                </div>
                                <button
                                  onClick={() => setPhoneNavTab('explore')}
                                  className="px-4 py-2 rounded-xl text-white text-[10px] font-bold shadow-xs cursor-pointer hover:opacity-90"
                                  style={{ backgroundColor: currentHeroApp.accent }}
                                >
                                  Browse Catalog
                                </button>
                              </div>
                            ) : (
                              <div className="space-y-3">
                                <div className="flex items-center justify-between text-[11px] font-extrabold text-slate-800">
                                  <span>Order Summary ({totalCartCount} items)</span>
                                  <button 
                                    onClick={() => setPhoneCart({})}
                                    className="text-[9px] text-rose-500 font-bold hover:underline cursor-pointer"
                                  >
                                    Clear All
                                  </button>
                                </div>

                                {/* Cart Items List */}
                                <div className="space-y-2">
                                  {Object.values(phoneCart).map((item) => (
                                    <div key={item.id} className="p-2.5 rounded-2xl bg-white border border-slate-200/90 flex items-center gap-2.5 shadow-2xs">
                                      <img src={item.img} alt={item.name} className="w-12 h-12 rounded-xl object-cover shrink-0" />
                                      <div className="flex-1 min-w-0">
                                        <div className="text-[10px] font-bold text-slate-900 truncate leading-tight">{item.name}</div>
                                        <div className="text-[9px] font-mono font-bold text-slate-600">${((item.numericPrice || 10) * item.qty).toFixed(2)}</div>
                                      </div>
                                      <div className="flex items-center gap-1.5 bg-slate-100 rounded-lg p-0.5">
                                        <button
                                          onClick={() => handleUpdateCartQty(item.id, -1)}
                                          className="w-5 h-5 rounded-md bg-white hover:bg-slate-200 text-slate-700 flex items-center justify-center text-[10px] font-bold cursor-pointer shadow-2xs"
                                        >
                                          <Minus size={10} />
                                        </button>
                                        <span className="text-[10px] font-mono font-bold text-slate-900 px-1">{item.qty}</span>
                                        <button
                                          onClick={() => handleUpdateCartQty(item.id, 1)}
                                          className="w-5 h-5 rounded-md bg-white hover:bg-slate-200 text-slate-700 flex items-center justify-center text-[10px] font-bold cursor-pointer shadow-2xs"
                                        >
                                          <Plus size={10} />
                                        </button>
                                      </div>
                                    </div>
                                  ))}
                                </div>

                                {/* Delivery Destination */}
                                <div className="p-2.5 rounded-xl bg-white border border-slate-200 text-[9px] space-y-1 shadow-2xs">
                                  <div className="font-bold text-slate-800 flex items-center gap-1">
                                    <MapPin size={10} className="text-rose-500" />
                                    <span>Location</span>
                                  </div>
                                  <div className="text-slate-500 pl-3.5">104 Marina Bay, Apt 4B • Standard Delivery</div>
                                </div>

                                {/* Voucher Box */}
                                <div className="p-2 rounded-xl bg-emerald-50 border border-emerald-200 flex items-center justify-between text-[9px] font-bold text-emerald-800">
                                  <span className="flex items-center gap-1">
                                    <CheckCircle2 size={11} className="text-emerald-600" />
                                    <span>Code "VEYQORA50" Applied</span>
                                  </span>
                                  <span className="font-mono text-emerald-700">-$3.00</span>
                                </div>

                                {/* Cost Ledger */}
                                <div className="p-3 rounded-2xl bg-white border border-slate-200 text-[9px] space-y-1.5 shadow-2xs">
                                  <div className="flex items-center justify-between text-slate-500">
                                    <span>Subtotal</span>
                                    <span className="font-mono font-bold text-slate-800">${cartSubtotal.toFixed(2)}</span>
                                  </div>
                                  <div className="flex items-center justify-between text-slate-500">
                                    <span>Fee / Handling</span>
                                    <span className="font-mono font-bold text-slate-800">${deliveryFee.toFixed(2)}</span>
                                  </div>
                                  <div className="flex items-center justify-between text-emerald-600 font-semibold">
                                    <span>Promo Discount</span>
                                    <span className="font-mono font-bold">-${promoDiscount.toFixed(2)}</span>
                                  </div>
                                  <div className="flex items-center justify-between text-slate-500">
                                    <span>Tax</span>
                                    <span className="font-mono font-bold text-slate-800">${cartTax.toFixed(2)}</span>
                                  </div>
                                  <div className="border-t border-slate-100 pt-1.5 flex items-center justify-between text-[11px] font-extrabold text-slate-900">
                                    <span>Total Amount</span>
                                    <span className="font-mono text-indigo-600">${cartTotal.toFixed(2)}</span>
                                  </div>
                                </div>

                                {/* Place Order Button */}
                                <button
                                  onClick={() => setOrderPlaced(true)}
                                  className="w-full py-2.5 rounded-xl text-white font-extrabold text-[11px] shadow-sm flex items-center justify-center gap-2 cursor-pointer hover:opacity-90 active:scale-98 transition-all"
                                  style={{ backgroundColor: currentHeroApp.accent }}
                                >
                                  <span>Confirm Action • ${cartTotal.toFixed(2)}</span>
                                  <ArrowRight size={13} />
                                </button>
                                <div className="h-4" />
                              </div>
                            )}
                          </div>
                        )}

                        {/* SCREEN 4: PROFILE TAB */}
                        {phoneNavTab === 'profile' && (
                          <div className="space-y-3 animate-page-slide-in">
                            {/* User Header */}
                            <div className="p-3.5 rounded-2xl bg-white border border-slate-200/90 text-center space-y-1.5 shadow-2xs">
                              <div className="w-14 h-14 rounded-full overflow-hidden mx-auto ring-2 ring-indigo-500/30">
                                <img src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&auto=format&fit=crop&q=80" alt="Avatar" className="w-full h-full object-cover" />
                              </div>
                              <div>
                                <div className="text-xs font-extrabold text-slate-900">Alex Rivera</div>
                                <div className="text-[8px] text-slate-400">alex.rivera@example.com</div>
                              </div>
                              <span className="inline-block px-2 py-0.5 rounded-full text-[8px] font-extrabold bg-amber-50 text-amber-700 border border-amber-200">
                                VIP Gold Member ★
                              </span>
                            </div>

                            {/* Quick Stats */}
                            <div className="grid grid-cols-3 gap-2">
                              <div className="p-2 rounded-xl bg-white border border-slate-200 text-center shadow-2xs">
                                <div className="text-xs font-mono font-black text-indigo-600">28</div>
                                <div className="text-[7px] text-slate-400 uppercase font-bold">Activity</div>
                              </div>
                              <div className="p-2 rounded-xl bg-white border border-slate-200 text-center shadow-2xs">
                                <div className="text-xs font-mono font-black text-amber-600">1,420</div>
                                <div className="text-[7px] text-slate-400 uppercase font-bold">Reward Pts</div>
                              </div>
                              <div className="p-2 rounded-xl bg-white border border-slate-200 text-center shadow-2xs">
                                <div className="text-xs font-mono font-black text-emerald-600">$84</div>
                                <div className="text-[7px] text-slate-400 uppercase font-bold">Saved</div>
                              </div>
                            </div>

                            {/* Options List */}
                            <div className="p-2 rounded-2xl bg-white border border-slate-200/90 text-[9px] divide-y divide-slate-100 shadow-2xs">
                              <div className="py-2 px-2 flex items-center justify-between text-slate-700 hover:text-slate-900 cursor-pointer">
                                <span className="flex items-center gap-2">
                                  <MapPin size={12} className="text-slate-400" />
                                  <span>Saved Locations</span>
                                </span>
                                <ChevronRight size={12} className="text-slate-400" />
                              </div>
                              <div className="py-2 px-2 flex items-center justify-between text-slate-700 hover:text-slate-900 cursor-pointer">
                                <span className="flex items-center gap-2">
                                  <CreditCard size={12} className="text-slate-400" />
                                  <span>Payment Methods (Visa •••• 4242)</span>
                                </span>
                                <ChevronRight size={12} className="text-slate-400" />
                              </div>
                              <div className="py-2 px-2 flex items-center justify-between text-slate-700 hover:text-slate-900 cursor-pointer">
                                <span className="flex items-center gap-2">
                                  <Award size={12} className="text-slate-400" />
                                  <span>Loyalty Badges & Coupons</span>
                                </span>
                                <ChevronRight size={12} className="text-slate-400" />
                              </div>
                            </div>
                            <div className="h-4" />
                          </div>
                        )}

                        {/* SCREEN 5: ITEM DETAIL TAB */}
                        {phoneNavTab === 'detail' && selectedDetailItem && (
                          <div className="space-y-3 animate-page-slide-in">
                            {/* Large Full Product Banner */}
                            <div className="relative w-full h-44 rounded-2xl overflow-hidden bg-slate-100 shadow-2xs">
                              <img src={selectedDetailItem.img} alt={selectedDetailItem.name} className="w-full h-full object-cover" />
                              <span className="absolute bottom-2 left-2 px-2 py-0.5 rounded-lg bg-black/70 backdrop-blur-xs text-[8px] font-extrabold text-white uppercase tracking-wider">
                                {selectedDetailItem.tag}
                              </span>
                            </div>

                            {/* Title & Price */}
                            <div className="space-y-1">
                              <div className="flex items-start justify-between gap-2">
                                <h3 className="text-xs font-black text-slate-900 leading-snug">{selectedDetailItem.name}</h3>
                                <span className="text-xs font-mono font-extrabold text-slate-900">{selectedDetailItem.price}</span>
                              </div>
                              <div className="flex items-center gap-2 text-[9px] text-slate-400 font-semibold">
                                <span className="text-amber-500 font-bold flex items-center gap-0.5">
                                  <Star size={10} className="fill-amber-500" /> {selectedDetailItem.rating}
                                </span>
                                <span>•</span>
                                <span>{selectedDetailItem.reviews || 420} reviews</span>
                                <span>•</span>
                                <span className="text-emerald-600 font-bold">{selectedDetailItem.meta}</span>
                              </div>
                            </div>

                            {/* Description */}
                            <div className="p-3 rounded-xl bg-white border border-slate-200/90 text-[9px] text-slate-600 leading-relaxed shadow-2xs">
                              {selectedDetailItem.desc}
                            </div>

                            {/* Quantity Selector & Add Button */}
                            <div className="pt-2 space-y-2">
                              <div className="flex items-center justify-between p-1.5 rounded-xl bg-white border border-slate-200">
                                <span className="text-[9px] font-bold text-slate-700 pl-2">Quantity:</span>
                                <div className="flex items-center gap-2">
                                  <button
                                    onClick={() => setDetailQuantity((q) => Math.max(1, q - 1))}
                                    className="w-6 h-6 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 flex items-center justify-center text-xs font-bold cursor-pointer"
                                  >
                                    <Minus size={11} />
                                  </button>
                                  <span className="text-[11px] font-mono font-extrabold text-slate-900 w-4 text-center">{detailQuantity}</span>
                                  <button
                                    onClick={() => setDetailQuantity((q) => q + 1)}
                                    className="w-6 h-6 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 flex items-center justify-center text-xs font-bold cursor-pointer"
                                  >
                                    <Plus size={11} />
                                  </button>
                                </div>
                              </div>

                              <button
                                onClick={() => {
                                  handleAddToCart(selectedDetailItem, detailQuantity);
                                  setPhoneNavTab('cart');
                                }}
                                className="w-full py-2.5 rounded-xl text-white font-extrabold text-[10px] shadow-sm flex items-center justify-center gap-2 cursor-pointer hover:opacity-90 active:scale-98 transition-all"
                                style={{ backgroundColor: currentHeroApp.accent }}
                              >
                                <span>Select & Continue • ${((selectedDetailItem.numericPrice || 12) * detailQuantity).toFixed(2)}</span>
                                <ArrowRight size={12} />
                              </button>
                            </div>
                            <div className="h-4" />
                          </div>
                        )}

                      </div>

                      {/* Dynamic In-Phone Bottom Nav Dock (Adapts to Active App) */}
                      <div className="p-1.5 border-t border-slate-200/80 bg-white/95 backdrop-blur-md flex items-center justify-around shrink-0 text-slate-400 z-20">
                        {/* Tab 1 */}
                        <button
                          onClick={() => setPhoneNavTab('home')}
                          className={`flex flex-col items-center text-[8px] font-bold cursor-pointer transition-all ${
                            phoneNavTab === 'home' ? 'font-extrabold scale-105' : 'hover:text-slate-600'
                          }`}
                          style={phoneNavTab === 'home' ? { color: currentHeroApp.accent } : {}}
                        >
                          {activeDemoApp === 'crypto' ? <Wallet size={15} /> : activeDemoApp === 'fitness' ? <Dumbbell size={15} /> : activeDemoApp === 'music' ? <Music size={15} /> : <Compass size={15} />}
                          <span>{activeDemoApp === 'crypto' ? 'Portfolio' : activeDemoApp === 'fitness' ? 'Workout' : activeDemoApp === 'music' ? 'Listen' : 'Home'}</span>
                        </button>

                        {/* Tab 2 */}
                        <button
                          onClick={() => setPhoneNavTab('explore')}
                          className={`flex flex-col items-center text-[8px] font-bold cursor-pointer transition-all ${
                            phoneNavTab === 'explore' ? 'font-extrabold scale-105' : 'hover:text-slate-600'
                          }`}
                          style={phoneNavTab === 'explore' ? { color: currentHeroApp.accent } : {}}
                        >
                          {activeDemoApp === 'crypto' ? <TrendingUp size={15} /> : activeDemoApp === 'fitness' ? <Activity size={15} /> : activeDemoApp === 'music' ? <Radio size={15} /> : <Search size={15} />}
                          <span>{activeDemoApp === 'crypto' ? 'Markets' : activeDemoApp === 'fitness' ? 'Routines' : activeDemoApp === 'music' ? 'Discover' : 'Explore'}</span>
                        </button>

                        {/* Tab 3 */}
                        <button
                          onClick={() => setPhoneNavTab('cart')}
                          className={`relative flex flex-col items-center text-[8px] font-bold cursor-pointer transition-all ${
                            phoneNavTab === 'cart' ? 'font-extrabold scale-105' : 'hover:text-slate-600'
                          }`}
                          style={phoneNavTab === 'cart' ? { color: currentHeroApp.accent } : {}}
                        >
                          <div className="relative">
                            {activeDemoApp === 'crypto' ? <RefreshCw size={15} /> : activeDemoApp === 'fitness' ? <Flame size={15} /> : activeDemoApp === 'music' ? <Headphones size={15} /> : activeDemoApp === 'travel' ? <Calendar size={15} /> : <ShoppingCart size={15} />}
                            {totalCartCount > 0 && activeDemoApp !== 'crypto' && activeDemoApp !== 'fitness' && activeDemoApp !== 'music' && (
                              <span className="absolute -top-1 -right-2 min-w-[13px] h-[13px] px-0.5 rounded-full bg-rose-600 text-[7px] font-black text-white flex items-center justify-center ring-1 ring-white">
                                {totalCartCount}
                              </span>
                            )}
                          </div>
                          <span>{activeDemoApp === 'crypto' ? 'Swap' : activeDemoApp === 'fitness' ? 'Activity' : activeDemoApp === 'music' ? 'Queue' : activeDemoApp === 'travel' ? 'Trips' : 'Cart'}</span>
                        </button>

                        {/* Tab 4 */}
                        <button
                          onClick={() => setPhoneNavTab('profile')}
                          className={`flex flex-col items-center text-[8px] font-bold cursor-pointer transition-all ${
                            phoneNavTab === 'profile' ? 'font-extrabold scale-105' : 'hover:text-slate-600'
                          }`}
                          style={phoneNavTab === 'profile' ? { color: currentHeroApp.accent } : {}}
                        >
                          {activeDemoApp === 'crypto' ? <SlidersHorizontal size={15} /> : <User size={15} />}
                          <span>{activeDemoApp === 'crypto' ? 'Settings' : 'Profile'}</span>
                        </button>
                      </div>

                    </div>
                    )}

                    {/* Bottom Gesture Bar */}
                    <div className="h-4 flex items-center justify-center shrink-0 z-30">
                      <div className="w-28 h-1 rounded-full bg-slate-500/70 hover:bg-slate-300 transition-colors cursor-pointer" />
                    </div>
                  </div>

                  {/* In-Phone Screen Quick-Switcher Bar */}
                  <div className="mt-3 flex items-center justify-center gap-1.5 flex-wrap max-w-[355px] mx-auto select-none">
                    <button
                      type="button"
                      onClick={() => setPhoneNavTab('home')}
                      className={`px-2.5 py-1 rounded-full text-[10px] font-bold transition-all cursor-pointer flex items-center gap-1 ${
                        phoneNavTab === 'home'
                          ? 'bg-slate-900 text-white shadow-xs scale-102'
                          : 'bg-white border border-slate-200 text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                      }`}
                    >
                      <span>🏠</span>
                      <span>Home</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setPhoneNavTab('explore')}
                      className={`px-2.5 py-1 rounded-full text-[10px] font-bold transition-all cursor-pointer flex items-center gap-1 ${
                        phoneNavTab === 'explore'
                          ? 'bg-slate-900 text-white shadow-xs scale-102'
                          : 'bg-white border border-slate-200 text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                      }`}
                    >
                      <span>🔍</span>
                      <span>Catalog</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setPhoneNavTab('cart')}
                      className={`px-2.5 py-1 rounded-full text-[10px] font-bold transition-all cursor-pointer flex items-center gap-1 ${
                        phoneNavTab === 'cart'
                          ? 'bg-slate-900 text-white shadow-xs scale-102'
                          : 'bg-white border border-slate-200 text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                      }`}
                    >
                      <span>🛒</span>
                      <span>Cart</span>
                      {Object.keys(phoneCart).length > 0 && (
                        <span className="w-3.5 h-3.5 rounded-full bg-emerald-500 text-white text-[8px] flex items-center justify-center font-bold">
                          {Object.values(phoneCart).reduce((a, b) => a + b, 0)}
                        </span>
                      )}
                    </button>
                    <button
                      type="button"
                      onClick={() => setPhoneNavTab('profile')}
                      className={`px-2.5 py-1 rounded-full text-[10px] font-bold transition-all cursor-pointer flex items-center gap-1 ${
                        phoneNavTab === 'profile'
                          ? 'bg-slate-900 text-white shadow-xs scale-102'
                          : 'bg-white border border-slate-200 text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                      }`}
                    >
                      <span>👤</span>
                      <span>Profile</span>
                    </button>
                    <button
                      type="button"
                      onClick={toggleHeroPower}
                      className={`px-2 py-1 rounded-full text-[10px] font-bold transition-all cursor-pointer flex items-center gap-1 ${
                        !heroPhonePoweredOn
                          ? 'bg-rose-500 text-white'
                          : 'bg-white border border-slate-200 text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                      }`}
                      title="Toggle phone screen display"
                    >
                      <Power size={10} className={!heroPhonePoweredOn ? 'text-white' : 'text-slate-500'} />
                      <span>{heroPhonePoweredOn ? 'Screen Off' : 'Screen On'}</span>
                    </button>
                  </div>
                </div>

                  {/* Right Column: Live Vibe Agent Reasoning Mesh (Only in Device Only mode) */}
                  {activeHeroTab === 'phone' && (
                    <div className="max-w-xs text-left space-y-3.5 order-3 hidden lg:block">
                      {/* Clean Studio White Agent Reasoning Box */}
                      <div className="p-4 rounded-3xl bg-white/95 text-slate-900 border border-slate-200/90 shadow-md space-y-3 backdrop-blur-md">
                        <div className="flex items-center justify-between border-b border-slate-100 pb-2.5">
                          <div className="flex items-center gap-2">
                            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                            <span className="text-[11px] font-bold tracking-wide text-slate-900">Live Agent Mesh</span>
                          </div>
                          <span className="text-[9px] font-mono text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200 font-bold">
                            60 FPS Active
                          </span>
                        </div>

                        {/* Dynamic Agent Thought Stream */}
                        <div className="space-y-2 text-[10px] font-mono">
                          <div className="flex items-start gap-2">
                            <span className="text-indigo-600 font-bold shrink-0">01</span>
                            <div className="space-y-0.5">
                              <span className="text-slate-900 font-bold">Architect Agent</span>
                              <p className="text-[9px] text-slate-500 font-sans">Specifying Bloc state & 4 responsive viewports</p>
                            </div>
                          </div>

                          <div className="flex items-start gap-2">
                            <span className="text-purple-600 font-bold shrink-0">02</span>
                            <div className="space-y-0.5">
                              <span className="text-slate-900 font-bold">UI Designer Agent</span>
                              <p className="text-[9px] text-slate-500 font-sans">Binding 4K assets & Material 3 dynamic tokens</p>
                            </div>
                          </div>

                          <div className="flex items-start gap-2">
                            <span className="text-teal-600 font-bold shrink-0">03</span>
                            <div className="space-y-0.5">
                              <span className="text-slate-900 font-bold">Express REST Agent</span>
                              <p className="text-[9px] text-slate-500 font-sans">SQLite schema migrated • 8 endpoints online</p>
                            </div>
                          </div>

                          <div className="flex items-start gap-2">
                            <span className="text-emerald-600 font-bold shrink-0">04</span>
                            <div className="space-y-0.5">
                              <span className="text-slate-900 font-bold">QA Auditor Agent</span>
                              <p className="text-[9px] text-slate-500 font-sans">18/18 Unit tests passing • 0 memory leaks</p>
                            </div>
                          </div>
                        </div>

                        {/* Mini Live Status Box */}
                        <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200 text-[9px] font-mono text-slate-700 space-y-1">
                          <div className="flex items-center justify-between text-slate-500">
                            <span>Build Target</span>
                            <span className="text-slate-800 font-bold">Android 15 (API 35)</span>
                          </div>
                          <div className="flex items-center justify-between text-slate-500">
                            <span>Compilation</span>
                            <span className="text-emerald-600 font-bold">Gradle 8.4 Ready</span>
                          </div>
                        </div>
                      </div>

                      {/* Quick Push Badges */}
                      <div className="grid grid-cols-2 gap-2">
                        <button
                          onClick={() => handleStudioClick(currentHeroApp)}
                          className="p-3 rounded-2xl bg-white border border-slate-200 shadow-xs hover:border-indigo-400 flex flex-col items-center justify-center gap-1.5 text-center cursor-pointer transition-all hover:scale-102"
                        >
                          <GithubIcon size={18} className="text-slate-800" />
                          <span className="text-[10px] font-bold text-slate-800">Push GitHub</span>
                        </button>

                        <button
                          onClick={() => handleStudioClick(currentHeroApp)}
                          className="p-3 rounded-2xl bg-white border border-slate-200 shadow-xs hover:border-indigo-400 flex flex-col items-center justify-center gap-1.5 text-center cursor-pointer transition-all hover:scale-102"
                        >
                          <QrCode size={18} className="text-purple-600" />
                          <span className="text-[10px] font-bold text-slate-800">Install APK</span>
                        </button>
                      </div>
                    </div>
                  )}

                </div>
              )}

              {/* TAB 2: FLUTTER DART CODE VIEW */}
              {activeHeroTab === 'flutter' && (
                <div className="w-full max-w-2xl text-left bg-white rounded-2xl p-5 text-slate-800 font-mono text-xs overflow-x-auto shadow-md border border-slate-200/90 space-y-3">
                  <div className="flex items-center justify-between text-[11px] text-slate-500 border-b border-slate-100 pb-2">
                    <span className="font-bold text-slate-700">lib/main.dart • Production Flutter 3.24</span>
                    <span className="text-emerald-600 font-bold">Null Safety Verified</span>
                  </div>
                  <pre className="text-indigo-950 font-medium leading-relaxed overflow-x-auto bg-slate-50/70 p-3 rounded-xl border border-slate-100">
                    {currentHeroApp.flutterSnippet}
                  </pre>
                  <div className="pt-2 flex items-center justify-between">
                    <span className="text-[10px] text-slate-500">Includes MaterialApp, ThemeData, StatefulWidget, and responsive Slivers.</span>
                    <button
                      onClick={() => handleStudioClick(currentHeroApp)}
                      className="px-3 py-1 rounded-lg bg-indigo-600 text-white text-[11px] font-bold shadow-xs hover:bg-indigo-700 cursor-pointer"
                    >
                      Inspect in Studio
                    </button>
                  </div>
                </div>
              )}

              {/* TAB 3: EXPRESS REST API CODE VIEW */}
              {activeHeroTab === 'backend' && (
                <div className="w-full max-w-2xl text-left bg-white rounded-2xl p-5 text-slate-800 font-mono text-xs overflow-x-auto shadow-md border border-slate-200/90 space-y-3">
                  <div className="flex items-center justify-between text-[11px] text-slate-500 border-b border-slate-100 pb-2">
                    <span className="font-bold text-slate-700">server/routes/api.js • Express REST Engine</span>
                    <span className="text-teal-600 font-bold">HTTP 200 OK Active</span>
                  </div>
                  <pre className="text-teal-950 font-medium leading-relaxed overflow-x-auto bg-slate-50/70 p-3 rounded-xl border border-slate-100">
                    {currentHeroApp.backendSnippet}
                  </pre>
                  <div className="pt-2 flex items-center justify-between">
                    <span className="text-[10px] text-slate-500">Includes routes, promo verification, order tracking, and SQLite schema.</span>
                    <button
                      onClick={() => handleStudioClick(currentHeroApp)}
                      className="px-3 py-1 rounded-lg bg-emerald-600 text-white text-[11px] font-bold shadow-xs hover:bg-emerald-700 cursor-pointer"
                    >
                      Test in Studio
                    </button>
                  </div>
                </div>
              )}

            </div>
          </div>
        </div>
      </section>

      {/* VEYQORA BENTO GRID: PRODUCTION-GRADE CAPABILITIES */}
      <section id="bento-features" className="reveal-on-scroll py-20 px-4 sm:px-6 max-w-7xl mx-auto border-t border-slate-200/80 relative z-10">
        <div className="text-center space-y-3 mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 border border-indigo-200/80 text-indigo-700 text-xs font-bold">
            <Sparkles size={12} className="text-indigo-600" />
            <span>ENGINEERED FOR PRODUCTION</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-slate-900 tracking-tight">
            Built for Real Software. <br className="hidden sm:inline" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 via-purple-600 to-cyan-500 animated-gradient-text">
              Not Just Mockups.
            </span>
          </h2>
          <p className="text-slate-500 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
            Veyqora doesn't generate throwaway prototypes. It creates full-stack, compilable Flutter 3.24 codebases with real Express REST backends, relational databases, and 1-click GitHub push.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6">
          {/* Bento 1: Chat & Visual Dual Editing (7 Cols) */}
          <div className="lg:col-span-7 p-7 sm:p-8 rounded-3xl bg-white/95 border border-slate-200/90 shadow-sm hover:shadow-xl hover:border-rose-300 transition-all space-y-6 flex flex-col justify-between group backdrop-blur-md">
            <div className="space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-rose-50 to-orange-50 border border-rose-200 text-rose-600 flex items-center justify-center shadow-2xs group-hover:scale-105 transition-transform">
                <SlidersHorizontal size={22} />
              </div>
              <h3 className="text-xl font-bold text-slate-900">Chat & Visual Dual Editing</h3>
              <p className="text-xs sm:text-sm text-slate-500 leading-relaxed">
                Refine your application conversationally through AI chat prompts, or click directly on any UI component to adjust typography, colors, padding, and layout constraints in real time.
              </p>
            </div>

            {/* Visual Interactive Preview Sandbox inside Card */}
            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-3">
              <div className="flex items-center justify-between text-[11px] font-bold text-slate-700">
                <span className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-rose-500 animate-pulse" />
                  <span>Dual Synchronized Engine</span>
                </span>
                <span className="text-rose-600 font-mono">Instant Re-render</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                <div className="p-3 rounded-xl bg-white border border-slate-200 shadow-2xs space-y-1.5">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Natural Prompt</span>
                  <div className="text-xs font-semibold text-slate-800">"Make order button coral gradient & add 15% discount tag"</div>
                </div>
                <div className="p-3 rounded-xl bg-white border border-slate-200 shadow-2xs flex flex-col items-center justify-center text-center space-y-1">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Result</span>
                  <div className="px-3 py-1.5 rounded-lg bg-gradient-to-r from-rose-500 to-orange-500 text-white text-xs font-bold shadow-xs">
                    Place Order • 15% Off
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Bento 2: Real Database & REST Backend (5 Cols) */}
          <div className="lg:col-span-5 p-7 sm:p-8 rounded-3xl bg-white/95 border border-slate-200/90 shadow-sm hover:shadow-xl hover:border-emerald-300 transition-all space-y-6 flex flex-col justify-between group backdrop-blur-md">
            <div className="space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-600 flex items-center justify-center shadow-2xs group-hover:scale-105 transition-transform">
                <Database size={22} />
              </div>
              <h3 className="text-xl font-bold text-slate-900">Full-Stack from Day 1</h3>
              <p className="text-xs sm:text-sm text-slate-500 leading-relaxed">
                Every synthesized application includes a real Express.js REST API with SQLite database schemas, automated migrations, seed data, and live endpoints.
              </p>
            </div>

            {/* REST Telemetry Widget */}
            <div className="p-4 rounded-2xl bg-slate-900 text-white font-mono text-[11px] space-y-2 shadow-inner">
              <div className="flex items-center justify-between text-slate-400 text-[10px]">
                <span>EXPRESS REST TELEMETRY</span>
                <span className="text-emerald-400 font-bold">200 OK</span>
              </div>
              <div className="space-y-1 text-slate-300">
                <div className="flex items-center gap-2"><span className="text-emerald-400 font-bold">POST</span> <span>/api/v1/orders</span> <span className="text-slate-500 text-[10px] ml-auto">12ms</span></div>
                <div className="flex items-center gap-2"><span className="text-indigo-400 font-bold">GET</span> <span>/api/v1/catalog</span> <span className="text-slate-500 text-[10px] ml-auto">6ms</span></div>
              </div>
            </div>
          </div>

          {/* Bento 3: 100% Code Ownership & GitHub Sync (5 Cols) */}
          <div className="lg:col-span-5 p-7 sm:p-8 rounded-3xl bg-white/95 border border-slate-200/90 shadow-sm hover:shadow-xl hover:border-indigo-300 transition-all space-y-6 flex flex-col justify-between group backdrop-blur-md">
            <div className="space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-indigo-50 border border-indigo-200 text-indigo-600 flex items-center justify-center shadow-2xs group-hover:scale-105 transition-transform">
                <GitBranch size={22} />
              </div>
              <h3 className="text-xl font-bold text-slate-900">100% Code Ownership</h3>
              <p className="text-xs sm:text-sm text-slate-500 leading-relaxed">
                Zero lock-in. Export clean, human-readable Flutter Dart code and Express backend. Push directly to your GitHub repository with 1 click.
              </p>
            </div>

            {/* GitHub Push Card */}
            <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200/80 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <GithubIcon size={20} className="text-slate-800" />
                <div>
                  <div className="text-xs font-bold text-slate-900">github.com/you/my-app</div>
                  <div className="text-[10px] text-slate-500 font-mono">Branch: main • Signed Commits</div>
                </div>
              </div>
              <span className="px-2.5 py-1 rounded-lg bg-emerald-50 text-emerald-700 border border-emerald-200 text-[10px] font-bold">
                Synced
              </span>
            </div>
          </div>

          {/* Bento 4: Autonomous 5-Agent Pipeline (7 Cols) */}
          <div className="lg:col-span-7 p-7 sm:p-8 rounded-3xl bg-white/95 border border-slate-200/90 shadow-sm hover:shadow-xl hover:border-purple-300 transition-all space-y-6 flex flex-col justify-between group backdrop-blur-md">
            <div className="space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-purple-50 border border-purple-200 text-purple-600 flex items-center justify-center shadow-2xs group-hover:scale-105 transition-transform">
                <Cpu size={22} />
              </div>
              <h3 className="text-xl font-bold text-slate-900">Autonomous 5-Agent Mesh</h3>
              <p className="text-xs sm:text-sm text-slate-500 leading-relaxed">
                System Architect, UI/UX Designer, Dart Engineer, Express DBA, and Compiler QA Agent work concurrently to generate, lint, and verify responsive apps.
              </p>
            </div>

            {/* Agent Status Matrix */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-1 text-[11px] font-mono">
              <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200 text-center space-y-0.5">
                <span className="text-indigo-600 font-bold block">Architect</span>
                <span className="text-[9px] text-slate-500">Bloc / Provider</span>
              </div>
              <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200 text-center space-y-0.5">
                <span className="text-purple-600 font-bold block">Designer</span>
                <span className="text-[9px] text-slate-500">Material 3</span>
              </div>
              <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200 text-center space-y-0.5">
                <span className="text-emerald-600 font-bold block">Backend</span>
                <span className="text-[9px] text-slate-500">Express + SQL</span>
              </div>
              <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200 text-center space-y-0.5">
                <span className="text-amber-600 font-bold block">QA Lint</span>
                <span className="text-[9px] text-slate-500">18 Tests Pass</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* THE VIBE CODING WORKFLOW: 3 STEPS FROM PROMPT TO PHONE */}
      <section id="workflow" className="reveal-on-scroll py-20 px-4 sm:px-6 max-w-7xl mx-auto border-t border-slate-200/80 relative z-10">
        <div className="text-center space-y-3 mb-16">
          <span className="text-xs font-bold text-indigo-600 uppercase tracking-widest bg-indigo-50 px-3 py-1 rounded-full border border-indigo-200/60">
            Autonomous Pipeline
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight">
            How Vibe Coding Works
          </h2>
          <p className="text-slate-500 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
            From natural thought to real installed APK on your mobile phone in 3 autonomous steps.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 relative">
          {/* Step 1 */}
          <div className="reveal-on-scroll delay-75 p-7 rounded-3xl bg-white/95 border border-slate-200/90 shadow-xs hover:border-indigo-400 hover:shadow-xl transition-all space-y-4 backdrop-blur-md relative group">
            <div className="w-14 h-14 rounded-2xl bg-indigo-50 border border-indigo-200 text-indigo-600 flex items-center justify-center text-xl font-black group-hover:scale-105 transition-transform shadow-xs">
              01
            </div>
            <div className="space-y-2">
              <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-indigo-50 text-indigo-700">
                <Mic size={11} />
                <span>Voice & Natural Prompt</span>
              </div>
              <h3 className="text-lg font-bold text-slate-900">Speak or Type Your Vibe</h3>
              <p className="text-xs text-slate-500 leading-relaxed">
                Describe what you want to build in plain English or Hindi. "Build an artisan burger delivery app with live GPS tracking, cart, and discount codes." No wireframes, no tech specs.
              </p>
            </div>
            <div className="pt-2 border-t border-slate-100 flex items-center gap-2 text-[11px] font-mono text-indigo-600 font-semibold">
              <Sparkles size={12} />
              <span>Zero boilerplate required</span>
            </div>
          </div>

          {/* Step 2 */}
          <div className="reveal-on-scroll delay-150 p-7 rounded-3xl bg-white/95 border border-slate-200/90 shadow-xs hover:border-purple-400 hover:shadow-xl transition-all space-y-4 backdrop-blur-md relative group">
            <div className="w-14 h-14 rounded-2xl bg-purple-50 border border-purple-200 text-purple-600 flex items-center justify-center text-xl font-black group-hover:scale-105 transition-transform shadow-xs">
              02
            </div>
            <div className="space-y-2">
              <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-purple-50 text-purple-700">
                <Cpu size={11} />
                <span>5-Agent Autonomous Mesh</span>
              </div>
              <h3 className="text-lg font-bold text-slate-900">AI Synthesizes Full-Stack</h3>
              <p className="text-xs text-slate-500 leading-relaxed">
                Five specialized AI agents collaborate: Architect sets state & routing, UI Designer binds 4K Unsplash imagery, Express Agent spins up REST endpoints, and QA runs 18 test suites.
              </p>
            </div>
            <div className="pt-2 border-t border-slate-100 flex items-center gap-2 text-[11px] font-mono text-purple-600 font-semibold">
              <CheckCircle2 size={12} />
              <span>100% Flutter 3.24 + SQLite</span>
            </div>
          </div>

          {/* Step 3 */}
          <div className="reveal-on-scroll delay-225 p-7 rounded-3xl bg-white/95 border border-slate-200/90 shadow-xs hover:border-emerald-400 hover:shadow-xl transition-all space-y-4 backdrop-blur-md relative group">
            <div className="w-14 h-14 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-600 flex items-center justify-center text-xl font-black group-hover:scale-105 transition-transform shadow-xs">
              03
            </div>
            <div className="space-y-2">
              <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-emerald-50 text-emerald-700">
                <Rocket size={11} />
                <span>Instant Android APK & Git</span>
              </div>
              <h3 className="text-lg font-bold text-slate-900">Install & Ship Anywhere</h3>
              <p className="text-xs text-slate-500 leading-relaxed">
                Test in the browser on 18+ phone viewports. Scan the QR code to install the signed release APK onto your Android phone over Wi-Fi, or push with 1 click to your GitHub repo.
              </p>
            </div>
            <div className="pt-2 border-t border-slate-100 flex items-center gap-2 text-[11px] font-mono text-emerald-600 font-semibold">
              <QrCode size={12} />
              <span>Signed APK + Direct GitHub commit</span>
            </div>
          </div>
        </div>
      </section>

      {/* FIGMA DESIGN PROTOTYPE MATRIX (HORIZONTAL SCROLL VIEW) */}
      <FigmaDesignCanvas onLaunchStudio={handleStudioClick} tokens={tokens} />

      {/* VIBE CODERS WALL OF LOVE (VERIFIED TESTIMONIALS) */}
      <section className="reveal-on-scroll py-20 px-4 sm:px-6 max-w-7xl mx-auto border-t border-slate-200/80 relative z-10">
        <div className="text-center space-y-3 mb-16">
          <span className="text-xs font-bold text-indigo-600 uppercase tracking-widest bg-indigo-50 px-3 py-1 rounded-full border border-indigo-200/60">
            Community Love
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight">
            Built by Solo Vibe Coders, Loved by Fast Teams
          </h2>
          <p className="text-slate-500 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
            See how founders and developers are shipping complete Android apps in a single afternoon.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-7 rounded-3xl bg-white/95 border border-slate-200/90 shadow-xs hover:border-indigo-400 hover:shadow-xl transition-all space-y-4 backdrop-blur-md flex flex-col justify-between">
            <div className="space-y-3">
              <div className="flex items-center gap-1 text-amber-400">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={14} className="fill-amber-400" />
                ))}
              </div>
              <p className="text-xs text-slate-600 leading-relaxed italic">
                "I prompted 'Build an artisan coffee order ahead app with loyalty stamps' while having breakfast. In 45 seconds I had working Flutter code and scanned the QR code to install the APK on my Pixel. Absolutely surreal experience."
              </p>
            </div>
            <div className="pt-3 border-t border-slate-100 flex items-center gap-3">
              <img src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80" alt="Sarah Chen" className="w-10 h-10 rounded-full object-cover ring-2 ring-indigo-500/20" />
              <div>
                <div className="text-xs font-bold text-slate-900">Sarah Chen</div>
                <div className="text-[10px] text-slate-500">Founder, BrewPulse • San Francisco</div>
              </div>
            </div>
          </div>

          {/* Testimonial 2 - Desktop */}
          <div className="p-7 rounded-3xl bg-white/95 border border-slate-200/90 shadow-xs hover:border-purple-400 hover:shadow-xl transition-all space-y-4 backdrop-blur-md hidden md:flex flex-col justify-between">
            <div className="space-y-3">
              <div className="flex items-center gap-1 text-amber-400">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={14} className="fill-amber-400" />
                ))}
              </div>
              <p className="text-xs text-slate-600 leading-relaxed italic">
                "Vibe coding with Veyqora is what Cursor did for web dev, but for native Android. The fact that it also writes the Express backend and SQLite database migrations means you actually get a functioning product, not just a static layout."
              </p>
            </div>
            <div className="pt-3 border-t border-slate-100 flex items-center gap-3">
              <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&auto=format&fit=crop&q=80" alt="Marcus Vance" className="w-10 h-10 rounded-full object-cover ring-2 ring-purple-500/20" />
              <div>
                <div className="text-xs font-bold text-slate-900">Marcus Vance</div>
                <div className="text-[10px] text-slate-500">Indie Hacker & Ex-Uber Engineer</div>
              </div>
            </div>
          </div>

          {/* Testimonial 3 - Desktop */}
          <div className="p-7 rounded-3xl bg-white/95 border border-slate-200/90 shadow-xs hover:border-emerald-400 hover:shadow-xl transition-all space-y-4 backdrop-blur-md hidden md:flex flex-col justify-between">
            <div className="space-y-3">
              <div className="flex items-center gap-1 text-amber-400">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={14} className="fill-amber-400" />
                ))}
              </div>
              <p className="text-xs text-slate-600 leading-relaxed italic">
                "Our agency cut client MVP turnaround from 8 weeks down to 2 days. We vibe-code the initial architecture in Veyqora, push to GitHub with 1 click, and fine-tune in Android Studio. Game changer."
              </p>
            </div>
            <div className="pt-3 border-t border-slate-100 flex items-center gap-3">
              <img src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&auto=format&fit=crop&q=80" alt="Elena Rostova" className="w-10 h-10 rounded-full object-cover ring-2 ring-emerald-500/20" />
              <div>
                <div className="text-xs font-bold text-slate-900">Elena Rostova</div>
                <div className="text-[10px] text-slate-500">Managing Director, Apex Mobile Lab</div>
              </div>
            </div>
          </div>
        </div>

        {/* Mobile Community Link */}
        <div className="md:hidden text-center pt-4">
          <Link to="/showcase" className="inline-flex items-center gap-1.5 text-xs font-bold text-indigo-600 hover:text-indigo-700">
            <span>Explore 6 Live Interactive Apps in Showcase</span>
            <ArrowRight size={13} />
          </Link>
        </div>
      </section>

      {/* PRICING & TOKEN VAULT SECTION */}
      <section id="pricing" className="reveal-on-scroll py-20 px-4 sm:px-6 max-w-6xl mx-auto border-t border-slate-200/80 relative z-10">
        <div className="text-center space-y-3 mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-50 border border-amber-200/80 text-amber-900 text-xs font-bold shadow-2xs">
            <Zap size={13} className="text-amber-500 fill-amber-500" />
            <span>TOKEN ECONOMY • START WITH 100 FREE TOKENS</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">Simple Token Economy & Plans</h2>
          <p className="text-slate-500 text-sm max-w-xl mx-auto">
            Every user gets 100 daily free starter tokens for 5 days. Upgrade or top up anytime via Razorpay Checkout.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Free Tier - 100 Tokens */}
          <div className="p-8 rounded-3xl bg-white/95 border-2 border-amber-300 shadow-md shadow-amber-500/5 space-y-6 backdrop-blur-xs relative">
            <span className="absolute -top-3 left-6 px-3 py-0.5 rounded-full text-[10px] font-extrabold bg-amber-500 text-white uppercase tracking-wider shadow-xs">
              ACTIVE TIER
            </span>
            <div>
              <h3 className="text-base font-bold text-slate-900">Free Starter</h3>
              <p className="text-xs text-slate-500">Perfect for prototyping, learning & test builds</p>
            </div>
            <div className="text-3xl font-black text-slate-900">
              ₹0 <span className="text-xs font-normal text-slate-500">/ 100 Daily Free Tokens</span>
            </div>
            <ul className="space-y-2.5 text-xs text-slate-600">
              <li className="flex items-center gap-2"><Check size={14} className="text-emerald-500" /> <strong>100 Daily Free Tokens</strong> included</li>
              <li className="flex items-center gap-2"><Check size={14} className="text-emerald-500" /> 24-Hour automatic token refill for 5 days</li>
              <li className="flex items-center gap-2"><Check size={14} className="text-emerald-500" /> 18+ Hardware Device Viewports</li>
              <li className="flex items-center gap-2"><Check size={14} className="text-emerald-500" /> Complete Flutter Dart + Express Backend Code</li>
              <li className="flex items-center gap-2"><Check size={14} className="text-emerald-500" /> Top-up packs available from ₹49 (300 tokens)</li>
            </ul>
            <div className="space-y-2 pt-2">
              <button
                onClick={() => handleStudioClick()}
                className="w-full py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-white font-extrabold text-xs shadow-md shadow-amber-300 transition-all cursor-pointer"
              >
                Launch Studio (100 Tokens)
              </button>
              <button
                onClick={onOpenTokens}
                className="w-full py-2 rounded-xl border border-slate-200 text-slate-700 hover:bg-slate-50 text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
              >
                <Zap size={13} className="text-amber-500" />
                <span>Open Token Vault</span>
              </button>
            </div>
          </div>

          {/* Pro Tier - Desktop (hidden on mobile, replaced by compact banner) */}
          <div className="hidden md:block p-8 rounded-3xl bg-indigo-600 text-white shadow-xl shadow-indigo-600/20 space-y-6 relative ring-4 ring-indigo-100">
            <span className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-0.5 rounded-full text-[10px] font-extrabold bg-amber-400 text-slate-950 uppercase tracking-wider shadow-xs">
              MOST POPULAR • RAZORPAY
            </span>
            <div>
              <h3 className="text-base font-bold text-white">Pro Builder</h3>
              <p className="text-xs text-indigo-200">For indie founders & mobile engineers</p>
            </div>
            <div className="text-3xl font-black text-white">
              ₹799 <span className="text-xs font-normal text-indigo-200">/ month</span>
            </div>
            <ul className="space-y-2.5 text-xs text-indigo-100">
              <li className="flex items-center gap-2"><Check size={14} className="text-emerald-300" /> <strong>10,000 Tokens</strong> renewed monthly</li>
              <li className="flex items-center gap-2"><Check size={14} className="text-emerald-300" /> Fast Headless Gradle APK Compilation</li>
              <li className="flex items-center gap-2"><Check size={14} className="text-emerald-300" /> 1-Click Direct GitHub Repo Push</li>
              <li className="flex items-center gap-2"><Check size={14} className="text-emerald-300" /> In-App AI Logo & Commercial Asset Studio</li>
              <li className="flex items-center gap-2"><Check size={14} className="text-emerald-300" /> Priority Gemini 2.5 Pro & Claude 3.7 Vibe</li>
            </ul>
            <div className="space-y-2 pt-2">
              <button
                onClick={onOpenTokens}
                className="w-full py-2.5 rounded-xl bg-white text-indigo-600 font-extrabold text-xs shadow-md hover:bg-slate-100 transition-colors cursor-pointer flex items-center justify-center gap-1.5"
              >
                <CreditCard size={13} />
                <span>Upgrade to Pro (Razorpay)</span>
              </button>
              <div className="text-[10px] text-center text-indigo-200 font-medium">
                UPI • RuPay • Credit/Debit Cards • NetBanking
              </div>
            </div>
          </div>

          {/* Enterprise Agency - Desktop */}
          <div className="hidden md:block p-8 rounded-3xl bg-white/95 border border-slate-200 shadow-xs space-y-6 backdrop-blur-xs relative">
            <div>
              <h3 className="text-base font-bold text-slate-900">Agency Fleet</h3>
              <p className="text-xs text-slate-500">For digital agencies, dev studios & teams</p>
            </div>
            <div className="text-3xl font-black text-slate-900">
              ₹1,999 <span className="text-xs font-normal text-slate-500">/ month</span>
            </div>
            <ul className="space-y-2.5 text-xs text-slate-600">
              <li className="flex items-center gap-2"><Check size={14} className="text-emerald-500" /> <strong>Unlimited Tokens</strong> for team members</li>
              <li className="flex items-center gap-2"><Check size={14} className="text-emerald-500" /> Dedicated Headless Build Runners</li>
              <li className="flex items-center gap-2"><Check size={14} className="text-emerald-500" /> Custom Keystore Signed Release APKs</li>
              <li className="flex items-center gap-2"><Check size={14} className="text-emerald-500" /> Google Play Store Bundle (.AAB)</li>
              <li className="flex items-center gap-2"><Check size={14} className="text-emerald-500" /> Priority 24/7 Architectural Support</li>
            </ul>
            <div className="space-y-2 pt-2">
              <Link
                to="/contact"
                className="w-full py-2.5 rounded-xl border border-slate-300 text-slate-800 font-bold text-xs hover:bg-slate-50 transition-colors cursor-pointer flex items-center justify-center gap-1.5"
              >
                <CreditCard size={13} />
                <span>Contact Sales (Agency)</span>
              </Link>
              <div className="text-[10px] text-center text-slate-400 font-medium">
                Custom invoices & GST compliant
              </div>
            </div>
          </div>

          {/* Mobile High-Converting Upgrade & ROI Banner */}
          <div className="md:hidden p-6 rounded-3xl bg-gradient-to-br from-indigo-50/80 via-purple-50/40 to-white border border-indigo-200/80 shadow-xs space-y-3.5 text-center">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-100 text-indigo-800 text-[10px] font-bold">
              <Sparkles size={11} className="text-indigo-600" />
              <span>INTERACTIVE ROI & PRO PLANS</span>
            </div>
            <div className="text-lg font-black text-slate-900">
              Looking for Pro Tokens & GitHub Push?
            </div>
            <p className="text-xs text-slate-600 leading-relaxed">
              Compare agency engineering costs vs Veyqora with our live interactive ROI calculator and unlock 10,000 monthly Pro tokens.
            </p>
            <Link
              to="/pricing"
              className="w-full py-3 px-4 rounded-2xl bg-gradient-to-r from-indigo-600 via-indigo-700 to-purple-600 text-white text-xs font-bold shadow-md shadow-indigo-600/20 flex items-center justify-center gap-2 active:scale-95 transition-all"
            >
              <span>Open Pricing & ROI Calculator</span>
              <ArrowRight size={14} />
            </Link>
          </div>
        </div>

        {/* Razorpay Trust Badge Banner */}
        <div className="mt-10 p-4 rounded-2xl bg-slate-50 border border-slate-200/80 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-600">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-xl bg-blue-50 border border-blue-200 text-blue-600 flex items-center justify-center font-black text-sm">
              ₹
            </div>
            <div>
              <strong className="text-slate-800 block">Secured by Razorpay India</strong>
              <span>Instant checkout via Google Pay, PhonePe, Paytm, BHIM UPI, Cards & NetBanking</span>
            </div>
          </div>
          <button
            onClick={onOpenTokens}
            className="px-4 py-2 rounded-xl bg-white border border-slate-200 text-indigo-600 hover:text-indigo-700 font-bold text-xs shadow-2xs hover:shadow-xs transition-all cursor-pointer whitespace-nowrap"
          >
            View Token Vault & Balance →
          </button>
        </div>
      </section>

      {/* FAQ SECTION */}
      <section id="faq" className="reveal-on-scroll py-20 px-4 sm:px-6 max-w-4xl mx-auto border-t border-slate-200/80 relative z-10">
        <div className="text-center space-y-3 mb-14">
          <span className="text-xs font-bold text-indigo-600 uppercase tracking-widest">Frequently Asked Questions</span>
          <h2 className="text-3xl font-extrabold text-slate-900">Got Questions? We Have Answers.</h2>
        </div>

        <div className="space-y-3">
          {faqs.map((faq, idx) => (
            <div 
              key={idx} 
              className="p-5 rounded-2xl bg-white/95 border border-slate-200 shadow-2xs cursor-pointer transition-all hover:border-slate-300 backdrop-blur-xs"
              onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
            >
              <div className="flex items-center justify-between">
                <h4 className="text-sm font-bold text-slate-900">{faq.q}</h4>
                <ChevronDown size={16} className={`text-slate-400 transition-transform ${openFaq === idx ? 'rotate-180' : ''}`} />
              </div>
              {openFaq === idx && (
                <p className="mt-3 text-xs text-slate-600 leading-relaxed border-t border-slate-100 pt-3">
                  {faq.a}
                </p>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* BOTTOM CTA BANNER */}
      <section className="reveal-on-scroll py-20 px-4 sm:px-6 max-w-5xl mx-auto text-center relative z-10">
        <div className="p-10 md:p-14 rounded-3xl bg-gradient-to-r from-indigo-600 via-indigo-700 to-purple-600 text-white space-y-6 shadow-2xl shadow-indigo-500/20 relative overflow-hidden border border-indigo-400/30">
          <div className="relative z-10 space-y-3">
            <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-white">
              Ready to Build Your Custom Android App?
            </h2>
            <p className="text-sm md:text-base text-indigo-100 max-w-xl mx-auto">
              Start in our AI Studio right now. No setup, no command line, and instant mobile APK testing.
            </p>
            <div className="pt-4 flex items-center justify-center">
              <button
                onClick={() => handleStudioClick()}
                className="px-8 py-4 rounded-2xl bg-white hover:bg-slate-50 text-indigo-700 hover:text-indigo-800 font-extrabold text-sm shadow-xl flex items-center gap-2 cursor-pointer transition-all active:scale-95 hover:scale-102"
              >
                <span>Launch Studio Workspace</span>
                <ArrowRight size={16} />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <Footer />
    </div>
  );
}
