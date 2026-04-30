// Import Firebase
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// Config dari Firebase kamu
const firebaseConfig = {
  apiKey: "AIzaSyChKzPwvCSeqJIMNWHnZqU3Z7N6nbqmLs4",
  authDomain: "klinik-prima-medika-f4f60.firebaseapp.com",
  projectId: "klinik-prima-medika-f4f60",
  storageBucket: "klinik-prima-medika-f4f60.firebasestorage.app",
  messagingSenderId: "944640366019",
  appId: "1:944640366019:web:8848da0965e69a1c27d976",
  measurementId: "G-238LLJSHJJ"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Auth & Database
export const auth = getAuth(app);
export const db = getFirestore(app);