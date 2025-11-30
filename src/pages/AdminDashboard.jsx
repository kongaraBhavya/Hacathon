import Navbar from "../components/Navbar.jsx";
import Footer from "../components/Footer.jsx";
import { useLoan } from "../context/LoanContext.jsx";

export default function AdminDashboard() {
  const { loans, updateStatus } = useLoan();

  return (
    <>
      <Navbar />

      <main className="section">
        <h1 className="section-title">Admin Dashboard</h1>
        <p style={{ marginBottom: "10px", fontSize: "0.9rem" }}>
          View and manage loan applications submitted by borrowers.
        </p>
      </main>

      <div className="table-wrapper">
        <div className="table-title">Loan Applications</div>
        <div className="table-scroll">
          <table>
            <thead>
              <tr>
                <th>Name</th>
                <th>Purpose</th>
                <th>Amount (₹)</th>
                <th>Status</th>
                <th>Applied On</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {loans.length === 0 && (
                <tr>
                  <td colSpan="6">No loans submitted yet.</td>
                </tr>
              )}

              {loans.map((loan) => (
                <tr key={loan.id}>
                  <td>{loan.name}</td>
                  <td>{loan.purpose}</td>
                  <td>{loan.amount}</td>
                  <td>{loan.status}</td>
                  <td>{loan.date}</td>
                  <td>
                    <button onClick={() => updateStatus(loan.id, "Approved")}>
                      Approve
                    </button>
                    <button onClick={() => updateStatus(loan.id, "Rejected")}>
                      Reject
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <Footer />
    </>
  );
}