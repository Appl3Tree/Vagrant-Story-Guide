import type { User } from 'firebase/auth';
import type { GuideStateV2 } from '../types/guide';
import { GUIDE_SLUG } from '../data/guideMeta';
import { sanitizeState } from './storage';

const ENV = import.meta.env;
const RAW_SLUG = (ENV.VITE_GUIDE_SLUG || GUIDE_SLUG).trim();
const VALID_SLUG = /^[a-z0-9-]+$/.test(RAW_SLUG) ? RAW_SLUG : GUIDE_SLUG;

const FIREBASE_CONFIG = {
  apiKey: ENV.VITE_FIREBASE_API_KEY?.trim() || '',
  authDomain: ENV.VITE_FIREBASE_AUTH_DOMAIN?.trim() || '',
  projectId: ENV.VITE_FIREBASE_PROJECT_ID?.trim() || '',
  storageBucket: ENV.VITE_FIREBASE_STORAGE_BUCKET?.trim() || '',
  messagingSenderId: ENV.VITE_FIREBASE_MESSAGING_SENDER_ID?.trim() || '',
  appId: ENV.VITE_FIREBASE_APP_ID?.trim() || '',
  measurementId: ENV.VITE_FIREBASE_MEASUREMENT_ID?.trim() || undefined,
};

export const IS_FIREBASE_CONFIGURED = Boolean(
  FIREBASE_CONFIG.apiKey && FIREBASE_CONFIG.authDomain && FIREBASE_CONFIG.projectId && FIREBASE_CONFIG.appId,
);

interface FirebaseHandles {
  auth: import('firebase/auth').Auth;
  db: import('firebase/firestore').Firestore;
  authMod: typeof import('firebase/auth');
  fsMod: typeof import('firebase/firestore');
}

let handlesPromise: Promise<FirebaseHandles | null> | null = null;

async function getHandles(): Promise<FirebaseHandles | null> {
  if (!IS_FIREBASE_CONFIGURED) return null;
  if (!handlesPromise) {
    handlesPromise = (async () => {
      const [appMod, authMod, fsMod] = await Promise.all([
        import('firebase/app'),
        import('firebase/auth'),
        import('firebase/firestore'),
      ]);
      const app = appMod.getApps().length ? appMod.getApp() : appMod.initializeApp(FIREBASE_CONFIG);
      return {
        auth: authMod.getAuth(app),
        db: fsMod.getFirestore(app),
        authMod,
        fsMod,
      };
    })();
  }
  return handlesPromise;
}

export function subscribeAuth(callback: (user: User | null) => void): () => void {
  if (!IS_FIREBASE_CONFIGURED) {
    callback(null);
    return () => {};
  }
  let cancelled = false;
  let unsub: (() => void) | null = null;
  void getHandles().then((h) => {
    if (cancelled || !h) return;
    unsub = h.authMod.onAuthStateChanged(h.auth, callback);
  });
  return () => {
    cancelled = true;
    unsub?.();
  };
}

export async function signInWithGoogle(): Promise<void> {
  const h = await getHandles();
  if (!h) throw new Error('Cloud sync is not configured for this build.');
  const provider = new h.authMod.GoogleAuthProvider();
  provider.setCustomParameters({ prompt: 'select_account' });
  await h.authMod.signInWithPopup(h.auth, provider);
}

export async function signInWithEmail(email: string, password: string): Promise<void> {
  const h = await getHandles();
  if (!h) throw new Error('Cloud sync is not configured for this build.');
  await h.authMod.signInWithEmailAndPassword(h.auth, email.trim(), password);
}

export async function signUpWithEmail(email: string, password: string): Promise<void> {
  const h = await getHandles();
  if (!h) throw new Error('Cloud sync is not configured for this build.');
  await h.authMod.createUserWithEmailAndPassword(h.auth, email.trim(), password);
}

export async function sendPasswordReset(email: string): Promise<void> {
  const h = await getHandles();
  if (!h) throw new Error('Cloud sync is not configured for this build.');
  await h.authMod.sendPasswordResetEmail(h.auth, email.trim());
}

export async function signOutCloud(): Promise<void> {
  const h = await getHandles();
  if (!h) return;
  await h.authMod.signOut(h.auth);
}

function extractCloudUpdatedAt(raw: Record<string, unknown>): number {
  if (typeof raw.clientUpdatedAt === 'number' && Number.isFinite(raw.clientUpdatedAt) && raw.clientUpdatedAt >= 0) {
    return Math.floor(raw.clientUpdatedAt);
  }
  if (typeof raw.updatedAt === 'number' && Number.isFinite(raw.updatedAt) && raw.updatedAt >= 0) {
    return Math.floor(raw.updatedAt);
  }
  const ts = raw.updatedAt as { toMillis?: () => number } | undefined;
  if (ts && typeof ts.toMillis === 'function') {
    const ms = ts.toMillis();
    if (Number.isFinite(ms) && ms >= 0) return Math.floor(ms);
  }
  return 0;
}

export async function loadCloudGuideState(uid: string): Promise<GuideStateV2 | null> {
  const h = await getHandles();
  if (!h) return null;
  const ref = h.fsMod.doc(h.db, 'users', uid, 'guides', VALID_SLUG);
  const snap = await h.fsMod.getDoc(ref);
  if (!snap.exists()) return null;
  const raw = snap.data() as Record<string, unknown>;
  return sanitizeState({ ...raw, updatedAt: extractCloudUpdatedAt(raw) });
}

export async function saveCloudGuideState(uid: string, state: GuideStateV2): Promise<void> {
  const h = await getHandles();
  if (!h) return;
  const ref = h.fsMod.doc(h.db, 'users', uid, 'guides', VALID_SLUG);
  const clean = sanitizeState(state);
  await h.fsMod.setDoc(ref, {
    schemaVersion: 2,
    guideSlug: VALID_SLUG,
    checked: clean.checked,
    preferences: clean.preferences,
    notes: clean.notes,
    lastVisitedStopId: clean.lastVisitedStopId ?? '',
    clientUpdatedAt: clean.updatedAt,
    updatedAt: h.fsMod.serverTimestamp(),
  });
}
