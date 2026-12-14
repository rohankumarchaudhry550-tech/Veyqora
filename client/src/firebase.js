// client/src/firebase.js - Firebase Authentication for Real Google & GitHub Popups
import { initializeApp, getApps, getApp } from "firebase/app";
import { 
  getAuth, 
  GoogleAuthProvider, 
  GithubAuthProvider, 
  signInWithPopup, 
  signOut as fbSignOut 
} from "firebase/auth";

// Default/Stored Firebase Configuration
export function getStoredFirebaseConfig() {
  try {
    const saved = localStorage.getItem("veyqora_firebase_config");
    if (saved) {
      const parsed = JSON.parse(saved);
      if (parsed.apiKey && parsed.authDomain) {
        return parsed;
      }
    }
  } catch (e) {}

  return {
    apiKey: import.meta.env.VITE_FIREBASE_API_KEY || "",
    authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN || "",
    projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID || "",
    storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET || "",
    messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID || "",
    appId: import.meta.env.VITE_FIREBASE_APP_ID || ""
  };
}

export function saveStoredFirebaseConfig(config) {
  localStorage.setItem("veyqora_firebase_config", JSON.stringify(config));
}

export function isFirebaseConfigured() {
  const config = getStoredFirebaseConfig();
  return Boolean(config.apiKey && config.authDomain);
}

export function getFirebaseAuth() {
  const config = getStoredFirebaseConfig();
  if (!config.apiKey || !config.authDomain) {
    return null;
  }
  try {
    const app = getApps().length > 0 ? getApp() : initializeApp(config);
    return getAuth(app);
  } catch (err) {
    console.warn("[Firebase Auth] Notice:", err.message);
    return null;
  }
}

export const googleProvider = new GoogleAuthProvider();
googleProvider.setCustomParameters({ prompt: 'select_account' });

export const githubProvider = new GithubAuthProvider();
githubProvider.addScope('repo');

// 1. Sign In With Google Popup (Opens Native Google Browser Account Chooser)
export async function signInWithGoogleFirebase() {
  const auth = getFirebaseAuth();
  if (!auth) {
    const err = new Error("FIREBASE_NOT_CONFIGURED");
    err.code = "FIREBASE_NOT_CONFIGURED";
    throw err;
  }
  return await signInWithPopup(auth, googleProvider);
}

// 2. Sign In With GitHub Popup (Opens Native GitHub OAuth Window)
export async function signInWithGithubFirebase() {
  const auth = getFirebaseAuth();
  if (!auth) {
    const err = new Error("FIREBASE_NOT_CONFIGURED");
    err.code = "FIREBASE_NOT_CONFIGURED";
    throw err;
  }
  return await signInWithPopup(auth, githubProvider);
}
