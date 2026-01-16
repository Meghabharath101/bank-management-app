import { useState } from "react";
import { useNavigate } from "react-router-dom";

function AdminServices() {
  const navigate = useNavigate();

  const [requests, setRequests] = useState([
    {
      id: 1,
      name: "Rahul Sharma",
      serviceType: "Address Change",
      description: "Request to update residential address",
      status: "Pending",
    },
    {
      id: 2,
      name: "Anita Verma",
      serviceType: "Mobile Number Update",
      description: "Change registered mobile number",
      status: "In Progress",
    },
    {
      id: 3,
      name: "Mohammed Ali",
      serviceType: "Email Update",
      description: "Update registered email address",
      status: "Pending",
    },
    {
      id: 4,
      name: "Priya Nair",
      serviceType: "Nominee Addition",
      description: "Add nominee to savings account",
      status: "Completed",
    },
    {
      id: 5,
      name: "Suresh Kumar",
      serviceType: "Account Statement Request",
      description: "Request for last 6 months statement",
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
      <h2>Service Requests</h2>

      <table>
        <thead>
          <tr>
            <th>Customer Name</th>
            <th>Service Type</th>
            <th>Description</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {requests.map((req) => (
            <tr key={req.id}>
              <td>{req.name}</td>
              <td>{req.serviceType}</td>
              <td>{req.description}</td>
              <td className={`status-${req.status.toLowerCase().replace(" ", "")}`}>
                {req.status}
              </td>
              <td>
                {req.status === "Pending" && (
                  <button
                    className="approve-btn"
                    onClick={() => updateStatus(req.id, "In Progress")}
                  >
                    Start
                  </button>
                )}

                {req.status === "In Progress" && (
                  <button
                    className="approve-btn"
                    onClick={() => updateStatus(req.id, "Completed")}
                  >
                    Complete
                  </button>
                )}

                {req.status === "Completed" && <span>✔ Done</span>}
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

export default AdminServices;
