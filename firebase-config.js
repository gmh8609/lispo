// Firebase SDK Import (Modular v10)
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import { getAuth, GoogleAuthProvider } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";
import { getDatabase } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-database.js";

// আপনার LiSpo প্রজেক্টের কনফিগারেশন (apiKey-এর শেষের অংশটি আপনার Firebase Console থেকে মিলিয়ে নেবেন)
const firebaseConfig = {
  apiKey: "AIzaSyAXbzf7qRVGBb2ELfJmfot9dCUyFzEqGzQ",
  authDomain: "lispo-7a036.firebaseapp.com",
  databaseURL: "lispo-7a036.firebasestorage.app",
  projectId: "lispo-7a036",
  storageBucket: "lispo-7a036.firebasestorage.app",
  messagingSenderId: "906453808430",
  appId: "1:906453808430:web:be1ef93481aecb6041b6bf",
  measurementId: "G-PXG5JK6GNL"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();
export const db = getDatabase(app);