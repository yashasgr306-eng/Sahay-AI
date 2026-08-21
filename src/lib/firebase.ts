import { initializeApp } from 'firebase/app';
import { getAuth, GoogleAuthProvider } from 'firebase/auth';

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "GEMINI_API_KEY",
  authDomain: "schemeseva-49a30.firebaseapp.com",
  projectId: "schemeseva-49a30",
  storageBucket: "schemeseva-49a30.firebasestorage.app",
  messagingSenderId: "457341343926",
  appId: "1:457341343926:web:8af765dcdcbd4f6ab5ae17",
  measurementId: "G-XGR5QNTRM6"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();
