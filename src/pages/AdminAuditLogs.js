import { useState } from "react";
import { useNavigate } from "react-router-dom";

function AdminAuditLogs() {
  const navigate = useNavigate();

  const [logs] = useState([
    {
      id: 1,
      user: "Admin",
      action: "Admin logged in",
      date: "2026-01-12",
      time: "10:05 AM",
    },
    {
      id: 2,
      user: "Admin",
      action: "Approved user registration (Rahul Sharma)",
      date: "2026-01-12",
      time: "10:15 AM",
    },
    {
      id: 3,
      user: "Admin",
      action: "Disabled account (Mohammed Ali)",
      date: "2026-01-11",
      time: "04:30 PM",
    },
    {
      id: 4,
      user: "Admin",
      action: "Approved loan request (Anita Verma)",
      date: "2026-01-11",
      time: "03:20 PM",
    },
    {
      id: 5,
      user: "System",
      action: "Flagged high-value transaction (₹2,00,000)",
      date: "2026-01-11",
      time: "01:45 PM",
    },
    {
      id: 6,
      user: "Admin",
      action: "Generated transaction report",
      date: "2026-01-10",
      time: "11:10 AM",
    },
  ]);

  return (
    <div className="admin-dashboard">
      <h2>Audit Logs</h2>

      <table>
        <thead>
          <tr>
            <th>User / System</th>
            <th>Action Performed</th>
            <th>Date</th>
            <th>Time</th>
          </tr>
        </thead>

        <tbody>
          {logs.map((log) => (
            <tr key={log.id}>
              <td>{log.user}</td>
              <td>{log.action}</td>
              <td>{log.date}</td>
              <td>{log.time}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <p style={{ marginTop: "15px", color: "#555" }}>
        * Audit logs are maintained for security, compliance, and monitoring purposes.
      </p>

      <button className="back-btn" onClick={() => navigate("/admin/dashboard")}>
        Back to Dashboard
      </button>
    </div>
  );
}

export default AdminAuditLogs;
