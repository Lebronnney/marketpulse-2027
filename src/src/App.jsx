
import React, { useState, useEffect } from "react";
import { initializeApp } from "firebase/app";
import {
  getAuth,
  GoogleAuthProvider,
  signInWithPopup,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  sendPasswordResetEmail,
  signOut,
  onAuthStateChanged,
  updateProfile,
} from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyDpqQPuzF4iCTl_1_J0ph6BqDSaR3Vv629o",
  authDomain: "elfassy-stock-market.firebaseapp.com",
  projectId: "elfassy-stock-market",
  storageBucket: "elfassy-stock-market.firebasestorage.app",
  messagingSenderId: "75146366689",
  appId: "1:75146366689:web:57cf36bd2878801fa931a0",
  measurementId: "G-9NCN4226TV",
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const googleProvider = new GoogleAuthProvider();

export default function App() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [mode, setMode] = useState("login");
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setLoading(false);
    });

    return unsubscribe;
  }, []);

  const handleGoogleLogin = async () => {
    setError("");
    setMessage("");
    setBusy(true);

    try {
      await signInWithPopup(auth, googleProvider);
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  };

  const handleEmailLogin = async (e) => {
    e.preventDefault();
    setError("");
    setMessage("");
    setBusy(true);

    try {
      await signInWithEmailAndPassword(auth, email.trim(), password);
    } catch (err) {
      setError(
        err.code === "auth/invalid-credential"
          ? "Incorrect email or password."
          : err.message
      );
    } finally {
      setBusy(false);
    }
  };

  const handleCreateAccount = async (e) => {
    e.preventDefault();
    setError("");
    setMessage("");
    setBusy(true);

    try {
      const result = await createUserWithEmailAndPassword(
        auth,
        email.trim(),
        password
      );

      if (username.trim()) {
        await updateProfile(result.user, {
          displayName: username.trim(),
        });
      }

      setMessage("Account created successfully!");
    } catch (err) {
      setError(
        err.code === "auth/email-already-in-use"
          ? "This email already has an account. Try signing in."
          : err.code === "auth/weak-password"
          ? "Your password must be at least 6 characters."
          : err.message
      );
    } finally {
      setBusy(false);
    }
  };

  const handleForgotPassword = async () => {
    setError("");
    setMessage("");

    if (!email.trim()) {
      setError("Enter your email first, then click Forgot Password.");
      return;
    }

    try {
      await sendPasswordResetEmail(auth, email.trim());
      setMessage("Password reset email sent. Check your inbox.");
    } catch (err) {
      setError(err.message);
    }
  };

  const handleLogout = async () => {
    await signOut(auth);
  };

  const styles = {
    page: {
      minHeight: "100vh",
      background: "#080d18",
      color: "#f8fafc",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      padding: "24px",
      fontFamily: "Inter, Arial, sans-serif",
    },
    card: {
      width: "100%",
      maxWidth: "420px",
      background: "#111827",
      border: "1px solid #253249",
      borderRadius: "20px",
      padding: "32px",
      boxShadow: "0 25px 80px rgba(0,0,0,0.4)",
    },
    input: {
      width: "100%",
      boxSizing: "border-box",
      padding: "14px",
      marginTop: "8px",
      borderRadius: "10px",
      border: "1px solid #334155",
      background: "#0b1220",
      color: "#ffffff",
      fontSize: "15px",
      outline: "none",
    },
    button: {
      width: "100%",
      padding: "14px",
      borderRadius: "10px",
      border: "none",
      background: "#2563eb",
      color: "white",
      fontWeight: "bold",
      fontSize: "15px",
      cursor: "pointer",
      marginTop: "16px",
    },
    googleButton: {
      width: "100%",
      padding: "14px",
      borderRadius: "10px",
      border: "1px solid #334155",
      background: "#ffffff",
      color: "#1f2937",
      fontWeight: "bold",
      fontSize: "15px",
      cursor: "pointer",
      marginTop: "16px",
    },
    label: {
      display: "block",
      marginTop: "16px",
      color: "#cbd5e1",
      fontSize: "14px",
    },
  };

  if (loading) {
    return (
      <div style={styles.page}>
        <p>Loading Elfassy Stock Market...</p>
      </div>
    );
  }

  if (user) {
    return (
      <div style={styles.page}>
        <div style={styles.card}>
          <h1 style={{ color: "#38bdf8", marginTop: 0 }}>
            Elfassy Stock Market
          </h1>
          <h2>Welcome{user.displayName ? `, ${user.displayName}` : ""}!</h2>
          <p style={{ color: "#94a3b8" }}>{user.email}</p>
          <p>You are signed in successfully.</p>
          <button style={styles.button} onClick={handleLogout}>
            Sign Out
          </button>
        </div>
      </div>
    );
  }

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <div style={{ textAlign: "center", marginBottom: "24px" }}>
          <div style={{ fontSize: "36px" }}>📈</div>
          <h1 style={{ color: "#38bdf8", marginBottom: "8px" }}>
            Elfassy Stock Market
          </h1>
          <p style={{ color: "#94a3b8", margin: 0 }}>
            Practice trading in the market
          </p>
        </div>

        <div style={{ display: "flex", gap: "8px" }}>
          <button
            onClick={() => {
              setMode("login");
              setError("");
              setMessage("");
            }}
            style={{
              ...styles.button,
              marginTop: 0,
              background: mode === "login" ? "#2563eb" : "#1e293b",
            }}
          >
            Sign In
          </button>

          <button
            onClick={() => {
              setMode("signup");
              setError("");
              setMessage("");
            }}
            style={{
              ...styles.button,
              marginTop: 0,
              background: mode === "signup" ? "#2563eb" : "#1e293b",
            }}
          >
            Create Account
          </button>
        </div>

        <form onSubmit={mode === "login" ? handleEmailLogin : handleCreateAccount}>
          {mode === "signup" && (
            <>
              <label style={styles.label}>Username</label>
              <input
                style={styles.input}
                type="text"
                placeholder="Choose a username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
                minLength={3}
                autoComplete="username"
              />
            </>
          )}

          <label style={styles.label}>Email</label>
          <input
            style={styles.input}
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            autoComplete="email"
          />

          <label style={styles.label}>Password</label>
          <div style={{ position: "relative" }}>
            <input
              style={{ ...styles.input, paddingRight: "75px" }}
              type={showPassword ? "text" : "password"}
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              minLength={6}
              autoComplete={mode === "login" ? "current-password" : "new-password"}
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              style={{
                position: "absolute",
                right: "10px",
                top: "16px",
                background: "transparent",
                border: "none",
                color: "#38bdf8",
                cursor: "pointer",
              }}
            >
              {showPassword ? "Hide" : "Show"}
            </button>
          </div>

          {mode === "login" && (
            <button
              type="button"
              onClick={handleForgotPassword}
              style={{
                display: "block",
                background: "transparent",
                border: "none",
                color: "#60a5fa",
                cursor: "pointer",
                marginTop: "12px",
                padding: 0,
              }}
            >
              Forgot password?
            </button>
          )}

          <button style={styles.button} disabled={busy}>
            {busy
              ? "Please wait..."
              : mode === "login"
              ? "Sign In"
              : "Create Account"}
          </button>
        </form>

        {error && (
          <p style={{ color: "#f87171", marginTop: "16px" }}>{error}</p>
        )}

        {message && (
          <p style={{ color: "#4ade80", marginTop: "16px" }}>{message}</p>
        )}

        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "12px",
            marginTop: "24px",
            color: "#64748b",
          }}
        >
          <div style={{ flex: 1, height: "1px", background: "#334155" }} />
          OR
          <div style={{ flex: 1, height: "1px", background: "#334155" }} />
        </div>

        <button
          style={styles.googleButton}
          onClick={handleGoogleLogin}
          disabled={busy}
        >
          <span style={{ marginRight: "10px" }}>🌐</span>
          Continue with Google
        </button>

        <p
          style={{
            fontSize: "12px",
            color: "#64748b",
            textAlign: "center",
            marginTop: "24px",
          }}
        >
          Your account is securely managed by Firebase.
        </p>
      </div>
    </div>
  );
}
