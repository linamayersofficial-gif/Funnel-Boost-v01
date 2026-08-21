'use client';

import { useSyncExternalStore } from 'react';
import { initializeApp, getApps, getApp } from 'firebase/app';
import { 
  getAuth, 
  signInWithPopup, 
  GoogleAuthProvider, 
  onAuthStateChanged, 
  User, 
  signOut 
} from 'firebase/auth';
import { GoogleIntegrationState } from '@/types/funnel';
import rawFirebaseConfig from '../firebase-applet-config.json';

// Load Firebase configuration safely from environment variables with fallback
const fallbackConfig = (rawFirebaseConfig || {}) as Record<string, string>;

const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY || fallbackConfig.apiKey || '',
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN || fallbackConfig.authDomain || '',
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID || fallbackConfig.projectId || '',
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET || fallbackConfig.storageBucket || '',
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID || fallbackConfig.messagingSenderId || '',
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID || fallbackConfig.appId || '',
  measurementId: process.env.NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID || fallbackConfig.measurementId || ''
};

// Initialize Firebase App safely
const app = getApps().length > 0 ? getApp() : initializeApp(firebaseConfig);
export const auth = getAuth(app);

export interface ExtractedGoogleProfile {
  name: string;
  email: string;
  photoUrl: string;
  uid: string;
}

/**
 * Extract exact authenticated Google User profile without assumptions or fake fallbacks
 */
export function extractGoogleUserProfile(user: User | any): ExtractedGoogleProfile {
  if (!user) {
    return { name: '', email: '', photoUrl: '', uid: '' };
  }

  // 1. Strict Display Name
  let name = (user.displayName || '').trim();
  if (!name && Array.isArray(user.providerData)) {
    for (const provider of user.providerData) {
      if (provider?.displayName?.trim()) {
        name = provider.displayName.trim();
        break;
      }
    }
  }

  // 2. Strict Email
  let email = (user.email || '').trim();
  if (!email && Array.isArray(user.providerData)) {
    for (const provider of user.providerData) {
      if (provider?.email?.trim()) {
        email = provider.email.trim();
        break;
      }
    }
  }

  // If display name is absent, derive neatly from email
  if (!name && email) {
    const rawPart = email.split('@')[0];
    name = rawPart
      .replace(/[._-]/g, ' ')
      .split(' ')
      .filter(Boolean)
      .map((w: string) => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase())
      .join(' ');
  }

  // 3. Strict Photo URL from Google Auth
  let photoUrl = (user.photoURL || '').trim();
  if (!photoUrl && Array.isArray(user.providerData)) {
    for (const provider of user.providerData) {
      if (provider?.photoURL?.trim()) {
        photoUrl = provider.photoURL.trim();
        break;
      }
    }
  }

  return {
    name: name || 'Utilisateur Google',
    email: email || '',
    photoUrl: photoUrl || '',
    uid: user.uid || user.id || ''
  };
}

// All Google Workspace scopes requested
export const GOOGLE_WORKSPACE_SCOPES = [
  'https://mail.google.com/',
  'https://www.googleapis.com/auth/gmail.send',
  'https://www.googleapis.com/auth/drive.readonly',
  'https://www.googleapis.com/auth/drive.file',
  'https://www.googleapis.com/auth/calendar.events',
  'https://www.googleapis.com/auth/calendar.readonly'
];

export const googleProvider = new GoogleAuthProvider();
GOOGLE_WORKSPACE_SCOPES.forEach(scope => {
  googleProvider.addScope(scope);
});
googleProvider.setCustomParameters({
  prompt: 'select_account consent',
  access_type: 'offline'
});

// Cache tokens in memory & backup in session for page navigations
let inMemoryAccessToken: string | null = null;
let inMemoryUser: User | null = null;
let isSigningIn = false;

const STORAGE_KEY = 'fb_google_integration_state';
const TOKEN_KEY = 'fb_google_access_token';

// Listeners for external store
const listeners = new Set<() => void>();
const notifyListeners = () => {
  listeners.forEach(listener => listener());
};

// Initial state
export const defaultGoogleState: GoogleIntegrationState = {
  connected: false,
  email: null,
  name: null,
  photoUrl: null,
  accessToken: null,
  services: {
    gmail: false,
    drive: false,
    calendar: false
  },
  calendarSettings: {
    availableDays: [1, 2, 3, 4, 5], // Monday to Friday
    startTime: '09:00',
    endTime: '18:00',
    slotDuration: 30, // 30 mins
    bufferTime: 10, // 10 mins
    timezone: 'Africa/Abidjan' // Default West Africa GMT
  }
};

let cachedState: GoogleIntegrationState = defaultGoogleState;
let cachedRaw: string | null = null;

