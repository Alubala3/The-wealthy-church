/**
 * Firebase Client & Data Persistence Layer
 * THE WEALTHY CHURCH INTERNATIONAL
 */

import { initializeApp, getApps, FirebaseApp } from 'firebase/app';
import { getAuth, Auth } from 'firebase/auth';
import { getFirestore, Firestore, doc, getDocFromServer } from 'firebase/firestore';
import { getStorage, FirebaseStorage } from 'firebase/storage';
import { getAnalytics, Analytics, logEvent as firebaseLogEvent } from 'firebase/analytics';

export enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

export interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: {
    userId?: string | null;
    email?: string | null;
    emailVerified?: boolean | null;
    isAnonymous?: boolean | null;
  };
}

let app: FirebaseApp | null = null;
let db: Firestore | null = null;
let auth: Auth | null = null;
let storage: FirebaseStorage | null = null;
let analytics: Analytics | null = null;
let isRealFirebase = false;

try {
  // Check for configuration from window, process.env, or import.meta.env
  let config: any = (window as any).__FIREBASE_CONFIG__ || (typeof process !== 'undefined' && process.env?.VITE_FIREBASE_CONFIG);
  
  const metaEnv = (import.meta as any).env || {};
  if (!config && metaEnv.VITE_FIREBASE_API_KEY) {
    config = {
      apiKey: metaEnv.VITE_FIREBASE_API_KEY,
      authDomain: metaEnv.VITE_FIREBASE_AUTH_DOMAIN || 'the-wealthy-church-int.firebaseapp.com',
      projectId: metaEnv.VITE_FIREBASE_PROJECT_ID || 'the-wealthy-church-int',
      storageBucket: metaEnv.VITE_FIREBASE_STORAGE_BUCKET || 'the-wealthy-church-int.appspot.com',
      messagingSenderId: metaEnv.VITE_FIREBASE_MESSAGING_SENDER_ID,
      appId: metaEnv.VITE_FIREBASE_APP_ID,
      measurementId: metaEnv.VITE_FIREBASE_MEASUREMENT_ID,
    };
  }

  if (config) {
    const parsed = typeof config === 'string' ? JSON.parse(config) : config;
    if (parsed && (parsed.apiKey || parsed.projectId)) {
      if (!getApps().length) {
        app = initializeApp(parsed);
      } else {
        app = getApps()[0];
      }
      db = getFirestore(app);
      auth = getAuth(app);
      try {
        storage = getStorage(app);
      } catch (e) {
        console.warn('Storage init fallback:', e);
      }
      try {
        if (typeof window !== 'undefined' && parsed.measurementId) {
          analytics = getAnalytics(app);
        }
      } catch (e) {
        console.warn('Analytics init skipped');
      }
      isRealFirebase = true;
    }
  }
} catch (e) {
  console.log('Using local client-side persistence engine with Firestore fallback');
}

export { app, db, auth, storage, analytics, isRealFirebase };

export function trackEvent(eventName: string, eventParams?: Record<string, any>) {
  if (analytics) {
    try {
      firebaseLogEvent(analytics, eventName, eventParams);
    } catch (e) {
      console.debug('Analytics log error:', e);
    }
  }
}

export function handleFirestoreError(error: unknown, operationType: OperationType, path: string | null) {
  const currentUser = auth?.currentUser;
  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: currentUser?.uid,
      email: currentUser?.email,
      emailVerified: currentUser?.emailVerified,
      isAnonymous: currentUser?.isAnonymous,
    },
    operationType,
    path,
  };
  console.error('Firestore Error: ', JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}

export async function testConnection() {
  if (db) {
    try {
      await getDocFromServer(doc(db, 'test', 'connection'));
    } catch (error) {
      if (error instanceof Error && error.message.includes('the client is offline')) {
        console.error('Please check your Firebase configuration.');
      }
    }
  }
}

