// src/pages/LoginPage.jsx
import { useLocation, useNavigate } from "react-router-dom";
import { useState } from "react";

function getPurposeMessage(from) {
  switch (from) {
    case "net-banking":
      return "You clicked Net Banking. Login to use online banking services.";
    case "apply-loan":
      return "You clicked Apply Loan. Login to submit and track your loan application.";
    case "open-account":
      return "You clicked Open Account. Login to open a new bank account.";
    case "view-interest":
      return "You clicked View Interest Rates. Login to see personalized interest rates.";
    case "loans":
      return "You opened the Loans section. Login to manage your loans.";
    case "accounts":
      return "You opened the Accounts section. Login to see your accounts.";
    case "digital":
      return "You opened Digital Banking. Login to use UPI, mobile & net banking.";
    case "admin":
      return "Admin area – login with admin credentials to review loan requests.";
    default:
      return "Please login or sign up to continue.";
  }
}

export default function LoginPage() {
  const location = useLocation();
  const navigate = useNavigate();
  const params = new URLSearchParams(location.search);
  const from = params.get("from") || "";

  const [mode, setMode] = useState("signin"); // "signin" | "signup"
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const purposeText = getPurposeMessage(from);

  const handleLogin = (e) => {
    e.preventDefault();
    setError("");

    if (!email || !password) {
      setError("Please enter both email and password.");
      return;
    }

    // 🔐 demo logic – no real authentication
    if (from === "admin") {
      // pretend only this email can open admin
      // you can remove this check if you want
      navigate("/admin");
    } else {
      // normal user → go back to home page
      navigate("/");
    }
  };

  const handleSignup = (e) => {
    e.preventDefault();
    setError("");

    if (!email || !password) {
      setError("Please enter email and password to register.");
      return;
    }

    // demo only – just redirect
    navigate("/");
  };

  return (
    <div className="login-page">
      <div className="login-card">
        <p className="login-purpose">{purposeText}</p>

        <div className="auth-tabs">
          <button
            className={mode === "signin" ? "auth-tab active" : "auth-tab"}
            onClick={() => {
              setMode("signin");
              setError("");
            }}
          >
            Sign In
          </button>
          <button
            className={mode === "signup" ? "auth-tab active" : "auth-tab"}
            onClick={() => {
              setMode("signup");
              setError("");
            }}
          >
            Sign Up
          </button>
        </div>

        {mode === "signin" ? (
          <form onSubmit={handleLogin}>
            <h2>Sign In</h2>
            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            {error && <p className="mini-msg" style={{ color: "red" }}>{error}</p>}
            <button type="submit" className="btn-primary auth-btn">
              Login
            </button>
          </form>
        ) : (
          <form onSubmit={handleSignup}>
            <h2>Create Account</h2>
            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <input
              type="password"
              placeholder="Create Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            {error && <p className="mini-msg" style={{ color: "red" }}>{error}</p>}
            <button type="submit" className="btn-primary auth-btn">
              Sign Up
            </button>
          </form>
        )}
      </div>
    </div>
  );
}