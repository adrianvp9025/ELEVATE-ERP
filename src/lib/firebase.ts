'use client';

// Import the functions you need from the SDKs you need
import { initializeApp, getApps, getApp, type FirebaseOptions } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

// Your web app's Firebase configuration is read from environment variables
const firebaseConfig: FirebaseOptions = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID
};

// Function to check if the Firebase config has valid, non-placeholder values
function isFirebaseConfigValid(config: FirebaseOptions): boolean {
  return !!(
    config.apiKey && config.apiKey !== 'your-api-key' &&
    config.authDomain &&
    config.projectId
  );
}

let app;
let isFirebaseConnected = false;

// Initialize Firebase only if the config is valid
if (isFirebaseConfigValid(firebaseConfig)) {
  try {
    if (!getApps().length) {
      app = initializeApp(firebaseConfig);
    } else {
      app = getApp();
    }
    isFirebaseConnected = true;
  } catch (e) {
    console.error("Failed to initialize Firebase with provided config.", e);
  }
} else {
  // This warning is helpful for developers cloning the repository
  console.warn("Firebase config is missing or invalid. App will run in offline mode.");
}

// Ensure app is initialized before getting services
const db = isFirebaseConnected ? getFirestore(app) : null;
const auth = isFirebaseConnected ? getAuth(app) : null;
const storage = isFirebaseConnected ? getStorage(app) : null;

export { app, db, auth, storage, isFirebaseConnected };
