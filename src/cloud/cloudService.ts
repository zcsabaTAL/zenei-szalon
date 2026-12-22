import { getApps, initializeApp, type FirebaseApp } from 'firebase/app';
import {
  GoogleAuthProvider,
  getAuth,
  onAuthStateChanged,
  signInWithPopup,
  signOut as firebaseSignOut,
  type Auth,
  type User,
} from 'firebase/auth';
import {
  doc,
  getDoc,
  getFirestore,
  setDoc,
  type Firestore,
} from 'firebase/firestore';
import {
  normalizeDisplayName,
  normalizePhotoUrl,
  parseCloudUserProfileDoc,
  type CloudAuthUser,
  type CloudUserProfileDoc,
} from './cloudMerge';
import { FIREBASE_CONFIG } from './firebaseConfig';

export interface CloudSyncAdapter {
  readonly subscribeAuthState: (
    callback: (user: CloudAuthUser | null) => void,
  ) => () => void;
  readonly signInWithGoogle: () => Promise<CloudAuthUser>;
  readonly signOut: () => Promise<void>;
  readonly loadUserProfile: (
    uid: string,
  ) => Promise<CloudUserProfileDoc | null>;
  readonly saveUserProfile: (
    uid: string,
    docData: CloudUserProfileDoc,
  ) => Promise<void>;
}

export class CloudSyncError extends Error {
  readonly code: string;

  constructor(code: string, message: string) {
    super(message);
    this.name = 'CloudSyncError';
    this.code = code;
  }
}

function extractErrorCode(error: unknown): string {
  if (error instanceof CloudSyncError) {
    return error.code;
  }
  if (
    typeof error === 'object' &&
    error !== null &&
    'code' in error &&
    typeof (error as { code?: unknown }).code === 'string'
  ) {
    return (error as { code: string }).code;
  }
  return 'unknown';
}

export function mapCloudErrorMessage(error: unknown): string {
  if (error instanceof CloudSyncError && error.message.trim().length > 0) {
    return error.message;
  }

  const code = extractErrorCode(error);
  switch (code) {
    case 'auth/popup-closed-by-user':
      return 'A bejelentkezést bezártad, maradtál vendég módban.';
    case 'auth/cancelled-popup-request':
      return 'A bejelentkezési ablak megszakadt, maradtál vendég módban.';
    case 'auth/popup-blocked':
      return 'A böngésződ letiltotta a felugró Google-ablakot. Engedélyezd a felugró ablakokat ezen az oldalon, majd próbáld újra.';
    case 'auth/unauthorized-domain':
      return 'Ez a domain még nincs engedélyezve a Google-belépéshez.';
    case 'auth/network-request-failed':
      return 'Hálózati hiba történt a Google-belépés közben. Vendég módban nyugodtan folytathatod.';
    case 'auth/operation-not-allowed':
      return 'A Google-bejelentkezés jelenleg nincs bekapcsolva ehhez a projekthez.';
    case 'permission-denied':
      return 'A felhős mentés jelenleg nem érhető el ehhez a fiókhoz. A haladásod helyben megmarad ezen az eszközön.';
    case 'unavailable':
      return 'A felhős tárhely átmenetileg nem elérhető. A változásaid helyben megmaradnak.';
    default:
      return 'Nem sikerült kapcsolódni a felhőhöz. Vendég módban minden helyben megmarad.';
  }
}

function toCloudAuthUser(firebaseUser: User): CloudAuthUser {
  return {
    uid: firebaseUser.uid,
    displayName: normalizeDisplayName(firebaseUser.displayName),
    photoURL: normalizePhotoUrl(firebaseUser.photoURL),
  };
}

function canUseLiveFirebase(): boolean {
  if (typeof window === 'undefined') {
    return false;
  }
  const userAgent =
    typeof navigator !== 'undefined' ? navigator.userAgent : '';
  if (/jsdom/i.test(userAgent)) {
    return false;
  }
  return true;
}

export function createNoopGuestCloudAdapter(): CloudSyncAdapter {
  return {
    subscribeAuthState(callback) {
      callback(null);
      return () => {};
    },
    async signInWithGoogle() {
      throw new CloudSyncError(
        'auth/unavailable',
        'A Google-belépés ebben a környezetben nem érhető el. Vendég módban nyugodtan folytathatod.',
      );
    },
    async signOut() {
      return;
    },
    async loadUserProfile() {
      return null;
    },
    async saveUserProfile() {
      return;
    },
  };
}

export function createFirebaseCloudAdapter(): CloudSyncAdapter {
  let cachedApp: FirebaseApp | null = null;
  let cachedAuth: Auth | null = null;
  let cachedDb: Firestore | null = null;

  const ensureServices = (): { readonly auth: Auth; readonly db: Firestore } | null => {
    if (!canUseLiveFirebase()) {
      return null;
    }
    try {
      if (!cachedApp) {
        const existing = getApps();
        cachedApp = existing[0] ?? initializeApp(FIREBASE_CONFIG);
      }
      if (!cachedAuth) {
        cachedAuth = getAuth(cachedApp);
      }
      if (!cachedDb) {
        cachedDb = getFirestore(cachedApp);
      }
      return { auth: cachedAuth, db: cachedDb };
    } catch {
      return null;
    }
  };

  return {
    subscribeAuthState(callback) {
      const services = ensureServices();
      if (!services) {
        callback(null);
        return () => {};
      }
      try {
        return onAuthStateChanged(
          services.auth,
          (firebaseUser) => {
            callback(firebaseUser ? toCloudAuthUser(firebaseUser) : null);
          },
          () => {
            callback(null);
          },
        );
      } catch {
        callback(null);
        return () => {};
      }
    },

    async signInWithGoogle() {
      const services = ensureServices();
      if (!services) {
        throw new CloudSyncError(
          'auth/unavailable',
          'A Google-belépés ebben a böngészőkörnyezetben nem érhető el.',
        );
      }
      try {
        const provider = new GoogleAuthProvider();
        provider.setCustomParameters({ prompt: 'select_account' });
        const result = await signInWithPopup(services.auth, provider);
        return toCloudAuthUser(result.user);
      } catch (error) {
        const code = extractErrorCode(error);
        throw new CloudSyncError(code, mapCloudErrorMessage(error));
      }
    },

    async signOut() {
      const services = ensureServices();
      if (!services) {
        return;
      }
      try {
        await firebaseSignOut(services.auth);
      } catch (error) {
        const code = extractErrorCode(error);
        throw new CloudSyncError(code, mapCloudErrorMessage(error));
      }
    },

    async loadUserProfile(uid: string) {
      const services = ensureServices();
      if (!services) {
        return null;
      }
      try {
        const ref = doc(services.db, 'users', uid);
        const snapshot = await getDoc(ref);
        if (!snapshot.exists()) {
          return null;
        }
        return parseCloudUserProfileDoc(snapshot.data());
      } catch (error) {
        const code = extractErrorCode(error);
        throw new CloudSyncError(code, mapCloudErrorMessage(error));
      }
    },

    async saveUserProfile(uid: string, docData: CloudUserProfileDoc) {
      const services = ensureServices();
      if (!services) {
        return;
      }
      try {
        const ref = doc(services.db, 'users', uid);
        await setDoc(ref, docData);
      } catch (error) {
        const code = extractErrorCode(error);
        throw new CloudSyncError(code, mapCloudErrorMessage(error));
      }
    },
  };
}

export const defaultCloudAdapter: CloudSyncAdapter =
  createFirebaseCloudAdapter();
