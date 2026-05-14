import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

// Paste YOUR unique config object here from the Firebase console
const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "wrapit-xxxxx.firebaseapp.com",
  projectId: "wrapit-xxxxx",
  storageBucket: "wrapit-xxxxx.appspot.com",
  messagingSenderId: "123456789",
  appId: "1:123456789:web:abcdef",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Cloud Firestore and get a reference to the service
export const db = getFirestore(app);
