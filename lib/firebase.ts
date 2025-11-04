import { initializeApp, getApps, FirebaseApp } from 'firebase/app';
import { getAuth, Auth, User } from 'firebase/auth';

const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
};

// Initialize Firebase
let app: FirebaseApp;
let auth: Auth;

if (typeof window !== 'undefined') {
  app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApps()[0];
  auth = getAuth(app);
}

export { auth };

export const getCurrentUserId = (): string => {
  if (typeof window !== 'undefined' && auth?.currentUser) {
    return auth.currentUser.uid;
  }
  return 'anonymous';
};

export const getCurrentUser = (): User | null => {
  if (typeof window !== 'undefined' && auth) {
    return auth.currentUser;
  }
  return null;
};

