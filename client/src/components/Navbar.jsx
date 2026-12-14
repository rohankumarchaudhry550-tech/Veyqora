import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { 
  Sparkles, Zap, ArrowRight, Layout, 
  Layers, Terminal, Smartphone, Home, User
} from 'lucide-react';

export default function Navbar({ 
  tokens = 100, 
  onOpenTokens, 
  user, 
  onOpenAuth,
  onLaunchStudio
}) {
  const location = useLocation();
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { label: 'Home', path: '/', icon: Home },
    { label: 'Templates', path: '/templates', badge: '55+ Apps', icon: Layers },
    { label: 'Showcase', path: '/showcase', badge: 'Live', icon: Layout },
    { label: 'Docs & Tech', path: '/docs', icon: Terminal },
    { label: 'Pricing & ROI', path: '/pricing', icon: Zap },
  ];

  const isActive = (path) => {
    if (path === '/') return location.pathname === '/';
    return location.pathname.startsWith(path);
  };

  const handleStudioLaunch = () => {
    if (onLaunchStudio) {
      onLaunchStudio();
    } else {
      navigate('/studio');
    }
  };

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-slate-200/80 bg-white/95 backdrop-blur-md shadow-2xs transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        
        {/* Brand Logo & Version Badge */}
        <div className="flex items-center gap-2.5">
          <Link to="/" className="flex items-center gap-2 group">
            <img 
              src="/veyqora-logo.png" 
              alt="Veyqora" 
              className="h-5 sm:h-5.5 object-contain filter contrast-125 transition-transform group-hover:scale-105" 
            />
            <span className="px-2 py-0.5 rounded-full text-[9px] font-extrabold bg-indigo-50 text-indigo-600 border border-indigo-100/80 group-hover:bg-indigo-100 transition-colors uppercase tracking-wider">
              2.0
            </span>
          </Link>
        </div>

        {/* Desktop Nav Links */}
        <div className="hidden md:flex items-center gap-1 sm:gap-2 lg:gap-5 text-xs font-semibold text-slate-600">
          {navLinks.map((link) => {
            const active = isActive(link.path);
            return (
              <Link
                key={link.path}
                to={link.path}
                className={`relative px-3 py-1.5 rounded-xl flex items-center gap-1.5 transition-all ${
                  active 
                    ? 'text-indigo-600 bg-indigo-50/80 font-bold' 
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100/80'
                }`}
              >
                <span>{link.label}</span>
                {link.badge && (
                  <span className={`px-1.5 py-0.2 rounded-full text-[9px] font-extrabold uppercase ${
                    active ? 'bg-indigo-200 text-indigo-800' : 'bg-slate-100 text-slate-600 border border-slate-200/60'
                  }`}>
                    {link.badge}
                  </span>
                )}
                {active && (
                  <span className="absolute bottom-0 left-2 right-2 h-0.5 bg-indigo-600 rounded-full animate-fade-in" />
                )}
              </Link>
            );
          })}
        </div>

        {/* Right Actions */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Live Token Vault Badge (Compact on mobile) */}
          <button
            type="button"
            onClick={onOpenTokens}
            className={`flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-xl border text-xs font-bold transition-all shadow-2xs hover:shadow-xs active:scale-95 cursor-pointer ${
              tokens === 0
                ? 'border-rose-300 bg-rose-50 text-rose-700 animate-pulse'
                : 'border-amber-300 bg-gradient-to-r from-amber-50 to-orange-50 hover:from-amber-100 hover:to-orange-100 text-amber-900'
            }`}
            title="Veyqora Token Vault (Click to view balance, 24h auto-refill, top-ups & subscription)"
          >
            <Zap size={13} className={tokens === 0 ? 'text-rose-500 fill-rose-500' : 'text-amber-500 fill-amber-500'} />
            <span className="font-mono text-xs sm:text-xs">{tokens}</span>
            <span className={`text-[10px] font-bold uppercase hidden sm:inline ${tokens === 0 ? 'text-rose-600' : 'text-amber-700'}`}>
              {tokens === 0 ? 'Empty' : ' Tokens'}
            </span>
          </button>

          {/* Desktop User Profile / Sign In */}
          {user ? (
            <button
              type="button"
              onClick={onOpenAuth}
              className="hidden md:flex items-center gap-2 px-3 py-1.5 rounded-xl border border-slate-200 bg-slate-50 hover:bg-slate-100 text-xs font-semibold transition-all cursor-pointer"
            >
              <img 
                src={user.avatar || `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(user.name || 'User')}`} 
                alt={user.name || 'User'} 
                className="w-5 h-5 rounded-full object-cover" 
              />
              <span className="font-medium text-slate-700">{user.name || 'Account'}</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={onOpenAuth}
              className="hidden md:inline-flex px-3 py-1.5 rounded-xl text-xs font-bold text-slate-700 hover:text-slate-900 hover:bg-slate-100 transition-colors cursor-pointer"
            >
              Sign In
            </button>
          )}

          {/* Desktop Launch Studio CTA */}
          <button
            type="button"
            onClick={handleStudioLaunch}
            className="hidden md:inline-flex px-4 py-2 rounded-xl bg-gradient-to-r from-indigo-600 via-indigo-700 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white text-xs font-bold shadow-sm shadow-indigo-300 items-center gap-2 transition-all active:scale-95 cursor-pointer"
          >
            <span>{user ? 'Open Studio' : 'Launch Studio Free'}</span>
            <ArrowRight size={14} />
          </button>

          {/* Mobile Animated Hamburger / Close Toggle Button */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden relative w-9 h-9 rounded-xl bg-slate-100 hover:bg-slate-200 active:scale-95 flex items-center justify-center text-slate-700 transition-all cursor-pointer focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
            aria-label="Toggle Mobile Navigation Menu"
            aria-expanded={mobileMenuOpen}
          >
            <div className="w-4 h-3.5 flex flex-col justify-between items-center relative">
              {/* Bar 1 */}
              <span
                className={`w-4 h-0.5 bg-slate-800 rounded-full transition-all duration-300 origin-center ${
                  mobileMenuOpen ? 'rotate-45 translate-y-[6px] bg-indigo-600' : ''
                }`}
              />
              {/* Bar 2 */}
              <span
                className={`w-4 h-0.5 bg-slate-800 rounded-full transition-all duration-200 ${
                  mobileMenuOpen ? 'opacity-0 scale-x-0' : 'opacity-100'
                }`}
              />
              {/* Bar 3 */}
              <span
                className={`w-4 h-0.5 bg-slate-800 rounded-full transition-all duration-300 origin-center ${
                  mobileMenuOpen ? '-rotate-45 -translate-y-[6px] bg-indigo-600' : ''
                }`}
              />
            </div>
          </button>
        </div>
      </div>

      {/* Animated Mobile Drawer Menu */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-300 ease-in-out border-t border-slate-200/90 bg-white/98 backdrop-blur-xl shadow-xl ${
          mobileMenuOpen ? 'max-h-[520px] opacity-100 py-3 px-4' : 'max-h-0 opacity-0 py-0 px-4 pointer-events-none'
        }`}
      >
        <div className="space-y-1">
          {navLinks.map((link) => {
            const active = isActive(link.path);
            const Icon = link.icon;
            return (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setMobileMenuOpen(false)}
                className={`flex items-center justify-between px-3.5 py-2.5 rounded-2xl text-xs sm:text-sm font-bold transition-all ${
                  active
                    ? 'text-indigo-600 bg-indigo-50/90 shadow-2xs'
                    : 'text-slate-700 hover:text-slate-900 hover:bg-slate-100/70'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  {Icon && <Icon size={16} className={active ? 'text-indigo-600' : 'text-slate-500'} />}
                  <span>{link.label}</span>
                </div>
                {link.badge && (
                  <span className={`px-2 py-0.5 rounded-full text-[9px] font-extrabold uppercase ${
                    active ? 'bg-indigo-200 text-indigo-800' : 'bg-slate-100 text-slate-600 border border-slate-200/80'
                  }`}>
                    {link.badge}
                  </span>
                )}
              </Link>
            );
          })}
        </div>

        {/* Drawer Bottom Actions */}
        <div className="pt-3 mt-3 border-t border-slate-100 space-y-2.5">
          {/* Launch Studio Full-width CTA */}
          <button
            type="button"
            onClick={() => {
              setMobileMenuOpen(false);
              handleStudioLaunch();
            }}
            className="w-full py-3 px-4 rounded-2xl bg-gradient-to-r from-indigo-600 via-indigo-700 to-purple-600 text-white text-xs font-bold shadow-md shadow-indigo-600/20 flex items-center justify-center gap-2 active:scale-95 transition-all cursor-pointer"
          >
            <span>Launch Studio Free</span>
            <ArrowRight size={14} />
          </button>

          {/* User Auth / Sign in */}
          {user ? (
            <div className="flex items-center justify-between p-2.5 rounded-2xl bg-slate-50 border border-slate-200 text-xs">
              <div className="flex items-center gap-2">
                <img 
                  src={user.avatar || `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(user.name || 'User')}`} 
                  alt={user.name || 'User'} 
                  className="w-7 h-7 rounded-full object-cover" 
                />
                <span className="font-bold text-slate-800">{user.name || 'User'}</span>
              </div>
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenAuth();
                }}
                className="text-xs font-semibold text-indigo-600 hover:underline cursor-pointer"
              >
                Account
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenAuth();
              }}
              className="w-full py-2.5 rounded-2xl border border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-800 text-xs font-bold transition-all cursor-pointer flex items-center justify-center gap-2"
            >
              <User size={13} className="text-slate-500" />
              <span>Sign In to Veyqora</span>
            </button>
          )}

          {/* Token Vault Quick Status */}
          <div className="flex items-center justify-between px-3 py-2 rounded-xl bg-amber-50/70 border border-amber-200/60 text-[11px]">
            <div className="flex items-center gap-1.5 text-amber-900 font-bold">
              <Zap size={12} className="text-amber-500 fill-amber-500" />
              <span>100 Free Starter Tokens Included</span>
            </div>
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenTokens();
              }}
              className="text-amber-800 font-bold underline cursor-pointer"
            >
              Vault
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}
