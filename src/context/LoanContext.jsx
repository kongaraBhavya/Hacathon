import { createContext, useContext, useState } from "react";

const LoanContext = createContext();

export const useLoan = () => useContext(LoanContext);

export function LoanProvider({ children }) {
  const [loans, setLoans] = useState(() => {
    const saved = localStorage.getItem("loans");
    return saved ? JSON.parse(saved) : [];
  });

  const addLoan = (loan) => {
    const updated = [...loans, loan];
    setLoans(updated);
    localStorage.setItem("loans", JSON.stringify(updated));
  };

  const updateStatus = (id, status) => {
    const updated = loans.map((loan) =>
      loan.id === id ? { ...loan, status } : loan
    );
    setLoans(updated);
    localStorage.setItem("loans", JSON.stringify(updated));
  };

  return (
    <LoanContext.Provider value={{ loans, addLoan, updateStatus }}>
      {children}
    </LoanContext.Provider>
  );
}