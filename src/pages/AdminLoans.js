import { useState } from "react";
import { useNavigate } from "react-router-dom";

function AdminLoans() {
  const navigate = useNavigate();

  const [requests, setRequests] = useState([
    {
      id: 1,
      name: "Rahul Sharma",
      requestType: "Loan",
      details: "Personal Loan - ₹5,00,000",
      status: "Pending",
    },
    {
      id: 2,
      name: "Anita Verma",
      requestType: "ATM Card",
      details: "New Debit Card Request",
      status: "Pending",
    },
    {
      id: 3,
      name: "Mohammed Ali",
      requestType: "Cheque Book",
      details: "25 Leaves Cheque Book",
      status: "Approved",
    },
    {
      id: 4,
      name: "Priya Nair",
      requestType: "Loan",
      details: "Home Loan - ₹25,00,000",
      status: "Rejected",
    },
    {
      id: 5,
      name: "Suresh Kumar",
      requestType: "ATM Card",
      details: "Replacement ATM Card",
      status: "Pending",
    },
  ]);

  const updateStatus = (id, newStatus) => {
    setRequests(
      requests.map((req) =>
        req.id === id ? { ...req, status: newStatus } : req
      )
    );
  };

  return (
    <div className="admin-dashboard">
      <h2>Requests Approval</h2>

      <table>
        <thead>
          <tr>
            <th>Customer Name</th>
            <th>Request Type</th>
            <th>Details</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {requests.map((req) => (
            <tr key={req.id}>
              <td>{req.name}</td>
              <td>{req.requestType}</td>
              <td>{req.details}</td>
              <td className={`status-${req.status.toLowerCase()}`}>
                {req.status}
              </td>
              <td>
                {req.status === "Pending" && (
                  <>
                    <button
                      className="approve-btn"
                      onClick={() => updateStatus(req.id, "Approved")}
                    >
                      Approve
                    </button>
                    <button
                      className="reject-btn"
                      onClick={() => updateStatus(req.id, "Rejected")}
                    >
                      Reject
                    </button>
                  </>
                )}

                {req.status !== "Pending" && <span>✔ Done</span>}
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

export default AdminLoans;