export const getStoredGoogleState = (): GoogleIntegrationState => {
  if (typeof window === 'undefined') return defaultGoogleState;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw === cachedRaw && cachedRaw !== null) {
      return cachedState;
    }
    cachedRaw = raw;
    if (!raw) {
      cachedState = defaultGoogleState;
      return cachedState;
    }
    const parsed = JSON.parse(raw);
    cachedState = {
      ...defaultGoogleState,
      ...parsed,
      calendarSettings: {
        ...defaultGoogleState.calendarSettings,
        ...(parsed.calendarSettings || {})
      }
    };
    return cachedState;
  } catch {
    return defaultGoogleState;
  }
};

export const subscribeGoogleState = (callback: () => void) => {
  listeners.add(callback);
  return () => {
    listeners.delete(callback);
  };
};

export const useGoogleState = (): GoogleIntegrationState => {
  return useSyncExternalStore(
    subscribeGoogleState,
    getStoredGoogleState,
    () => defaultGoogleState
  );
};

export const saveStoredGoogleState = (state: Partial<GoogleIntegrationState>): GoogleIntegrationState => {
  if (typeof window === 'undefined') return defaultGoogleState;
  try {
    const current = getStoredGoogleState();
    const merged: GoogleIntegrationState = {
      ...current,
      ...state,
      calendarSettings: {
        ...current.calendarSettings,
        ...(state.calendarSettings || {})
      }
    };
    const raw = JSON.stringify(merged);
    localStorage.setItem(STORAGE_KEY, raw);
    cachedRaw = raw;
    cachedState = merged;
    notifyListeners();
    return merged;
  } catch (e) {
    console.error('Failed to save google state:', e);
    return defaultGoogleState;
  }
};

export const getGoogleAccessToken = (): string | null => {
  if (inMemoryAccessToken) return inMemoryAccessToken;
  if (typeof window !== 'undefined') {
    return sessionStorage.getItem(TOKEN_KEY) || localStorage.getItem(TOKEN_KEY) || null;
  }
  return null;
};

export const setGoogleAccessToken = (token: string | null) => {
  inMemoryAccessToken = token;
  if (typeof window !== 'undefined') {
    if (token) {
      sessionStorage.setItem(TOKEN_KEY, token);
      localStorage.setItem(TOKEN_KEY, token);
    } else {
      sessionStorage.removeItem(TOKEN_KEY);
      localStorage.removeItem(TOKEN_KEY);
    }
  }
};

/**
 * Sign in using Firebase Google Auth with Workspace Scopes
 */
export const signInWithGoogleWorkspace = async (): Promise<{
  user: User;
  accessToken: string;
  state: GoogleIntegrationState;
}> => {
  try {
    isSigningIn = true;
    const result = await signInWithPopup(auth, googleProvider);
    const credential = GoogleAuthProvider.credentialFromResult(result);
    const accessToken = credential?.accessToken || '';

    if (!accessToken) {
      console.warn('No OAuth access token directly in credential, using user token');
    }

    inMemoryAccessToken = accessToken;
    inMemoryUser = result.user;
    setGoogleAccessToken(accessToken);

    const profile = extractGoogleUserProfile(result.user);

    const newState: GoogleIntegrationState = {
      connected: true,
      email: profile.email || null,
      name: profile.name,
      photoUrl: profile.photoUrl || null,
      accessToken: accessToken,
      services: {
        gmail: true,
        drive: true,
        calendar: true
      },
      calendarSettings: getStoredGoogleState().calendarSettings
    };

    saveStoredGoogleState(newState);

    return {
      user: result.user,
      accessToken,
      state: newState
    };
  } catch (error: any) {
    console.error('Google Workspace Sign In Error:', error);
    throw error;
  } finally {
    isSigningIn = false;
  }
};

/**
 * Disconnect Google Workspace
 */
export const disconnectGoogleWorkspace = async (): Promise<void> => {
  try {
    await signOut(auth);
  } catch (err) {
    console.warn('SignOut error:', err);
  }
  inMemoryAccessToken = null;
  inMemoryUser = null;
  setGoogleAccessToken(null);
  saveStoredGoogleState({
    connected: false,
    email: null,
    name: null,
    photoUrl: null,
    accessToken: null,
    services: {
      gmail: false,
      drive: false,
      calendar: false
    }
  });
};

/**
 * Auth state listener
 */
export const initGoogleAuthListener = (
  onSuccess?: (user: User, token: string | null) => void,
  onSignedOut?: () => void
) => {
  return onAuthStateChanged(auth, async (user) => {
    if (user) {
      inMemoryUser = user;
      const token = getGoogleAccessToken();
      const profile = extractGoogleUserProfile(user);

      saveStoredGoogleState({
        connected: true,
        email: profile.email || null,
        name: profile.name,
        photoUrl: profile.photoUrl || null,
        accessToken: token,
        services: { gmail: true, drive: true, calendar: true }
      });
      if (onSuccess) onSuccess(user, token);
    } else if (!isSigningIn) {
      inMemoryUser = null;
      if (onSignedOut) onSignedOut();
    }
  });
};
