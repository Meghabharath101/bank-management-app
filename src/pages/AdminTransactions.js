import { useState } from "react";
import { useNavigate } from "react-router-dom";

function AdminTransactions() {
  const navigate = useNavigate();

  const [transactions] = useState([
    {
      id: 1,
      user: "Rahul Sharma",
      type: "Transfer",
      amount: 25000,
      date: "27-03-2026",
      status: "Success",
    },
    {
      id: 2,
      user: "Anita Verma",
      type: "ATM Withdrawal",
      amount: 40000,
      date: "19-01-2026",
      status: "Success",
    },
    {
      id: 3,
      user: "Mohammed Ali",
      type: "Transfer",
      amount: 150000,
      date: "02-02-2026",
      status: "Flagged",
    },
    {
      id: 4,
      user: "Priya Nair",
      type: "UPI Payment",
      amount: 5000,
      date: "20-05-2026",
      status: "Success",
    },
    {
      id: 5,
      user: "Suresh Kumar",
      type: "Transfer",
      amount: 200000,
      date: "13-01-2026",
      status: "Flagged",
    },
  ]);

  return (
    <div className="admin-dashboard">
      <h2>Transactions Monitor</h2>

      <table>
        <thead>
          <tr>
            <th>User</th>
            <th>Transaction Type</th>
            <th>Amount (₹)</th>
            <th>Date</th>
            <th>Status</th>
          </tr>
        </thead>

        <tbody>
          {transactions.map((tx) => (
            <tr key={tx.id}>
              <td>{tx.user}</td>
              <td>{tx.type}</td>
              <td>{tx.amount}</td>
              <td>{tx.date}</td>
              <td
                className={`status-${tx.status.toLowerCase()}`}
              >
                {tx.status}
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <p style={{ marginTop: "15px", color: "#555" }}>
        * High-value or unusual transactions are flagged for admin review.
      </p>

      <button className="back-btn" onClick={() => navigate("/admin/dashboard")}>
        Back to Dashboard
      </button>
    </div>
  );
}

export default AdminTransactions;
