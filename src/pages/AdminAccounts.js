import { useState } from "react";
import { useNavigate } from "react-router-dom";

function AdminAccounts() {
  const navigate = useNavigate();

  const [accounts, setAccounts] = useState([
    {
      id: 1,
      name: "Rahul Sharma",
      accountNumber: "UTB1001",
      accountType: "Savings",
      balance: 45000,
      status: "Active",
    },
    {
      id: 2,
      name: "Anita Verma",
      accountNumber: "UTB1002",
      accountType: "Current",
      balance: 120000,
      status: "Active",
    },
    {
      id: 3,
      name: "Mohammed Ali",
      accountNumber: "UTB1003",
      accountType: "Savings",
      balance: 30000,
      status: "Disabled",
    },
    {
      id: 4,
      name: "Priya Nair",
      accountNumber: "UTB1004",
      accountType: "Savings",
      balance: 67000,
      status: "Active",
    },
    {
      id: 5,
      name: "Suresh Kumar",
      accountNumber: "UTB1005",
      accountType: "Current",
      balance: 98000,
      status: "Disabled",
    },
  ]);

  const toggleStatus = (id) => {
    setAccounts(
      accounts.map((acc) =>
        acc.id === id
          ? {
              ...acc,
              status: acc.status === "Active" ? "Disabled" : "Active",
            }
          : acc
      )
    );
  };

  return (
    <div className="admin-dashboard">
      <h2>Account Management</h2>

      <table>
        <thead>
          <tr>
            <th>Customer Name</th>
            <th>Account No</th>
            <th>Account Type</th>
            <th>Balance (₹)</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {accounts.map((acc) => (
            <tr key={acc.id}>
              <td>{acc.name}</td>
              <td>{acc.accountNumber}</td>
              <td>{acc.accountType}</td>
              <td>{acc.balance}</td>
              <td className={`status-${acc.status.toLowerCase()}`}>
                {acc.status}
              </td>
              <td>
                <button
                  className={
                    acc.status === "Active" ? "reject-btn" : "approve-btn"
                  }
                  onClick={() => toggleStatus(acc.id)}
                >
                  {acc.status === "Active" ? "Disable" : "Enable"}
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <button className="back-btn" onClick={() => navigate("/admin/dashboard")}>
        Back to Dashboard
      </button>
    </div>
  );
}

export default AdminAccounts;
