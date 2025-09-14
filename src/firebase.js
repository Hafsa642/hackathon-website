// Import the functions you need from the SDKs you need
// src/firebase.js
import { initializeApp } from "firebase/app";
import { getFirestore, serverTimestamp } from "firebase/firestore";
import { getAuth } from "firebase/auth";

// 🔑 Replace these with your actual Firebase config from Firebase Console
const firebaseConfig = {
  apiKey: "AIzaSyApkgqtMIbvPCV_2NnXEUdt7OPzx3I-zg4",
  authDomain: "hackathon-d319f.firebaseapp.com",
  projectId: "hackathon-d319f",
  storageBucket: "hackathon-d319f.firebasestorage.app",
  messagingSenderId: "806163879188",
  appId: "1:806163879188:web:9140ca1c172d0719171e01",
   measurementId: "G-RV8PLZTJ81"
};

const app = initializeApp(firebaseConfig);

// ✅ Initialize Firebase services
const db = getFirestore(app);
const auth = getAuth(app);

export { db, auth, serverTimestamp };
