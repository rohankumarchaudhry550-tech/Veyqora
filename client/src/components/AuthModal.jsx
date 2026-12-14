import React, { useState, useEffect } from 'react';
import { 
  X, Check, LogOut, User, Mail, ShieldCheck, Zap, 
  Key, Lock, Sparkles, ExternalLink, RefreshCw, AlertCircle, 
  Unlink, CheckCircle2, ArrowRight, Flame, Settings, HelpCircle
} from 'lucide-react';
import GithubIcon from './GithubIcon';
import { 
  signInWithGoogleFirebase, 
  signInWithGithubFirebase, 
  isFirebaseConfigured, 
  getStoredFirebaseConfig, 
  saveStoredFirebaseConfig 
} from '../firebase';
import { setAuthToken, apiFetch } from '../utils/api';

// Helper to auto-parse pasted Firebase config snippet or JSON
function parseFirebaseConfigSnippet(rawText) {
  if (!rawText || !rawText.trim()) return null;
  const trimmed = rawText.trim();
  try {
    const json = JSON.parse(trimmed);
    if (json.apiKey && json.authDomain) return json;
  } catch (e) {}

  const extract = (key) => {
    const match = trimmed.match(new RegExp(`${key}["']?\\s*:\\s*["']([^"']+)["']`));
    return match ? match[1].trim() : '';
  };

  const apiKey = extract('apiKey');
  const authDomain = extract('authDomain');
  const projectId = extract('projectId');
  const appId = extract('appId');

  if (apiKey && authDomain) {
    return {
      apiKey,
      authDomain,
      projectId: projectId || authDomain.split('.')[0],
      storageBucket: extract('storageBucket'),
      messagingSenderId: extract('messagingSenderId'),
      appId: appId || ''
    };
  }

  return null;
}

