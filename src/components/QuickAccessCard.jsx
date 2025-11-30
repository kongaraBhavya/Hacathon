import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useLoan } from "../context/LoanContext.jsx";

export default function QuickAccessCard() {
  const [tab, setTab] = useState("loan"); // login | loan | account
  const navigate = useNavigate();
  const { addLoan } = useLoan();

  const [name, setName] = useState("");
  const [purpose, setPurpose] = useState("");
  const [amount, setAmount] = useState("");
  const [msg, setMsg] = useState("");

  const go = (from) => navigate('/login?from=${from}');

  const handleSubmitLoan = () => {
    if (!name || !purpose || !amount) {
      setMsg("⚠ Please enter your name, purpose and amount.");
      return;
    }

    const loan = {
      id: Date.now(),
      name,
      purpose,
      amount,
      status: "Pending",
      date: new Date().toLocaleString(),
    };

    addLoan(loan);
    setMsg("✅ Loan request submitted. Admin can now review and approve.");
    setPurpose("");
    setAmount("");
  };

  return (
    <div className="form-box">
      <h2>Quick Access</h2>

      <div className="tabs">
        <button
          className={tab === "login" ? "tab active" : "tab"}
          onClick={() => {
            setTab("login");
            setMsg("");
          }}
        >
          Login
        </button>
        <button
          className={tab === "loan" ? "tab active" : "tab"}
          onClick={() => {
            setTab("loan");
            setMsg("");
          }}
        >
          Apply Loan
        </button>
        <button
          className={tab === "account" ? "tab active" : "tab"}
          onClick={() => {
            setTab("account");
            setMsg("");
          }}
        >
          Open Account
        </button>
      </div>

      {/* LOGIN TAB */}
      {tab === "login" && (
        <>
          <p className="mini-msg">
            Login to use net banking, view balances and manage your loans.
          </p>
          <button className="btn-primary" onClick={() => go("login")}>
            Go to Login Page
          </button>
        </>
      )}

      {/* APPLY LOAN TAB */}
      {tab === "loan" && (
        <>
          <input
            type="text"
            placeholder="Full Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <input
            type="text"
            placeholder="Purpose of Loan"
            value={purpose}
            onChange={(e) => setPurpose(e.target.value)}
          />
          <input
            type="number"
            placeholder="Loan Amount (₹)"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
          />

          <button className="btn-primary" onClick={handleSubmitLoan}>
            Submit Loan Request
          </button>
        </>
      )}

      {/* OPEN ACCOUNT TAB */}
      {tab === "account" && (
        <>
          <p className="mini-msg">
            You can open savings or current account. Continue to login to
            complete KYC.
          </p>
          <button
            className="btn-primary"
            onClick={() => go("open-account")}
          >
            Continue to Login
          </button>
        </>
      )}

      {msg && (
        <p className="mini-msg" style={{ marginTop: "8px" }}>
          {msg}
        </p>
      )}
    </div>
  );
}