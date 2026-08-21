import { initializeApp, getApps, getApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY || "AIzaSyADGqwViDCEJYO5gsKbC3hrWrPJybLddIk",
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN || "schemeseva-49a30.firebaseapp.com",
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID || "schemeseva-49a30",
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET || "schemeseva-49a30.firebasestorage.app",
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID || "457341343926",
  appId: import.meta.env.VITE_FIREBASE_APP_ID || "1:457341343926:web:8af765dcdcbd4f6ab5ae17",
  measurementId: import.meta.env.VITE_FIREBASE_MEASUREMENT_ID || "G-XGR5QNTRM6"
};

export const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApp();
export const auth = getAuth(app);
export const db = getFirestore(app);