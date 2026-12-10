import { initializeApp, getApps, getApp } from 'firebase/app';
import {
  getAuth,
  GoogleAuthProvider,
  GithubAuthProvider,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  sendPasswordResetEmail,
  signInWithPopup,
  signOut,
  updateProfile,
  onAuthStateChanged
} from 'firebase/auth';

const firebaseConfig = {
  apiKey: "AIzaSyAepEwryXB-K04B42nExfNDgowIUmtdzXY",
  authDomain: "bridgemaker-736ff.firebaseapp.com",
  projectId: "bridgemaker-736ff",
  storageBucket: "bridgemaker-736ff.firebasestorage.app",
  messagingSenderId: "563064347119",
  appId: "1:563064347119:web:3aee02b9e1ecff9834fe1a",
  measurementId: "G-5M2R069NWE"
};

// Singleton Firebase App
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
const auth = getAuth(app);

// Google Auth Provider with account selection prompt
const googleProvider = new GoogleAuthProvider();
googleProvider.setCustomParameters({
  prompt: 'select_account'
});

const githubProvider = new GithubAuthProvider();

export {
  app,
  auth,
  googleProvider,
  githubProvider,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  sendPasswordResetEmail,
  signInWithPopup,
  signOut,
  updateProfile,
  onAuthStateChanged
};
