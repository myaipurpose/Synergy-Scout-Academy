import { initializeApp } from "firebase/app";
import { getFirestore, doc, setDoc, getDoc, updateDoc, collection, getDocs, query } from "firebase/firestore";
import { getAuth, signInWithEmailAndPassword, createUserWithEmailAndPassword, signOut, onAuthStateChanged, GoogleAuthProvider, signInWithPopup } from "firebase/auth";

export const firebaseConfig = {
  apiKey: "AIzaSyDRprZ3-__GUQO_1X4pF-Hpda9Lec7jrFU",
  authDomain: "synergy-scout-academy.firebaseapp.com",
  projectId: "synergy-scout-academy",
  storageBucket: "synergy-scout-academy.firebasestorage.app",
  messagingSenderId: "361905744513",
  appId: "1:361905744513:web:b172019b3fac1e9795bb80",
  measurementId: "G-V8Y5Q7LMWZ"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();
