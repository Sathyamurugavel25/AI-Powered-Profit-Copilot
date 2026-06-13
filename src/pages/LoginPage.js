import React, { useState } from "react";

export default function LoginPage({ onLogin }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!name || !email || !password) {
      alert("Please fill all fields");
      return;
    }

    onLogin({
      name,
      email,
    });
  };

  return (
    <div style={styles.page}>
      <div style={styles.overlay}></div>

      <div style={styles.leftPanel}>
        <h1 style={styles.brandTitle}>📊 Profit Copilot</h1>

        <p style={styles.brandText}>
          AI Powered Seller Intelligence Platform
        </p>

        <div style={styles.featureBox}>
          <div>📈 Real-Time Profit Analytics</div>
          <div>🤖 AI Pricing Recommendations</div>
          <div>🚨 Smart Business Alerts</div>
          <div>📦 Inventory Intelligence</div>
        </div>
      </div>

      <form onSubmit={handleSubmit} style={styles.card}>
        <h2 style={styles.heading}>Welcome Back</h2>

        <p style={styles.subHeading}>
          Sign in to continue
        </p>

        <input
          style={styles.input}
          placeholder="Username"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          style={styles.input}
          type="email"
          placeholder="Email Address"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          style={styles.input}
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button type="submit" style={styles.button}>
          Login
        </button>

        <p style={styles.footer}>
          Secure AI Seller Dashboard
        </p>
      </form>
    </div>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    display: "flex",
    justifyContent: "space-around",
    alignItems: "center",
    background:
      "linear-gradient(135deg,#020617,#0f172a,#1e293b)",
    color: "white",
    position: "relative",
    overflow: "hidden",
  },

  overlay: {
    position: "absolute",
    width: "600px",
    height: "600px",
    borderRadius: "50%",
    background:
      "rgba(41,121,255,.15)",
    filter: "blur(120px)",
    top: "-100px",
    left: "-100px",
  },

  leftPanel: {
    width: "40%",
    zIndex: 2,
  },

  brandTitle: {
    fontSize: "52px",
    marginBottom: "10px",
  },

  brandText: {
    fontSize: "18px",
    color: "#cbd5e1",
    marginBottom: "30px",
  },

  featureBox: {
    display: "flex",
    flexDirection: "column",
    gap: "15px",
    fontSize: "18px",
    color: "#94a3b8",
  },

  card: {
    width: "430px",
    background: "rgba(17,24,39,.85)",
    backdropFilter: "blur(20px)",
    padding: "40px",
    borderRadius: "30px",
    border: "1px solid rgba(255,255,255,.1)",
    boxShadow:
      "0 25px 60px rgba(0,0,0,.4)",
    zIndex: 2,
  },

  heading: {
    textAlign: "center",
    fontSize: "32px",
    marginBottom: "5px",
  },

  subHeading: {
    textAlign: "center",
    color: "#94a3b8",
    marginBottom: "30px",
  },

  input: {
    width: "100%",
    padding: "15px",
    marginBottom: "15px",
    borderRadius: "14px",
    border: "1px solid #334155",
    background: "#1e293b",
    color: "white",
    fontSize: "15px",
    boxSizing: "border-box",
  },

  button: {
    width: "100%",
    padding: "15px",
    borderRadius: "14px",
    border: "none",
    background:
      "linear-gradient(90deg,#2979ff,#00c6ff)",
    color: "white",
    fontWeight: "700",
    fontSize: "16px",
    cursor: "pointer",
    marginTop: "10px",
  },

  footer: {
    textAlign: "center",
    marginTop: "20px",
    color: "#64748b",
    fontSize: "13px",
  },
};