// import { Auth } from "firebase/auth";
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
const firebaseConfig = {
  apiKey: "AIzaSyCI5VpUfYnh5b78iv8OcH3qUel5COXsNE8",
  authDomain: "ecomarce-5d6be.firebaseapp.com",
  projectId: "ecomarce-5d6be",
  storageBucket: "ecomarce-5d6be.firebasestorage.app",
  messagingSenderId: "1095454476232",
  appId: "1:1095454476232:web:2963174df587e8628fe2fd",
  measurementId: "G-C331E9539B"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
