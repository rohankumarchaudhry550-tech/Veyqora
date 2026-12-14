import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Sparkles, ArrowRight, Search, Copy, Check, Filter, 
  Smartphone, Database, Server, Layers, Code2, Zap, 
  ExternalLink, ChevronRight, Activity, Flame, Shield, ArrowUpRight,
  SlidersHorizontal, Star, X, LayoutGrid, List, Play, Eye, 
  Maximize2, Power, Volume2, CheckCircle2, ChevronDown
} from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import AnimatedBackground from '../components/AnimatedBackground';
import { TEMPLATES_DATA } from '../data/templatesData';
import { generateFlutterCode, generateExpressCode, generateSqlSchema } from '../data/templateHelpers';

export default function TemplatesPage({ 
  tokens, 
  onOpenTokens, 
  user, 
  onOpenAuth, 
  onLaunchStudioWithTemplate 
}) {
  const navigate = useNavigate();

  // Filter & Search States
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('popular'); // 'popular' | 'rating' | 'speed' | 'screens'
  const [complexityFilter, setComplexityFilter] = useState('All'); // 'All' | 'Starter' | 'Production' | 'Enterprise'
  const [viewMode, setViewMode] = useState('grid'); // 'grid' | 'list'

  // Modals & Interactive Drawers
  const [copiedId, setCopiedId] = useState(null);
  const [activeDetailModal, setActiveDetailModal] = useState(null);
  const [detailTab, setDetailTab] = useState('screens'); // 'screens' | 'flutter' | 'express' | 'sqlite' | 'prompt'
  const [testDriveApp, setTestDriveApp] = useState(null);

  // In-Drawer Virtual Phone Simulation State
  const [testDriveScreen, setTestDriveScreen] = useState('home');
  const [testDriveCounter, setTestDriveCounter] = useState(2);
  const [testDrivePowerOff, setTestDrivePowerOff] = useState(false);
  const [testDriveVolume, setTestDriveVolume] = useState(75);
  const [testDriveVolumeHud, setTestDriveVolumeHud] = useState(false);
  const [testDriveToast, setTestDriveToast] = useState(null);

  const triggerTestDriveToast = (msg) => {
    setTestDriveToast(msg);
    setTimeout(() => setTestDriveToast(null), 2500);
  };

  // Categories list with item counts
  const categories = useMemo(() => {
    const list = [
      { name: 'All', icon: '✨' },
      { name: 'Food & Drink', icon: '🍔' },
      { name: 'Fintech & Web3', icon: '📈' },
      { name: 'Health & Fitness', icon: '⚡' },
      { name: 'E-Commerce', icon: '👟' },
      { name: 'Music & Audio', icon: '🎵' },
      { name: 'Travel & Booking', icon: '✈️' },
      { name: 'Productivity', icon: '📋' },
      { name: 'Social', icon: '🐾' },
      { name: 'Education', icon: '🧠' },
      { name: 'Smart Home', icon: '💡' }
    ];
    return list.map(cat => ({
      name: cat.name,
      icon: cat.icon,
      count: cat.name === 'All' 
        ? TEMPLATES_DATA.length 
        : TEMPLATES_DATA.filter(t => t.category === cat.name).length
    }));
  }, []);

  // Filtered & Sorted Templates
  const filteredTemplates = useMemo(() => {
    let result = TEMPLATES_DATA.filter(t => {
      const matchesCat = selectedCategory === 'All' || t.category === selectedCategory;
      const q = searchQuery.toLowerCase().trim();
      const matchesSearch = !q || (
        t.name.toLowerCase().includes(q) ||
        t.tagline.toLowerCase().includes(q) ||
        t.category.toLowerCase().includes(q) ||
        t.overview.toLowerCase().includes(q) ||
        t.tags.some(tag => tag.toLowerCase().includes(q))
      );
      
      let matchesComplexity = true;
      if (complexityFilter === 'Starter') matchesComplexity = t.screens.length <= 5;
      if (complexityFilter === 'Production') matchesComplexity = t.screens.length === 6;
      if (complexityFilter === 'Enterprise') matchesComplexity = t.screens.length >= 6;

      return matchesCat && matchesSearch && matchesComplexity;
    });

    if (sortBy === 'rating') {
      result.sort((a, b) => parseFloat(b.stats.rating) - parseFloat(a.stats.rating));
    } else if (sortBy === 'speed') {
      result.sort((a, b) => parseFloat(a.stats.compileSpeed) - parseFloat(b.stats.compileSpeed));
    } else if (sortBy === 'screens') {
      result.sort((a, b) => b.screens.length - a.screens.length);
    } else {
      // 'popular'
      result.sort((a, b) => parseFloat(b.stats.users) - parseFloat(a.stats.users));
    }

    return result;
  }, [selectedCategory, searchQuery, sortBy, complexityFilter]);

  const handleCopyPrompt = (template, e) => {
    if (e) e.stopPropagation();
    navigator.clipboard.writeText(template.initialPrompt);
    setCopiedId(template.id);
    setTimeout(() => setCopiedId(null), 2500);
  };

  const handleLaunch = (template) => {
    if (onLaunchStudioWithTemplate) {
      onLaunchStudioWithTemplate(template);
    } else {
      localStorage.setItem('veyqora_selected_template', JSON.stringify(template));
      navigate('/studio');
    }
  };

  const handleOpenTestDrive = (template, e) => {
    if (e) e.stopPropagation();
    setTestDriveApp(template);
    setTestDriveScreen('home');
    setTestDriveCounter(2);
    setTestDrivePowerOff(false);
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

      {/* Main Container */}
      <div className="relative z-10 pt-10 pb-16 px-4 sm:px-6 max-w-7xl mx-auto w-full space-y-8">
        
        {/* Hero Section */}
        <div className="text-center space-y-4 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold bg-indigo-50 text-indigo-700 border border-indigo-200/80 shadow-2xs">
            <Sparkles size={13} className="text-indigo-600" />
            <span>PRODUCTION APP MARKETPLACE • {TEMPLATES_DATA.length} ARCHITECTED TEMPLATES</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight">
            Curated 6-Screen <span className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">Fullstack Mobile Templates</span>
          </h1>
          <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
            Every template is fully compiled with Flutter 3.24 Material 3 widgets, Express.js REST APIs, and relational SQLite schema migrations. Test drive in-browser or launch directly in the Veyqora Studio IDE.
          </p>
        </div>

        {/* Filter, Search & Layout Bar */}
        <div className="space-y-4">
          
          {/* Top Search & Filter Controls Row */}
          <div className="flex flex-col lg:flex-row items-center justify-between gap-3 p-3 rounded-2xl bg-white border border-slate-200/90 shadow-2xs">
            
            {/* Search Input */}
            <div className="relative w-full lg:w-96">
              <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
              <input 
                type="text" 
                placeholder="Search by keyword, feature, or database table..." 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-9 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:border-indigo-500 focus:bg-white transition-all"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 cursor-pointer"
                >
                  <X size={14} />
                </button>
              )}
            </div>

            {/* Filter Dropdowns & View Mode */}
            <div className="flex flex-wrap items-center justify-between lg:justify-end gap-2.5 w-full lg:w-auto text-xs">
              
              {/* Complexity Level Filter */}
              <div className="flex items-center gap-1.5">
                <span className="text-slate-400 hidden sm:inline">Tier:</span>
                <select
                  value={complexityFilter}
                  onChange={(e) => setComplexityFilter(e.target.value)}
                  className="px-2.5 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs font-semibold text-slate-700 focus:outline-none focus:border-indigo-500 cursor-pointer"
                >
                  <option value="All">All Tiers</option>
                  <option value="Starter">Starter (≤ 5 Screens)</option>
                  <option value="Production">Production (6 Screens)</option>
                  <option value="Enterprise">Enterprise (Fullstack)</option>
                </select>
              </div>

              {/* Sort Dropdown */}
              <div className="flex items-center gap-1.5">
                <span className="text-slate-400 hidden sm:inline">Sort:</span>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="px-2.5 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs font-semibold text-slate-700 focus:outline-none focus:border-indigo-500 cursor-pointer"
                >
                  <option value="popular">Most Popular</option>
                  <option value="rating">Highest Rated</option>
                  <option value="speed">Fastest Compile</option>
                  <option value="screens">Most Screens</option>
                </select>
              </div>

              {/* View Mode Toggle */}
              <div className="flex items-center p-0.5 rounded-xl bg-slate-100 border border-slate-200">
                <button
                  onClick={() => setViewMode('grid')}
                  className={`p-1.5 rounded-lg transition-all cursor-pointer ${
                    viewMode === 'grid' ? 'bg-white text-indigo-600 shadow-2xs font-bold' : 'text-slate-500 hover:text-slate-800'
                  }`}
                  title="Grid View"
                >
                  <LayoutGrid size={15} />
                </button>
                <button
                  onClick={() => setViewMode('list')}
                  className={`p-1.5 rounded-lg transition-all cursor-pointer ${
                    viewMode === 'list' ? 'bg-white text-indigo-600 shadow-2xs font-bold' : 'text-slate-500 hover:text-slate-800'
                  }`}
                  title="Detailed List View"
                >
                  <List size={15} />
                </button>
              </div>

              {/* Counter */}
              <span className="text-slate-500 font-medium pl-2 hidden xl:inline">
                <strong className="text-slate-900 font-bold">{filteredTemplates.length}</strong> / {TEMPLATES_DATA.length}
              </span>
            </div>
          </div>

          {/* Category Filter Pills */}
          <div className="flex flex-wrap items-center gap-2 pt-1 no-scrollbar">
            {categories.map(cat => (
              <button
                key={cat.name}
                onClick={() => setSelectedCategory(cat.name)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all cursor-pointer flex items-center gap-1.5 ${
                  selectedCategory === cat.name 
                    ? 'bg-indigo-600 text-white shadow-xs font-bold' 
                    : 'bg-white text-slate-600 hover:text-slate-900 hover:bg-slate-100 border border-slate-200/80'
                }`}
              >
                <span className="text-sm">{cat.icon}</span>
                <span>{cat.name}</span>
                <span className={`px-1.5 py-0.2 rounded-full text-[10px] font-bold ${
                  selectedCategory === cat.name ? 'bg-indigo-700/80 text-white' : 'bg-slate-100 text-slate-500'
                }`}>
                  {cat.count}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Empty State */}
        {filteredTemplates.length === 0 && (
          <div className="py-16 text-center space-y-3 bg-white border border-slate-200 rounded-3xl p-8">
            <span className="text-4xl">🔍</span>
            <h3 className="text-base font-bold text-slate-800">No matching templates found</h3>
            <p className="text-xs text-slate-500 max-w-sm mx-auto">
              We couldn't find any application matching "{searchQuery}". Try selecting another category or resetting filters.
            </p>
            <button
              onClick={() => { setSearchQuery(''); setSelectedCategory('All'); setComplexityFilter('All'); }}
              className="mt-2 px-4 py-2 rounded-xl bg-indigo-50 text-indigo-600 hover:bg-indigo-100 text-xs font-bold transition-colors cursor-pointer"
            >
              Reset All Filters
            </button>
          </div>
        )}

        {/* 1. GRID VIEW MODE (Visually Rich App Mockup Cards) */}
        {viewMode === 'grid' && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredTemplates.map(template => (
              <div 
                key={template.id}
                className="group rounded-3xl bg-white border border-slate-200/90 hover:border-indigo-400 flex flex-col justify-between transition-all duration-300 hover:shadow-xl hover:shadow-indigo-500/5 hover:-translate-y-1 overflow-hidden"
              >
                {/* Visual Mobile Screen Mockup Header */}
                <div 
                  className="relative p-5 border-b border-slate-100 overflow-hidden cursor-pointer"
                  style={{
                    background: `linear-gradient(135deg, ${template.accentColor}12 0%, ${template.accentColor}04 100%)`
                  }}
                  onClick={() => handleOpenTestDrive(template)}
                >
                  {/* Stylized Mini Phone Canvas */}
                  <div className="w-full h-36 rounded-2xl bg-white border border-slate-200/80 shadow-xs p-3 flex flex-col justify-between relative group-hover:shadow-md transition-shadow">
                    
                    {/* Mini Status Bar */}
                    <div className="flex items-center justify-between text-[9px] font-bold text-slate-400">
                      <span>9:41</span>
                      <div className="w-14 h-2.5 rounded-full bg-slate-900 mx-auto" />
                      <span>5G 100%</span>
                    </div>

                    {/* Mini App Header */}
                    <div className="flex items-center justify-between pt-1">
                      <div className="flex items-center gap-1.5">
                        <span className="text-base">{template.icon}</span>
                        <div>
                          <div className="text-[11px] font-bold text-slate-900 leading-tight truncate max-w-[140px]">{template.name}</div>
                          <div className="text-[9px] text-slate-500 truncate max-w-[120px]">{template.category}</div>
                        </div>
                      </div>
                      <span className="px-2 py-0.5 rounded-full text-[9px] font-bold bg-indigo-50 text-indigo-700 border border-indigo-100">
                        {template.badge}
                      </span>
                    </div>

                    {/* Mini Content Mockup Item */}
                    <div className="p-2 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-between">
                      <div className="text-[10px] font-semibold text-slate-700 truncate max-w-[150px]">
                        {template.tagline}
                      </div>
                      <span 
                        className="px-2 py-0.5 rounded-md text-[9px] font-bold text-white shrink-0"
                        style={{ backgroundColor: template.accentColor }}
                      >
                        Action
                      </span>
                    </div>

                    {/* Mini Bottom Nav Bar */}
                    <div className="flex items-center justify-around pt-1 text-[8px] font-bold text-slate-400 border-t border-slate-100">
                      <span className="text-indigo-600 font-extrabold">Home</span>
                      <span>Catalog</span>
                      <span>Cart</span>
                      <span>Profile</span>
                    </div>
                  </div>

                  {/* Hover Quick Action Overlay */}
                  <div className="absolute inset-0 bg-indigo-900/10 backdrop-blur-2xs opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                    <button
                      onClick={(e) => handleOpenTestDrive(template, e)}
                      className="py-2 px-4 rounded-xl bg-white text-indigo-600 font-bold text-xs shadow-md flex items-center gap-1.5 hover:scale-105 transition-transform"
                    >
                      <Play size={12} className="fill-indigo-600" />
                      <span>Live 3D Test Drive</span>
                    </button>
                  </div>
                </div>

                {/* Card Information Body */}
                <div className="p-6 space-y-4 flex-1 flex flex-col justify-between">
                  <div className="space-y-3">
                    
                    {/* Header Row: Title & Rating */}
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h3 className="text-base font-bold text-slate-900 group-hover:text-indigo-600 transition-colors">
                          {template.name}
                        </h3>
                        <p className="text-xs text-slate-500 mt-0.5 line-clamp-2 leading-relaxed">
                          {template.tagline}
                        </p>
                      </div>
                      <span className="flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-bold bg-amber-50 text-amber-800 border border-amber-200/80 shrink-0">
                        <Star size={11} className="fill-amber-400 text-amber-500" />
                        <span>{template.stats.rating}</span>
                      </span>
                    </div>

                    {/* Architecture Highlights Pill Box */}
                    <div className="p-3.5 rounded-2xl bg-slate-50/90 border border-slate-200/80 space-y-2 text-xs">
                      <div className="flex items-center justify-between text-slate-600 text-[11px] font-semibold">
                        <span className="flex items-center gap-1.5">
                          <Smartphone size={13} className="text-indigo-600" />
                          <span>{template.screens.length} Screens</span>
                        </span>
                        <span className="flex items-center gap-1.5">
                          <Server size={13} className="text-emerald-600" />
                          <span>{template.endpoints.length} REST APIs</span>
                        </span>
                        <span className="flex items-center gap-1.5">
                          <Database size={13} className="text-amber-600" />
                          <span>{template.dbTables.length} Tables</span>
                        </span>
                      </div>

                      {/* Screen Navigation Progression */}
                      <div className="flex flex-wrap gap-1 pt-1">
                        {template.screens.slice(0, 3).map(screen => (
                          <span key={screen} className="px-2 py-0.5 rounded-md bg-white border border-slate-200/80 text-[10px] text-slate-700 font-mono">
                            {screen}
                          </span>
                        ))}
                        {template.screens.length > 3 && (
                          <span className="px-1.5 py-0.5 rounded-md bg-indigo-50 border border-indigo-100 text-[10px] text-indigo-700 font-bold">
                            +{template.screens.length - 3} more
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Tags */}
                    <div className="flex flex-wrap gap-1 text-[10px]">
                      {template.tags.slice(0, 3).map(tag => (
                        <span key={tag} className="text-slate-400 font-medium">
                          #{tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Card Bottom Action Bar */}
                  <div className="pt-4 border-t border-slate-100 flex items-center gap-2">
                    <button
                      onClick={() => handleLaunch(template)}
                      className="flex-1 py-2.5 px-4 rounded-xl bg-gradient-to-r from-indigo-600 via-indigo-700 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white text-xs font-bold flex items-center justify-center gap-2 shadow-xs transition-all active:scale-95 cursor-pointer"
                    >
                      <span>Launch in Studio</span>
                      <ArrowRight size={14} />
                    </button>

                    <button
                      onClick={(e) => handleOpenTestDrive(template, e)}
                      className="p-2.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-600 hover:text-indigo-600 text-xs transition-colors cursor-pointer"
                      title="Live 3D Test Drive Phone"
                    >
                      <Smartphone size={14} />
                    </button>

                    <button
                      onClick={() => {
                        setActiveDetailModal(template);
                        setDetailTab('screens');
                      }}
                      className="p-2.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-600 hover:text-indigo-600 text-xs transition-colors cursor-pointer"
                      title="Inspect Code, APIs & Database"
                    >
                      <Code2 size={14} />
                    </button>

                    <button
                      onClick={(e) => handleCopyPrompt(template, e)}
                      className="p-2.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-600 hover:text-slate-900 text-xs transition-colors cursor-pointer"
                      title="Copy Natural Language Prompt"
                    >
                      {copiedId === template.id ? <Check size={14} className="text-emerald-600" /> : <Copy size={14} />}
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* 2. DETAILED LIST VIEW MODE */}
        {viewMode === 'list' && (
          <div className="space-y-4">
            {filteredTemplates.map(template => (
              <div 
                key={template.id}
                className="group rounded-2xl bg-white border border-slate-200/90 hover:border-indigo-400 p-5 flex flex-col md:flex-row items-center justify-between gap-5 transition-all shadow-2xs hover:shadow-md"
              >
                {/* Left: Icon, Name & Tagline */}
                <div className="flex items-center gap-4 w-full md:w-1/3">
                  <div className="w-12 h-12 rounded-2xl bg-slate-50 border border-slate-100 flex items-center justify-center text-2xl shrink-0 group-hover:scale-105 transition-transform">
                    {template.icon}
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="text-sm font-bold text-slate-900 group-hover:text-indigo-600 transition-colors">
                        {template.name}
                      </h3>
                      <span className="px-2 py-0.5 rounded-full text-[9px] font-bold bg-slate-100 text-slate-700">
                        {template.badge}
                      </span>
                    </div>
                    <p className="text-xs text-slate-500 mt-0.5 line-clamp-1">{template.tagline}</p>
                  </div>
                </div>

                {/* Middle: Architecture Specs & Flow */}
                <div className="w-full md:w-1/3 space-y-1.5 text-xs">
                  <div className="flex items-center gap-3 text-slate-500 text-[11px] font-semibold">
                    <span>{template.screens.length} Screens</span>
                    <span>•</span>
                    <span>{template.endpoints.length} APIs</span>
                    <span>•</span>
                    <span>{template.dbTables.length} Tables</span>
                    <span>•</span>
                    <span className="text-amber-600 font-bold">★ {template.stats.rating}</span>
                  </div>
                  <div className="flex flex-wrap gap-1">
                    {template.screens.slice(0, 4).map(s => (
                      <span key={s} className="px-2 py-0.5 rounded-md bg-slate-50 border border-slate-200 text-[10px] text-slate-700 font-mono">
                        {s}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Right: Actions */}
                <div className="flex items-center gap-2 w-full md:w-auto justify-end">
                  <button
                    onClick={() => handleOpenTestDrive(template)}
                    className="py-2 px-3 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-700 text-xs font-semibold flex items-center gap-1.5 cursor-pointer"
                  >
                    <Smartphone size={13} className="text-indigo-600" />
                    <span>Test Drive</span>
                  </button>

                  <button
                    onClick={() => {
                      setActiveDetailModal(template);
                      setDetailTab('screens');
                    }}
                    className="py-2 px-3 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-700 text-xs font-semibold flex items-center gap-1.5 cursor-pointer"
                  >
                    <Code2 size={13} />
                    <span>Specs</span>
                  </button>

                  <button
                    onClick={() => handleLaunch(template)}
                    className="py-2 px-4 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold flex items-center gap-1.5 cursor-pointer shadow-xs"
                  >
                    <span>Launch</span>
                    <ArrowRight size={13} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* 3. IN-PAGE LIVE 3D TEST DRIVE DRAWER / MODAL */}
      {testDriveApp && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-xs p-4 animate-fade-in">
          <div className="max-w-4xl w-full bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 shadow-2xl relative flex flex-col lg:flex-row items-center gap-8 text-slate-800">
            
            {/* Close Button */}
            <button 
              onClick={() => setTestDriveApp(null)}
              className="absolute right-5 top-5 w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-slate-600 cursor-pointer text-xs"
            >
              ✕
            </button>

            {/* Left: Test Drive Controller & Architecture Context */}
            <div className="w-full lg:w-1/2 space-y-5">
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <span className="text-3xl">{testDriveApp.icon}</span>
                  <div>
                    <h3 className="text-lg font-bold text-slate-900">{testDriveApp.name}</h3>
                    <p className="text-xs text-slate-500">{testDriveApp.category} • In-Browser Live Simulation</p>
                  </div>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed bg-slate-50 p-3 rounded-xl border border-slate-200/80">
                  {testDriveApp.tagline}
                </p>
              </div>

              {/* Virtual Screen Navigation Selector */}
              <div className="space-y-2">
                <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">Switch Virtual Screen</span>
                <div className="grid grid-cols-2 gap-2">
                  {testDriveApp.screens.map((screen, idx) => (
                    <button
                      key={screen}
                      onClick={() => {
                        setTestDriveScreen(screen.toLowerCase().replace(/\s+/g, '-'));
                        triggerTestDriveToast(`Navigated to ${screen}`);
                      }}
                      className={`p-2.5 rounded-xl text-xs font-semibold border text-left transition-all cursor-pointer truncate ${
                        testDriveScreen === screen.toLowerCase().replace(/\s+/g, '-')
                          ? 'bg-indigo-50 border-indigo-600 text-indigo-900 font-bold'
                          : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
                      }`}
                    >
                      {idx + 1}. {screen}
                    </button>
                  ))}
                </div>
              </div>

              {/* Hardware Guide */}
              <div className="p-3 rounded-xl bg-amber-50 border border-amber-200/80 text-[11px] text-amber-900 flex items-center gap-2">
                <Zap size={14} className="text-amber-600 shrink-0" />
                <span>
                  Tip: Click the phone's <strong>Power Button</strong> (right side) to turn OLED screen off/on, or <strong>Volume Rockers</strong> to adjust sound HUD!
                </span>
              </div>

              {/* Action Buttons */}
              <div className="pt-2 flex items-center gap-3">
                <button
                  onClick={() => {
                    const t = testDriveApp;
                    setTestDriveApp(null);
                    handleLaunch(t);
                  }}
                  className="flex-1 py-3 px-5 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white text-xs font-bold flex items-center justify-center gap-2 shadow-xs transition-all active:scale-95 cursor-pointer"
                >
                  <span>Launch in Studio IDE</span>
                  <ArrowRight size={14} />
                </button>
                <button
                  onClick={() => setTestDriveApp(null)}
                  className="py-3 px-4 rounded-xl border border-slate-200 hover:bg-slate-100 text-slate-600 text-xs font-semibold cursor-pointer"
                >
                  Close
                </button>
              </div>
            </div>

            {/* Right: Interactive Phone Simulator Canvas */}
            <div className="w-full lg:w-1/2 flex justify-center items-center">
              <div className="relative">
                
                {/* Hardware Volume Up */}
                <button
                  onClick={() => {
                    setTestDriveVolume(v => Math.min(100, v + 10));
                    setTestDriveVolumeHud(true);
                    setTimeout(() => setTestDriveVolumeHud(false), 1500);
                  }}
                  className="absolute -left-3 top-20 w-1.5 h-10 bg-slate-400 hover:bg-indigo-600 rounded-l-md cursor-pointer z-30"
                  title="Volume Up"
                />
                {/* Hardware Volume Down */}
                <button
                  onClick={() => {
                    setTestDriveVolume(v => Math.max(0, v - 10));
                    setTestDriveVolumeHud(true);
                    setTimeout(() => setTestDriveVolumeHud(false), 1500);
                  }}
                  className="absolute -left-3 top-34 w-1.5 h-10 bg-slate-400 hover:bg-indigo-600 rounded-l-md cursor-pointer z-30"
                  title="Volume Down"
                />
                {/* Hardware Power Button */}
                <button
                  onClick={() => {
                    setTestDrivePowerOff(!testDrivePowerOff);
                    triggerTestDriveToast(testDrivePowerOff ? 'Display Turned On' : 'Display Turned Off');
                  }}
                  className="absolute -right-3 top-24 w-1.5 h-12 bg-slate-400 hover:bg-rose-500 rounded-r-md cursor-pointer z-30"
                  title="Power Button"
                />

                {/* Phone Body */}
                <div className="w-[280px] h-[540px] rounded-[44px] bg-slate-900 p-3 border-4 border-slate-300 shadow-xl relative flex flex-col overflow-hidden select-none">
                  
                  {/* Dynamic Island */}
                  <div className="absolute top-4 left-1/2 -translate-x-1/2 w-20 h-4 rounded-full bg-black border border-slate-800 z-40 flex items-center justify-between px-2">
                    <div className="w-2 h-2 rounded-full bg-slate-800" />
                    <div className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                  </div>

                  {/* Volume HUD */}
                  {testDriveVolumeHud && (
                    <div className="absolute left-4 top-16 z-50 bg-black/90 border border-slate-700 rounded-xl px-2 py-1 flex items-center gap-1.5 text-white animate-fade-in shadow-lg">
                      <Volume2 size={11} className="text-indigo-400" />
                      <div className="w-12 h-1 bg-slate-800 rounded-full overflow-hidden">
                        <div className="h-full bg-indigo-500" style={{ width: `${testDriveVolume}%` }} />
                      </div>
                      <span className="text-[8px] font-mono">{testDriveVolume}%</span>
                    </div>
                  )}

                  {/* Toast Notification */}
                  {testDriveToast && (
                    <div className="absolute top-10 left-1/2 -translate-x-1/2 z-50 bg-indigo-600 text-white text-[9px] font-bold px-2.5 py-1 rounded-full shadow-md animate-fade-in whitespace-nowrap">
                      {testDriveToast}
                    </div>
                  )}

                  {/* OLED Screen Content */}
                  {testDrivePowerOff ? (
                    <div 
                      onClick={() => {
                        setTestDrivePowerOff(false);
                        triggerTestDriveToast('Tap to wake');
                      }}
                      className="w-full h-full bg-black rounded-[32px] flex flex-col items-center justify-center text-center p-4 cursor-pointer"
                    >
                      <Power size={20} className="text-slate-800 animate-pulse" />
                      <span className="text-[10px] text-slate-700 mt-1 font-bold">Display Off</span>
                      <span className="text-[8px] text-slate-800">Tap to wake</span>
                    </div>
                  ) : (
                    <div className="w-full h-full bg-slate-900 rounded-[32px] flex flex-col overflow-hidden text-slate-100">
                      
                      {/* Status bar */}
                      <div className="pt-2 px-5 pb-1 flex items-center justify-between text-[9px] font-bold text-slate-400 shrink-0">
                        <span>9:41</span>
                        <span>5G 🔋</span>
                      </div>

                      {/* Header */}
                      <div className="px-3.5 py-2.5 border-b border-slate-800 flex items-center justify-between bg-slate-950/50">
                        <div className="flex items-center gap-1.5">
                          <span className="text-base">{testDriveApp.icon}</span>
                          <div>
                            <div className="text-[11px] font-bold text-white leading-tight truncate max-w-[120px]">{testDriveApp.name}</div>
                            <div className="text-[8px] text-slate-400">{testDriveApp.category}</div>
                          </div>
                        </div>
                        <button 
                          onClick={() => {
                            setTestDriveCounter(c => c + 1);
                            triggerTestDriveToast('Action Triggered');
                          }}
                          className="px-2 py-0.5 rounded-lg bg-indigo-600/40 text-indigo-300 text-[9px] font-bold cursor-pointer"
                        >
                          Cart ({testDriveCounter})
                        </button>
                      </div>

                      {/* Screen Content Feed */}
                      <div className="flex-1 p-2.5 overflow-y-auto space-y-2 scrollbar-none">
                        <div className="p-2.5 rounded-2xl bg-gradient-to-br from-indigo-950/80 to-slate-950 border border-indigo-900/40 space-y-1">
                          <span className="px-1.5 py-0.2 rounded-md bg-indigo-500/20 text-indigo-300 text-[8px] font-bold">
                            {testDriveApp.badge}
                          </span>
                          <div className="text-[10px] font-bold text-white">{testDriveApp.tagline}</div>
                          <button
                            onClick={() => {
                              setTestDriveCounter(c => c + 1);
                              triggerTestDriveToast('Triggered Primary Flow');
                            }}
                            className="mt-1 w-full py-1 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-[9px] font-bold cursor-pointer"
                          >
                            Execute Action
                          </button>
                        </div>

                        {/* Sample Interactive Items */}
                        <div className="text-[9px] font-bold text-slate-400 uppercase pt-1">Active Endpoints &amp; Data</div>
                        {testDriveApp.endpoints.map(ep => (
                          <div key={ep.path} className="p-2 rounded-xl bg-slate-950/80 border border-slate-800 flex items-center justify-between text-[9px]">
                            <span className="text-emerald-400 font-mono font-bold">{ep.method}</span>
                            <span className="text-slate-300 font-mono truncate max-w-[120px]">{ep.path}</span>
                            <button
                              onClick={() => triggerTestDriveToast(`Called ${ep.method} 200 OK`)}
                              className="px-1.5 py-0.5 rounded bg-slate-800 text-slate-300 hover:text-white cursor-pointer"
                            >
                              Test
                            </button>
                          </div>
                        ))}
                      </div>

                      {/* Bottom Nav Bar */}
                      <div className="px-4 py-2 border-t border-slate-800 flex items-center justify-between text-[9px] font-bold text-slate-500 bg-slate-950">
                        <span className="text-indigo-400">Home</span>
                        <span>Feed</span>
                        <span>Orders</span>
                        <span>Profile</span>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 4. COMPREHENSIVE ARCHITECTURE & CODE INSPECTOR MODAL */}
      {activeDetailModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-xs p-4 animate-fade-in">
          <div className="max-w-3xl w-full bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 space-y-6 shadow-2xl text-slate-800 max-h-[90vh] flex flex-col">
            
            {/* Header */}
            <div className="flex items-center justify-between border-b border-slate-100 pb-4 shrink-0">
              <div className="flex items-center gap-3">
                <span className="text-3xl">{activeDetailModal.icon}</span>
                <div>
                  <h3 className="text-lg font-bold text-slate-900">{activeDetailModal.name}</h3>
                  <p className="text-xs text-slate-500">{activeDetailModal.category} • Fullstack Architecture &amp; Code Inspector</p>
                </div>
              </div>
              <button 
                onClick={() => setActiveDetailModal(null)}
                className="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-slate-600 cursor-pointer text-xs"
              >
                ✕
              </button>
            </div>

            {/* Navigation Tabs */}
            <div className="flex flex-wrap items-center gap-1.5 border-b border-slate-200 pb-2 shrink-0 no-scrollbar">
              <button
                onClick={() => setDetailTab('screens')}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
                  detailTab === 'screens' ? 'bg-indigo-600 text-white shadow-2xs' : 'text-slate-600 hover:bg-slate-100'
                }`}
              >
                <Smartphone size={13} />
                <span>UI &amp; Screen Flow ({activeDetailModal.screens.length})</span>
              </button>

              <button
                onClick={() => setDetailTab('flutter')}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
                  detailTab === 'flutter' ? 'bg-indigo-600 text-white shadow-2xs' : 'text-slate-600 hover:bg-slate-100'
                }`}
              >
                <Code2 size={13} />
                <span>Flutter 3.24 Dart</span>
              </button>

              <button
                onClick={() => setDetailTab('express')}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
                  detailTab === 'express' ? 'bg-indigo-600 text-white shadow-2xs' : 'text-slate-600 hover:bg-slate-100'
                }`}
              >
                <Server size={13} />
                <span>Express REST APIs</span>
              </button>

              <button
                onClick={() => setDetailTab('sqlite')}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
                  detailTab === 'sqlite' ? 'bg-indigo-600 text-white shadow-2xs' : 'text-slate-600 hover:bg-slate-100'
                }`}
              >
                <Database size={13} />
                <span>SQLite3 Schema</span>
              </button>

              <button
                onClick={() => setDetailTab('prompt')}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
                  detailTab === 'prompt' ? 'bg-indigo-600 text-white shadow-2xs' : 'text-slate-600 hover:bg-slate-100'
                }`}
              >
                <Sparkles size={13} />
                <span>AI Prompt</span>
              </button>
            </div>

            {/* Tab 1: UI & Screen Flow */}
            {detailTab === 'screens' && (
              <div className="space-y-4 overflow-y-auto flex-1 pr-1">
                <p className="text-xs text-slate-600 leading-relaxed bg-slate-50 p-3.5 rounded-2xl border border-slate-200/80">
                  {activeDetailModal.overview}
                </p>

                <div className="space-y-2">
                  <span className="text-xs font-bold text-slate-900 uppercase tracking-wider">Screen Navigation Sequence</span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {activeDetailModal.screens.map((screen, idx) => (
                      <div key={screen} className="p-3 rounded-2xl bg-slate-50 border border-slate-200 flex items-center gap-3">
                        <div className="w-7 h-7 rounded-xl bg-indigo-100 text-indigo-700 font-bold flex items-center justify-center text-xs">
                          {idx + 1}
                        </div>
                        <div>
                          <div className="text-xs font-bold text-slate-900">{screen}</div>
                          <div className="text-[10px] text-slate-500">Route: /{screen.toLowerCase().replace(/\s+/g, '-')}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="space-y-2 pt-2">
                  <span className="text-xs font-bold text-slate-900 uppercase tracking-wider">Capabilities &amp; Tech Stack</span>
                  <div className="flex flex-wrap gap-1.5">
                    {activeDetailModal.tags.map(tag => (
                      <span key={tag} className="px-3 py-1 rounded-xl bg-indigo-50 border border-indigo-200 text-indigo-800 text-xs font-medium">
                        ✓ {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Tab 2: Flutter Dart Code */}
            {detailTab === 'flutter' && (
              <div className="space-y-2 overflow-y-auto flex-1 pr-1">
                <div className="flex items-center justify-between text-xs text-slate-500 pb-1">
                  <span>lib/main.dart • Production Material 3 Architecture</span>
                  <button
                    onClick={() => {
                      navigator.clipboard.writeText(generateFlutterCode(activeDetailModal));
                      setCopiedId('code_dart');
                      setTimeout(() => setCopiedId(null), 2000);
                    }}
                    className="hover:text-indigo-600 flex items-center gap-1 cursor-pointer font-bold"
                  >
                    {copiedId === 'code_dart' ? <Check size={13} className="text-emerald-600" /> : <Copy size={13} />}
                    <span>{copiedId === 'code_dart' ? 'Copied' : 'Copy Dart Code'}</span>
                  </button>
                </div>
                <pre className="p-4 rounded-2xl bg-slate-900 text-slate-200 font-mono text-xs overflow-x-auto leading-relaxed max-h-96 scrollbar-thin">
                  {generateFlutterCode(activeDetailModal)}
                </pre>
              </div>
            )}

            {/* Tab 3: Express REST APIs */}
            {detailTab === 'express' && (
              <div className="space-y-2 overflow-y-auto flex-1 pr-1">
                <div className="flex items-center justify-between text-xs text-slate-500 pb-1">
                  <span>server/routes/{activeDetailModal.slug}.js • REST Controller</span>
                  <button
                    onClick={() => {
                      navigator.clipboard.writeText(generateExpressCode(activeDetailModal));
                      setCopiedId('code_express');
                      setTimeout(() => setCopiedId(null), 2000);
                    }}
                    className="hover:text-indigo-600 flex items-center gap-1 cursor-pointer font-bold"
                  >
                    {copiedId === 'code_express' ? <Check size={13} className="text-emerald-600" /> : <Copy size={13} />}
                    <span>{copiedId === 'code_express' ? 'Copied' : 'Copy Express Code'}</span>
                  </button>
                </div>
                <pre className="p-4 rounded-2xl bg-slate-900 text-slate-200 font-mono text-xs overflow-x-auto leading-relaxed max-h-96 scrollbar-thin">
                  {generateExpressCode(activeDetailModal)}
                </pre>
              </div>
            )}

            {/* Tab 4: SQLite Database Schema */}
            {detailTab === 'sqlite' && (
              <div className="space-y-2 overflow-y-auto flex-1 pr-1">
                <div className="flex items-center justify-between text-xs text-slate-500 pb-1">
                  <span>database/migrations/{activeDetailModal.slug}_schema.sql • Relational DDL</span>
                  <button
                    onClick={() => {
                      navigator.clipboard.writeText(generateSqlSchema(activeDetailModal));
                      setCopiedId('code_sql');
                      setTimeout(() => setCopiedId(null), 2000);
                    }}
                    className="hover:text-indigo-600 flex items-center gap-1 cursor-pointer font-bold"
                  >
                    {copiedId === 'code_sql' ? <Check size={13} className="text-emerald-600" /> : <Copy size={13} />}
                    <span>{copiedId === 'code_sql' ? 'Copied' : 'Copy SQL Schema'}</span>
                  </button>
                </div>
                <pre className="p-4 rounded-2xl bg-slate-900 text-slate-200 font-mono text-xs overflow-x-auto leading-relaxed max-h-96 scrollbar-thin">
                  {generateSqlSchema(activeDetailModal)}
                </pre>
              </div>
            )}

            {/* Tab 5: AI Prompt */}
            {detailTab === 'prompt' && (
              <div className="space-y-3 overflow-y-auto flex-1 pr-1">
                <div className="text-xs text-slate-500">
                  This natural language specification prompt can be pasted into the Studio Copilot to synthesize this exact fullstack codebase:
                </div>
                <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 text-xs text-slate-800 leading-relaxed font-mono">
                  {activeDetailModal.initialPrompt}
                </div>
                <button
                  onClick={() => handleCopyPrompt(activeDetailModal)}
                  className="px-4 py-2 rounded-xl bg-indigo-50 text-indigo-700 hover:bg-indigo-100 text-xs font-bold flex items-center gap-2 cursor-pointer transition-colors"
                >
                  {copiedId === activeDetailModal.id ? <Check size={14} className="text-emerald-600" /> : <Copy size={14} />}
                  <span>{copiedId === activeDetailModal.id ? 'Prompt Copied to Clipboard!' : 'Copy AI Synthesis Prompt'}</span>
                </button>
              </div>
            )}

            {/* Modal Bottom CTA */}
            <div className="pt-4 border-t border-slate-100 flex items-center justify-between shrink-0">
              <button
                onClick={() => {
                  const t = activeDetailModal;
                  setActiveDetailModal(null);
                  handleOpenTestDrive(t);
                }}
                className="px-4 py-2 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-700 text-xs font-semibold flex items-center gap-1.5 cursor-pointer"
              >
                <Smartphone size={13} className="text-indigo-600" />
                <span>Live 3D Test Drive</span>
              </button>

              <div className="flex items-center gap-3">
                <button
                  onClick={() => setActiveDetailModal(null)}
                  className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-500 hover:text-slate-800 cursor-pointer"
                >
                  Close
                </button>
                <button
                  onClick={() => {
                    const t = activeDetailModal;
                    setActiveDetailModal(null);
                    handleLaunch(t);
                  }}
                  className="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold flex items-center gap-2 cursor-pointer shadow-xs"
                >
                  <span>Launch in Studio IDE</span>
                  <ArrowRight size={14} />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Footer */}
      <Footer />
    </div>
  );
}
