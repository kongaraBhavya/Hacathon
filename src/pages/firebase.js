// src/firebase.js
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// If later you want Auth / Firestore:
// import { getAuth } from "firebase/auth";
// import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyB8irse4j3MRHpvYn2LYk_ZjN7oMMgIOs0",
  authDomain: "loan-management-27e71.firebaseapp.com",
  projectId: "loan-management-27e71",
  storageBucket: "loan-management-27e71.firebasestorage.app",
  messagingSenderId: "497267999258",
  appId: "1:497267999258:web:2e884f6f3872286fe107a3",
  measurementId: "G-715316ZPKJ"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Analytics only in browser (Vite/SSR safe)
let analytics = null;
if (typeof window !== "undefined") {
  analytics = getAnalytics(app);
}

// If you need these later:
// const auth = getAuth(app);
// const db = getFirestore(app);

export { app, analytics };