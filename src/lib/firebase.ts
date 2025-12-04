import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
  apiKey: "AIzaSyBonc7M-_oMN0g_LSF0TkhaZQ-QAANoM_E",
  authDomain: "d-code-3ca68.firebaseapp.com",
  projectId: "d-code-3ca68",
  storageBucket: "d-code-3ca68.firebasestorage.app",
  messagingSenderId: "1060291669190",
  appId: "1:1060291669190:web:b961f194d233628e937bc7"
};


// Initialize Firebase
export const app = initializeApp(firebaseConfig);
export const db = getFirestore();
export const auth = getAuth();
export const storage = getStorage();