export default function AuthModal({ isOpen, onClose, user, onLogin, onLogout }) {
  // Views: 'main' | 'firebase_setup' | 'manual_input' | 'profile'
  const [view, setView] = useState('main');
  const [loading, setLoading] = useState(false);
  const [loadingAction, setLoadingAction] = useState(null); // 'google' | 'github' | 'email'
  const [errorMsg, setErrorMsg] = useState(null);
  const [successMsg, setSuccessMsg] = useState(null);

  // Firebase status
  const [hasFirebase, setHasFirebase] = useState(() => isFirebaseConfigured());
  const [rawFirebaseInput, setRawFirebaseInput] = useState('');

  // Active Device User Identity (only populated on localhost dev environments)
  const [deviceIdentity, setDeviceIdentity] = useState(null);

  // Email & Password Auth State
  const [emailAuthMode, setEmailAuthMode] = useState('login'); // 'login' | 'register'
  const [customEmail, setCustomEmail] = useState('');
  const [customName, setCustomName] = useState('');
  const [customPassword, setCustomPassword] = useState('');

  // Fetch device identity on mount/open (localhost only)
  useEffect(() => {
    if (isOpen) {
      setView(user ? 'profile' : 'main');
      setErrorMsg(null);
      setSuccessMsg(null);
      setLoading(false);
      setLoadingAction(null);
      setHasFirebase(isFirebaseConfigured());

      fetch('/api/auth/device-identity')
        .then(r => r.json())
        .then(d => {
          if (d.success && d.email) {
            setDeviceIdentity(d);
          } else {
            setDeviceIdentity(null);
          }
        })
        .catch(() => setDeviceIdentity(null));
    }
  }, [isOpen, user]);

  if (!isOpen) return null;

  // 1. Google Sign-In: Uses Firebase Popup (Browser Native) or Fallback to Active Device ID
  const handleGoogleSignIn = async () => {
    setLoading(true);
    setLoadingAction('google');
    setErrorMsg(null);
    setSuccessMsg(null);

    // If Firebase is configured, open official Google browser popup!
    if (hasFirebase) {
      try {
        const result = await signInWithGoogleFirebase();
        const fbUser = result.user;

        const res = await fetch('/api/auth/google/verify', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            email: fbUser.email,
            name: fbUser.displayName || fbUser.email.split('@')[0],
            avatar: fbUser.photoURL,
            credential: 'firebase_oauth_token',
          }),
        });

        const data = await res.json();
        const authenticatedUser = {
          id: fbUser.uid || `usr_g_${Date.now()}`,
          name: fbUser.displayName || fbUser.email.split('@')[0],
          email: fbUser.email,
          avatar: fbUser.photoURL || `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(fbUser.displayName || 'Google User')}&backgroundColor=4285F4`,
          provider: 'google',
          verified: true,
          google: {
            email: fbUser.email,
            name: fbUser.displayName,
            avatar: fbUser.photoURL,
            uid: fbUser.uid,
            verified: true,
            linkedAt: new Date().toISOString()
          },
          github: user?.github || null,
          credits: user?.credits || 100,
          loginAt: new Date().toISOString()
        };

        localStorage.setItem('veyqora_user', JSON.stringify(authenticatedUser));
        const loginRes = await fetch('/api/auth/login', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(authenticatedUser)
        }).then(r => r.json()).catch(() => null);
        if (loginRes?.token) setAuthToken(loginRes.token);

        if (onLogin) onLogin(authenticatedUser);

        setSuccessMsg(`Google Sign-In Successful! Signed in as ${authenticatedUser.name}`);
        setTimeout(() => onClose(), 800);
        return;
      } catch (err) {
        if (err.code === 'auth/popup-closed-by-user') {
          setErrorMsg('Google sign-in popup was closed.');
          setLoading(false);
          setLoadingAction(null);
          return;
        }
        console.warn('[Firebase Google Error]:', err.message);
        // Fallback to active account if popup encountered issues
      }
    }

    // Localhost Dev Convenience or Email Fallback when Firebase isn't configured
    if (!deviceIdentity?.email) {
      setLoading(false);
      setLoadingAction(null);
      setView('manual_input');
      setErrorMsg('Configure Firebase OAuth or sign in with your email & password below.');
      return;
    }

    try {
      const emailToUse = deviceIdentity.email;
      const nameToUse = deviceIdentity.name;
      const avatarToUse = deviceIdentity.googleAvatar || deviceIdentity.avatar;

      const res = await fetch('/api/auth/google/verify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: emailToUse,
          name: nameToUse,
          avatar: avatarToUse,
        }),
      });

      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.error || 'Google authentication failed.');
      }

      if (data.token) setAuthToken(data.token);
      const gUser = data.user;
      const authenticatedUser = {
        id: gUser.id || `usr_g_${Date.now()}`,
        name: gUser.name,
        email: gUser.email,
        avatar: avatarToUse || gUser.avatar,
        provider: 'google',
        verified: true,
        google: gUser,
        github: user?.github || null,
        credits: user?.credits || 100,
        loginAt: new Date().toISOString()
      };

      localStorage.setItem('veyqora_user', JSON.stringify(authenticatedUser));
      if (onLogin) onLogin(authenticatedUser);

      setSuccessMsg(`Signed in as ${authenticatedUser.name} (${authenticatedUser.email})`);
      setTimeout(() => onClose(), 700);
    } catch (err) {
      setErrorMsg(err.message || 'Google sign-in error. Please try again.');
    } finally {
      setLoading(false);
      setLoadingAction(null);
    }
  };

  // 2. GitHub Sign-In: Uses Firebase Popup (Browser Native) or Fallback to Active Device ID
  const handleGithubSignIn = async () => {
    setLoading(true);
    setLoadingAction('github');
    setErrorMsg(null);
    setSuccessMsg(null);

    // If Firebase configured, open official GitHub browser popup!
    if (hasFirebase) {
      try {
        const result = await signInWithGithubFirebase();
        const fbUser = result.user;

        const res = await fetch('/api/auth/github/verify', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            username: fbUser.reloadUserInfo?.screenName || fbUser.displayName || 'github-user',
          }),
        });

        const data = await res.json();
        const ghUser = data.user || {};
        const authenticatedUser = {
          id: fbUser.uid || `usr_gh_${Date.now()}`,
          name: fbUser.displayName || ghUser.name || 'GitHub Developer',
          email: fbUser.email || `${ghUser.username || 'user'}@users.noreply.github.com`,
          avatar: fbUser.photoURL || ghUser.avatar,
          provider: 'github',
          verified: true,
          github: {
            username: ghUser.username || fbUser.reloadUserInfo?.screenName,
            avatar: fbUser.photoURL,
            uid: fbUser.uid,
          },
          google: user?.google || null,
          credits: user?.credits || 100,
          loginAt: new Date().toISOString()
        };

        localStorage.setItem('veyqora_user', JSON.stringify(authenticatedUser));
        const loginRes = await fetch('/api/auth/login', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(authenticatedUser)
        }).then(r => r.json()).catch(() => null);
        if (loginRes?.token) setAuthToken(loginRes.token);

        if (onLogin) onLogin(authenticatedUser);

        setSuccessMsg(`GitHub Sign-In Successful! @${authenticatedUser.github.username}`);
        setTimeout(() => onClose(), 800);
        return;
      } catch (err) {
        if (err.code === 'auth/popup-closed-by-user') {
          setErrorMsg('GitHub sign-in popup was closed.');
          setLoading(false);
          setLoadingAction(null);
          return;
        }
        console.warn('[Firebase GitHub Error]:', err.message);
      }
    }

    if (!deviceIdentity?.github) {
      setLoading(false);
      setLoadingAction(null);
      setView('manual_input');
      setErrorMsg('Configure Firebase GitHub OAuth or sign in with your email & password below.');
      return;
    }

    try {
      const usernameToUse = deviceIdentity.github;

      const res = await fetch('/api/auth/github/verify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          username: usernameToUse,
        }),
      });

      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.error || 'Failed to authenticate with GitHub.');
      }

      if (data.token) setAuthToken(data.token);
      const ghUser = data.user;
      const authenticatedUser = {
        id: ghUser.id || `usr_gh_${Date.now()}`,
        name: ghUser.name || ghUser.username || deviceIdentity.name,
        email: ghUser.email || `${ghUser.username}@users.noreply.github.com`,
        avatar: ghUser.avatar || deviceIdentity.avatar,
        provider: 'github',
        verified: true,
        github: ghUser,
        google: user?.google || null,
        credits: user?.credits || 100,
        loginAt: new Date().toISOString()
      };

      localStorage.setItem('veyqora_user', JSON.stringify(authenticatedUser));
      if (onLogin) onLogin(authenticatedUser);

      setSuccessMsg(`Signed in as @${ghUser.username} via GitHub!`);
      setTimeout(() => onClose(), 700);
    } catch (err) {
      setErrorMsg(err.message || 'GitHub authentication error. Please try again.');
    } finally {
      setLoading(false);
      setLoadingAction(null);
    }
  };

  // 3. Save Firebase Configuration
  const handleSaveFirebaseConfig = (e) => {
    e?.preventDefault();
    setErrorMsg(null);
    const parsed = parseFirebaseConfigSnippet(rawFirebaseInput);
    if (!parsed) {
      setErrorMsg('Invalid Firebase config. Please paste the "firebaseConfig = { ... }" snippet from Firebase Console.');
      return;
    }

    saveStoredFirebaseConfig(parsed);
    setHasFirebase(true);
    setSuccessMsg('🔥 Firebase Project Linked Successfully! Native Google & GitHub Popups are now active.');
    setTimeout(() => {
      setView('main');
    }, 1200);
  };

  // 4. Email & Password Authentication (Sign In / Register)
  const handleManualEmailSignIn = async (e) => {
    e?.preventDefault();
    if (!customEmail.trim() || !customPassword) return;

    setLoading(true);
    setLoadingAction('email');
    setErrorMsg(null);

    const cleanEmail = customEmail.trim().toLowerCase();
    const cleanName = customName.trim() || cleanEmail.split('@')[0];
    const endpoint = emailAuthMode === 'register' ? '/api/auth/register' : '/api/auth/login-password';

    try {
      const res = await apiFetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: cleanName,
          email: cleanEmail,
          password: customPassword,
        }),
      });

      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.error || 'Authentication error.');
      }

      if (data.token) setAuthToken(data.token);
      if (onLogin) onLogin(data.user);
      localStorage.setItem('veyqora_user', JSON.stringify(data.user));

      setSuccessMsg(`Welcome, ${data.user.name || cleanName}!`);
      setTimeout(() => onClose(), 700);
    } catch (err) {
      setErrorMsg(err.message || 'Authentication error.');
    } finally {
      setLoading(false);
      setLoadingAction(null);
    }
  };

  // 5. Sign Out
  const handleSignOut = async () => {
    try {
      await apiFetch('/api/auth/logout', { method: 'POST' }).catch(() => {});
      setAuthToken('');
      if (onLogout) onLogout();
      localStorage.removeItem('veyqora_user');
      setView('main');
      setSuccessMsg('Signed out successfully.');
      setTimeout(() => onClose(), 600);
    } catch (err) {
      setErrorMsg('Failed to sign out.');
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-sm animate-fade-in">
      <div 
        className="relative w-full max-w-md rounded-3xl bg-white border border-slate-200/80 shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="p-6 pb-4 border-b border-slate-100 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <img 
              src="/veyqora-icon.png" 
              alt="Veyqora Logo" 
              className="w-8 h-8 rounded-xl object-cover shadow-xs" 
              onError={(e) => { e.target.style.display = 'none'; }}
            />
            <div>
              <div className="flex items-center gap-1.5">
                <span className="font-extrabold text-slate-900 text-sm tracking-tight">Veyqora Account</span>
                {hasFirebase ? (
                  <span className="px-1.5 py-0.5 rounded-md bg-amber-50 text-amber-600 text-[10px] font-bold flex items-center gap-1 border border-amber-200">
                    <Flame size={10} className="fill-amber-500" />
                    <span>Firebase</span>
                  </span>
                ) : (
                  <span className="px-1.5 py-0.5 rounded-md bg-indigo-50 text-indigo-600 text-[10px] font-bold">Cloud</span>
                )}
              </div>
              <p className="text-[11px] text-slate-500 font-medium">Prompt-to-Android 15 Architecture</p>
            </div>
          </div>
          <button 
            type="button"
            onClick={onClose}
            className="w-8 h-8 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-600 flex items-center justify-center transition-colors cursor-pointer"
          >
            <X size={15} />
          </button>
        </div>

        {/* Feedback Messages */}
        {errorMsg && (
          <div className="mx-6 mt-4 p-3 rounded-2xl bg-rose-50 border border-rose-200/80 text-rose-700 text-xs flex items-center gap-2 animate-shake">
            <AlertCircle size={15} className="shrink-0 text-rose-600" />
            <span className="font-medium">{errorMsg}</span>
          </div>
        )}

        {successMsg && (
          <div className="mx-6 mt-4 p-3 rounded-2xl bg-emerald-50 border border-emerald-200/80 text-emerald-800 text-xs flex items-center gap-2">
            <CheckCircle2 size={15} className="shrink-0 text-emerald-600" />
            <span className="font-bold">{successMsg}</span>
          </div>
        )}

        <div className="p-6 pt-5">
          {/* VIEW: AUTHENTICATED USER PROFILE */}
          {user && view === 'profile' && (
            <div className="space-y-4 animate-fade-in">
              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 flex items-center gap-3.5">
                <img 
                  src={user.avatar || `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(user.name || 'User')}&backgroundColor=4F46E5`} 
                  alt={user.name} 
                  className="w-12 h-12 rounded-full object-cover ring-2 ring-indigo-500/20"
                />
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <span className="font-extrabold text-slate-900 text-sm truncate">{user.name}</span>
                    <span className="px-1.5 py-0.5 rounded-full bg-emerald-100 text-emerald-700 text-[10px] font-bold">Active</span>
                  </div>
                  <div className="text-xs text-slate-500 font-mono truncate">{user.email}</div>
                  <div className="text-[10px] text-slate-400 mt-0.5 flex items-center gap-1">
                    <span>Signed in via:</span>
                    <span className="font-bold uppercase text-slate-700">{user.provider || 'email'}</span>
                  </div>
                </div>
              </div>

              {/* Linked Accounts */}
              <div className="grid grid-cols-2 gap-2">
                <div className={`p-2.5 rounded-xl border text-xs flex items-center gap-2 ${
                  user.provider === 'google' || user.google 
                    ? 'bg-blue-50/60 border-blue-200 text-blue-900 font-medium' 
                    : 'bg-slate-50 border-slate-200 text-slate-400'
                }`}>
                  <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24">
                    <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                    <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                    <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"/>
                    <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"/>
                  </svg>
                  <div className="truncate text-[11px]">
                    <div className="flex items-center gap-1 font-bold">
                      <span>Google</span>
                      {(user.provider === 'google' || user.google) && <CheckCircle2 size={11} className="text-blue-600" />}
                    </div>
                    <span className="text-[10px] text-slate-500 truncate block">
                      {user.google?.email || (user.provider === 'google' ? user.email : 'Not Linked')}
                    </span>
                  </div>
                </div>

                <div className={`p-2.5 rounded-xl border text-xs flex items-center gap-2 ${
                  user.provider === 'github' || user.github 
                    ? 'bg-slate-900 text-white border-slate-800 font-medium' 
                    : 'bg-slate-50 border-slate-200 text-slate-400'
                }`}>
                  <GithubIcon size={16} className="shrink-0" />
                  <div className="truncate text-[11px]">
                    <div className="flex items-center gap-1 font-bold">
                      <span>GitHub</span>
                      {(user.provider === 'github' || user.github) && <CheckCircle2 size={11} className="text-emerald-400" />}
                    </div>
                    <span className="text-[10px] text-slate-300 truncate block">
                      {user.github ? `@${user.github.username}` : (user.provider === 'github' ? user.name : 'Not Linked')}
                    </span>
                  </div>
                </div>
              </div>

              {/* Actions */}
              <div className="pt-2 flex items-center justify-between border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setView('main')}
                  className="text-xs font-bold text-slate-600 hover:text-slate-900 hover:underline cursor-pointer"
                >
                  Switch Account
                </button>
                <button
                  type="button"
                  onClick={handleSignOut}
                  className="py-2 px-3.5 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-600 text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer"
                >
                  <LogOut size={13} />
                  <span>Sign Out</span>
                </button>
              </div>
            </div>
          )}

          {/* VIEW: MAIN 1-CLICK INSTANT SOCIAL SIGN-IN */}
          {(!user || view === 'main') && (
            <div className="space-y-4 animate-fade-in">
              
              {/* Active Account Banner (Local Dev Convenience Only) */}
              {deviceIdentity?.email && (
              <div className="p-3 rounded-2xl bg-gradient-to-r from-blue-50/70 via-indigo-50/50 to-slate-50 border border-blue-200/70 flex items-center justify-between shadow-2xs">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="relative shrink-0">
                    <img 
                      src={deviceIdentity.avatar} 
                      alt={deviceIdentity.name} 
                      className="w-10 h-10 rounded-full object-cover ring-2 ring-blue-500/20" 
                    />
                    <span className="absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 rounded-full bg-emerald-500 border-2 border-white flex items-center justify-center">
                      <Check size={8} className="text-white stroke-[3]" />
                    </span>
                  </div>
                  <div className="min-w-0 text-left">
                    <div className="flex items-center gap-1.5">
                      <span className="text-xs font-black text-slate-900 truncate">{deviceIdentity.name}</span>
                      <span className="px-1.5 py-0.2 rounded-full bg-blue-100 text-blue-700 text-[9px] font-bold">Local Dev</span>
                    </div>
                    <div className="text-[11px] text-slate-600 font-mono truncate">{deviceIdentity.email}</div>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setView('firebase_setup')}
                  className="shrink-0 p-1.5 rounded-xl hover:bg-white text-slate-400 hover:text-amber-600 transition-colors"
                  title="Firebase Auth Settings"
                >
                  <Flame size={16} className={hasFirebase ? "text-amber-500 fill-amber-500" : "text-slate-400"} />
                </button>
              </div>
              )}

              {/* 1-Click Action Buttons */}
              <div className="space-y-2.5">
                
                {/* 1. CONTINUE WITH GOOGLE */}
                <button
                  type="button"
                  onClick={handleGoogleSignIn}
                  disabled={loading}
                  className="w-full py-3 px-4 rounded-2xl border-2 border-slate-200 hover:border-indigo-400 hover:bg-indigo-50/30 bg-white text-slate-800 text-xs font-bold shadow-2xs flex items-center justify-between transition-all cursor-pointer active:scale-98 disabled:opacity-60"
                >
                  <div className="flex items-center gap-3">
                    {loading && loadingAction === 'google' ? (
                      <RefreshCw size={18} className="animate-spin text-blue-600" />
                    ) : (
                      <svg className="w-5 h-5 shrink-0" viewBox="0 0 24 24">
                        <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                        <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                        <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"/>
                        <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"/>
                      </svg>
                    )}
                    <div className="text-left">
                      <div className="text-slate-900 text-xs sm:text-sm font-extrabold flex items-center gap-1.5">
                        <span>{loading && loadingAction === 'google' ? 'Connecting Google...' : 'Continue with Google'}</span>
                        {hasFirebase && (
                          <span className="text-[9px] px-1 py-0.2 rounded-md bg-amber-100 text-amber-800 font-bold">Popup</span>
                        )}
                      </div>
                      <div className="text-[10px] text-slate-500 font-mono truncate max-w-[220px]">
                        {hasFirebase ? 'Picks Google account from Chrome/Phone' : (deviceIdentity?.email || 'Sign in with Google OAuth')}
                      </div>
                    </div>
                  </div>
                  <ArrowRight size={14} className="text-slate-400 shrink-0" />
                </button>

                {/* 2. CONTINUE WITH GITHUB */}
                <button
                  type="button"
                  onClick={handleGithubSignIn}
                  disabled={loading}
                  className="w-full py-3 px-4 rounded-2xl bg-[#24292F] hover:bg-[#1B1F23] text-white text-xs font-bold shadow-md shadow-slate-900/15 flex items-center justify-between transition-all cursor-pointer active:scale-98 disabled:opacity-60"
                >
                  <div className="flex items-center gap-3">
                    {loading && loadingAction === 'github' ? (
                      <RefreshCw size={18} className="animate-spin text-white" />
                    ) : (
                      <GithubIcon size={20} className="fill-white shrink-0" />
                    )}
                    <div className="text-left">
                      <div className="text-white text-xs sm:text-sm font-extrabold flex items-center gap-1.5">
                        <span>{loading && loadingAction === 'github' ? 'Connecting GitHub...' : 'Continue with GitHub'}</span>
                        {hasFirebase && (
                          <span className="text-[9px] px-1 py-0.2 rounded-md bg-amber-200/30 text-amber-300 font-bold">Popup</span>
                        )}
                      </div>
                      <div className="text-[10px] text-slate-300 font-mono truncate max-w-[220px]">
                        {hasFirebase ? 'Picks GitHub account via OAuth' : `@${deviceIdentity.github}`}
                      </div>
                    </div>
                  </div>
                  <ArrowRight size={14} className="text-slate-400 shrink-0" />
                </button>
              </div>

              {/* Firebase Status Badge & Shortcut */}
              <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200/80 flex items-center justify-between text-xs">
                <div className="flex items-center gap-1.5 text-slate-600 font-medium">
                  <Flame size={13} className={hasFirebase ? "text-amber-500 fill-amber-500" : "text-slate-400"} />
                  <span className="text-[11px]">
                    {hasFirebase ? "Firebase Auth is Linked & Ready" : "Link your Firebase project for native popups"}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setView('firebase_setup')}
                  className="text-[11px] font-bold text-indigo-600 hover:underline cursor-pointer"
                >
                  {hasFirebase ? "Config" : "Link Firebase →"}
                </button>
              </div>

              {/* Divider & Switch Account Options */}
              <div className="relative flex py-1 items-center">
                <div className="flex-grow border-t border-slate-200"></div>
                <span className="flex-shrink mx-3 text-[10px] text-slate-400 font-extrabold uppercase tracking-wider">or sign in with email</span>
                <div className="flex-grow border-t border-slate-200"></div>
              </div>

              <button
                type="button"
                onClick={() => setView('manual_input')}
                className="w-full py-2.5 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-700 text-xs font-semibold flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <Mail size={14} className="text-slate-500" />
                <span>Use custom email address</span>
              </button>

              <div className="pt-1 text-center">
                <p className="text-[10px] text-slate-400">
                  100 Free Starter Tokens included. 24h automatic refill active.
                </p>
              </div>
            </div>
          )}

          {/* VIEW: FIREBASE SETUP (LINK FIREBASE FOR NATIVE GOOGLE & GITHUB POPUPS) */}
          {view === 'firebase_setup' && (
            <div className="space-y-3.5 animate-fade-in">
              <div className="flex items-center justify-between border-b border-slate-100 pb-2.5">
                <div className="flex items-center gap-2">
                  <div className="p-1.5 rounded-xl bg-amber-50 border border-amber-200">
                    <Flame size={16} className="text-amber-600 fill-amber-500" />
                  </div>
                  <div>
                    <h4 className="text-xs font-black text-slate-900 tracking-wide">Firebase Authentication Setup</h4>
                    <p className="text-[10px] text-slate-500">Enables official Google &amp; GitHub browser popups</p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setView('main')}
                  className="text-[11px] font-bold text-indigo-600 hover:underline cursor-pointer"
                >
                  Back
                </button>
              </div>

              <div className="p-3 rounded-xl bg-amber-50/70 border border-amber-200/80 text-[11px] text-amber-900 space-y-1">
                <p className="font-bold flex items-center gap-1">
                  <span>How it works:</span>
                </p>
                <p className="text-amber-800 text-[10px] leading-relaxed">
                  After linking Firebase, clicking <strong>"Continue with Google"</strong> opens the official Google OAuth popup so visitors sign in directly with their own Google account.
                </p>
              </div>

              <form onSubmit={handleSaveFirebaseConfig} className="space-y-3">
                <div>
                  <label className="text-[11px] font-bold text-slate-700 block mb-1">
                    Paste your Firebase Web Config:
                  </label>
                  <textarea
                    rows={5}
                    placeholder={`Paste from Firebase Console -> Project Settings -> General -> Your apps:\n\nconst firebaseConfig = {\n  apiKey: "AIzaSy...",\n  authDomain: "my-app.firebaseapp.com",\n  projectId: "my-app",\n  appId: "1:..."\n};`}
                    value={rawFirebaseInput}
                    onChange={(e) => setRawFirebaseInput(e.target.value)}
                    className="w-full p-2.5 rounded-xl border border-slate-300 focus:border-amber-500 focus:ring-2 focus:ring-amber-100 outline-none text-[11px] text-slate-900 font-mono font-medium"
                  />
                  <p className="text-[10px] text-slate-400 mt-1">
                    Paste the complete snippet — apiKey and authDomain are extracted automatically.
                  </p>
                </div>

                <div className="flex items-center gap-2 pt-1">
                  <button
                    type="submit"
                    disabled={!rawFirebaseInput.trim()}
                    className="flex-1 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-white font-bold text-xs shadow-md shadow-amber-500/20 cursor-pointer disabled:opacity-50 flex items-center justify-center gap-1.5 transition-all"
                  >
                    <Flame size={14} className="fill-white" />
                    <span>Save &amp; Link Firebase</span>
                  </button>

                  {hasFirebase && (
                    <button
                      type="button"
                      onClick={() => {
                        localStorage.removeItem('veyqora_firebase_config');
                        setHasFirebase(false);
                        setSuccessMsg('Firebase unlinked.');
                        setTimeout(() => setSuccessMsg(null), 1500);
                      }}
                      className="px-3 py-2.5 rounded-xl border border-slate-200 hover:bg-slate-100 text-slate-600 text-xs font-semibold cursor-pointer"
                    >
                      Unlink
                    </button>
                  )}
                </div>
              </form>
            </div>
          )}

          {/* VIEW: EMAIL & PASSWORD AUTHENTICATION */}
          {view === 'manual_input' && (
            <form onSubmit={handleManualEmailSignIn} className="space-y-3 animate-fade-in">
              <div className="flex items-center justify-between border-b border-slate-100 pb-2">
                <div>
                  <h4 className="text-xs font-black text-slate-900 uppercase tracking-wider">
                    {emailAuthMode === 'register' ? 'Create Account' : 'Sign in with Email'}
                  </h4>
                  <p className="text-[11px] text-slate-500">
                    {emailAuthMode === 'register' ? 'Start with 100 daily free starter tokens' : 'Access your synced projects & token vault'}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setView('main')}
                  className="text-[11px] font-bold text-indigo-600 hover:underline cursor-pointer"
                >
                  Back
                </button>
              </div>

              <div className="grid grid-cols-2 gap-1.5 p-1 bg-slate-100 rounded-xl text-xs font-bold">
                <button
                  type="button"
                  onClick={() => { setEmailAuthMode('login'); setErrorMsg(null); }}
                  className={`py-1.5 rounded-lg cursor-pointer transition-all ${emailAuthMode === 'login' ? 'bg-white text-indigo-600 shadow-2xs' : 'text-slate-500'}`}
                >
                  Sign In
                </button>
                <button
                  type="button"
                  onClick={() => { setEmailAuthMode('register'); setErrorMsg(null); }}
                  className={`py-1.5 rounded-lg cursor-pointer transition-all ${emailAuthMode === 'register' ? 'bg-white text-indigo-600 shadow-2xs' : 'text-slate-500'}`}
                >
                  Create Account
                </button>
              </div>

              {emailAuthMode === 'register' && (
                <div>
                  <label className="text-[10px] font-bold text-slate-600 uppercase tracking-wider block mb-1">
                    Full Name:
                  </label>
                  <input
                    type="text"
                    placeholder="Your Name"
                    value={customName}
                    onChange={(e) => setCustomName(e.target.value)}
                    required
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 focus:border-indigo-600 outline-none text-xs text-slate-900"
                  />
                </div>
              )}

              <div>
                <label className="text-[10px] font-bold text-slate-600 uppercase tracking-wider block mb-1">
                  Email Address:
                </label>
                <input
                  type="email"
                  placeholder="name@company.com"
                  value={customEmail}
                  onChange={(e) => setCustomEmail(e.target.value)}
                  required
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 focus:border-indigo-600 outline-none text-xs text-slate-900 font-mono"
                />
              </div>

              <div>
                <label className="text-[10px] font-bold text-slate-600 uppercase tracking-wider block mb-1">
                  Password (min. 6 characters):
                </label>
                <input
                  type="password"
                  placeholder="••••••••••••"
                  value={customPassword}
                  onChange={(e) => setCustomPassword(e.target.value)}
                  required
                  minLength={6}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 focus:border-indigo-600 outline-none text-xs text-slate-900 font-mono"
                />
              </div>

              <button
                type="submit"
                disabled={loading || !customEmail.trim() || customPassword.length < 6}
                className="w-full py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold shadow-xs cursor-pointer disabled:opacity-50 flex items-center justify-center gap-2 transition-all active:scale-98"
              >
                {loading ? <RefreshCw size={13} className="animate-spin" /> : <Mail size={14} />}
                <span>{loading ? 'Authenticating...' : (emailAuthMode === 'register' ? 'Create Account & Launch' : 'Sign In with Email')}</span>
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
