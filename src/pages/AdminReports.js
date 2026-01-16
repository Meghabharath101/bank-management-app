import { useState } from "react";
import { useNavigate } from "react-router-dom";

function AdminReports() {
  const navigate = useNavigate();

  const [reports] = useState([
    {
      id: 1,
      reportType: "Transaction Report",
      description: "Summary of daily transactions",
      generatedOn: "2026-01-12",
      status: "Available",
    },
    {
      id: 2,
      reportType: "User Accounts Report",
      description: "Active and disabled customer accounts",
      generatedOn: "2026-01-12",
      status: "Available",
    },
    {
      id: 3,
      reportType: "Loan Requests Report",
      description: "Approved and rejected loan applications",
      generatedOn: "2026-01-11",
      status: "Available",
    },
    {
      id: 4,
      reportType: "Service Requests Report",
      description: "Pending and completed service requests",
      generatedOn: "2026-01-11",
      status: "Available",
    },
  ]);

  return (
    <div className="admin-dashboard">
      <h2>Reports</h2>

      <table>
        <thead>
          <tr>
            <th>Report Type</th>
            <th>Description</th>
            <th>Generated On</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {reports.map((rep) => (
            <tr key={rep.id}>
              <td>{rep.reportType}</td>
              <td>{rep.description}</td>
              <td>{rep.generatedOn}</td>
              <td className="status-approved">{rep.status}</td>
              <td>
                <button
                    className="approve-btn"
                    onClick={() =>
                         alert("Report downloaded successfully (demo)")
                     }
                >
                  Download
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

export default AdminReports;
