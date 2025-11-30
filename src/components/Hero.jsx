// src/components/Hero.jsx
import React from "react";
import { useNavigate } from "react-router-dom";
import { useLoan } from "../context/LoanContext.jsx";
import QuickAccessCard from "./QuickAccessCard.jsx";

export default function Hero() {
  const navigate = useNavigate();
  const { loans } = useLoan();

  const go = (from) => {
    navigate('/login?from=${from}');
  };

  const pending = loans.filter((l) => l.status === "Pending").length;
  const approved = loans.filter((l) => l.status === "Approved").length;

  return (
    <main className="hero">
      <section>
        <h1 className="hero-title">
          Trusted banking for every village &amp; every dream 🌾🏠
        </h1>
        <p className="hero-subtitle">
          Open savings accounts, apply for loans and access digital banking
          through this demo interface.
        </p>

        <div className="hero-badges">
          <span className="badge">24x7 Support</span>
          <span className="badge">Secure Banking</span>
          <span className="badge">UPI &amp; Mobile</span>
        </div>

        <div className="hero-actions">
          <button className="btn-primary" onClick={() => go("open-account")}>
            Open Savings Account
          </button>
          <button className="btn-outline" onClick={() => go("view-interest")}>
            View Interest Rates
          </button>
        </div>
      </section>

      <aside className="hero-right">
        <QuickAccessCard />

        <div className="request-card">
          <h3>📩 Requests Overview</h3>
          <p>Total Applications: {loans.length}</p>
          <p>Pending: {pending}</p>
          <p>Approved: {approved}</p>

          <button className="btn-primary" onClick={() => navigate("/admin")}>
            Review in Admin
          </button>
        </div>
      </aside>
    </main>
  );
}