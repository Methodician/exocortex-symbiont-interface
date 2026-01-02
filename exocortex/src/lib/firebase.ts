import { initializeApp, getApps, getApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
};

// Initialize Firebase (singleton pattern)
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
const db = getFirestore(app);
const auth = getAuth(app);

// Connect to Emulators in Development
if (process.env.NODE_ENV === 'development') {
  // Dynamically import to avoid build-time issues if SDK isn't fully loaded
  import('firebase/firestore').then(({ connectFirestoreEmulator }) => {
    // Only connect if not already connected (check internal field or try/catch)
    // Simple try/catch block often safest for hot-reload
    try {
      connectFirestoreEmulator(db, 'localhost', 8080);
      console.log('Connected to Firestore Emulator');
    } catch (e) {
      // Ignore "already connected" errors
    }
  });

  import('firebase/auth').then(({ connectAuthEmulator }) => {
    try {
      connectAuthEmulator(auth, 'http://localhost:9099');
      console.log('Connected to Auth Emulator');
    } catch (e) {
      // Ignore
    }
  });
}

export { app, db, auth };
