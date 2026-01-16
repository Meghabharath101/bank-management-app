import { useState } from "react";
import { useNavigate } from "react-router-dom";

function AdminComplaints() {
  const navigate = useNavigate();

  const [complaints, setComplaints] = useState([
    {
      id: 1,
      name: "Rahul Sharma",
      type: "Complaint",
      subject: "Transaction Failed",
      message: "Amount debited but not credited to receiver",
      status: "Pending",
    },
    {
      id: 2,
      name: "Anita Verma",
      type: "Feedback",
      subject: "Mobile App Experience",
      message: "App is user friendly and easy to use",
      status: "Reviewed",
    },
    {
      id: 3,
      name: "Mohammed Ali",
      type: "Complaint",
      subject: "ATM Cash Not Received",
      message: "Cash not received but amount deducted",
      status: "In Progress",
    },
    {
      id: 4,
      name: "Priya Nair",
      type: "Complaint",
      subject: "Cheque Book Delay",
      message: "Cheque book not received after 10 days",
      status: "Pending",
    },
  ]);

  const updateStatus = (id, newStatus) => {
    setComplaints(
      complaints.map((c) =>
        c.id === id ? { ...c, status: newStatus } : c
      )
    );
  };

  return (
    <div className="admin-dashboard">
      <h2>Complaints & Feedback</h2>

      <table>
        <thead>
          <tr>
            <th>Customer Name</th>
            <th>Type</th>
            <th>Subject</th>
            <th>Message</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {complaints.map((c) => (
            <tr key={c.id}>
              <td>{c.name}</td>
              <td>{c.type}</td>
              <td>{c.subject}</td>
              <td>{c.message}</td>
              <td className={`status-${c.status.toLowerCase().replace(" ", "")}`}>
                {c.status}
              </td>
              <td>
                {c.status === "Pending" && (
                  <button
                    className="approve-btn"
                    onClick={() => updateStatus(c.id, "In Progress")}
                  >
                    Start
                  </button>
                )}

                {c.status === "In Progress" && (
                  <button
                    className="approve-btn"
                    onClick={() => updateStatus(c.id, "Resolved")}
                  >
                    Resolve
                  </button>
                )}

                {(c.status === "Resolved" || c.status === "Reviewed") && (
                  <span>✔ Done</span>
                )}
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

export default AdminComplaints;
