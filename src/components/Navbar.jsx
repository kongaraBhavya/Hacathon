import { Link, useNavigate } from "react-router-dom";

export default function Navbar() {
  const navigate = useNavigate();

  // Correct template literal usage
  const go = (from) => navigate('/login?from=${from}');

  return (
    <header className="navbar">
      <div
        className="nav-left"
        onClick={() => navigate("/")}
        style={{ cursor: "pointer" }}
      >
        <div className="logo-circle">AP</div>
        <div>
          <div className="bank-name">APGB – Demo</div>
          <small style={{ opacity: 0.7 }}>
            Andhra Pradesh Grameena Bank (Sample)
          </small>
        </div>
      </div>

      <nav className="nav-links">
        <Link to="/">Home</Link>
        <button className="nav-btn" onClick={() => go("loans")}>Loans</button>
        <button className="nav-btn" onClick={() => go("accounts")}>Accounts</button>
        <button className="nav-btn" onClick={() => go("digital")}>Digital</button>
        <button className="nav-btn" onClick={() => go("admin")}>Admin</button>
      </nav>

      <div className="nav-actions">
        <button className="btn-outline" onClick={() => go("net-banking")}>
          Net Banking
        </button>
        <button className="btn-primary" onClick={() => go("apply-loan")}>
          Apply Now
        </button>
      </div>
    </header>
  );
}