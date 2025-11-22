// lib/firebase.ts

import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";

// Your Firebase config
const firebaseConfig = {
  apiKey: "AIzaSyCuXDRAyQxp8Fti46UiAOE5_Qmd6AGv60w",
  authDomain: "tracking-agent-8629c.firebaseapp.com",
  projectId: "tracking-agent-8629c",
  storageBucket: "tracking-agent-8629c.firebasestorage.app",
  messagingSenderId: "1014653131088",
  appId: "1:1014653131088:web:b5d0705523b49bd2f73455"
};

// Initialize Firebase once
const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);
export const auth = getAuth(app);
