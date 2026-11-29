import React, { useState } from 'react';
import { initializeApp } from "firebase/app";
import { getAuth, signInAnonymously, updateProfile } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyDpqQPuzF4iCTl1_J0ph6BqDSaR3Vv629o",
  authDomain: "elfassy-stock-market.firebaseapp.com",
  projectId: "elfassy-stock-market",
  storageBucket: "elfassy-stock-market.firebasestorage.app",
  messagingSenderId: "75146366689",
  appId: "1:75146366689:web:57cf36bd2878801fa931a0"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

export default function App() {
  const [username, setUsername] = useState("");
  const [user, setUser] = useState(null);

  const handleUsernameLogin = async (e) => {
    e.preventDefault();
    if (!username.trim()) return;
    try {
      // Sign in anonymously to Firebase
      const result = await signInAnonymously(auth);
      // Attach the custom username to their profile
      await updateProfile(result.user, { displayName: username });
      setUser(result.user);
    } catch (error) {
      console.error("Login error:", error);
    }
  };

  if (user) {
    return (
      <div style={{ textAlign: 'center', padding: '50px' }}>
        <h2>Welcome, {user.displayName}</h2>
        <p>You are logged into Elfassy Stock Market!</p>
      </div>
    );
  }

  return (
    <div style={{ textAlign: 'center', padding: '80px 20px', fontFamily: 'sans-serif' }}>
      <h2>Elfassy Stock Market</h2>
      <form onSubmit={handleUsernameLogin} style={{ marginTop: '20px' }}>
        <input 
          type="text" 
          placeholder="Enter your username" 
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          style={{ padding: '10px', fontSize: '16px', marginRight: '10px', borderRadius: '4px', border: '1px solid #ccc' }}
        />
        <button 
          type="submit"
          style={{ padding: '10px 20px', fontSize: '16px', backgroundColor: '#0070f3', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer' }}
        >
          Start Trading
        </button>
      </form>
    </div>
  );
}
