import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider, signInWithPopup } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyDpqQPuzF4iCTl1_J0ph6BqDSaR3Vv629o",
  authDomain: "elfassy-stock-market.firebaseapp.com",
  projectId: "elfassy-stock-market",
  storageBucket: "elfassy-stock-market.firebasestorage.app",
  messagingSenderId: "75146366689",
  appId: "1:75146366689:web:57cf36bd2878801fa931a0",
  measurementId: "G-9NCN4226TV"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const googleProvider = new GoogleAuthProvider();

export const handleGoogleSignIn = async () => {
  try {
    const result = await signInWithPopup(auth, googleProvider);
    console.log("Logged in user:", result.user);
  } catch (error) {
    console.error("Auth error:", error);
  }
};
