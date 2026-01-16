import { useState } from "react";
import { useNavigate } from "react-router-dom";

function AdminUserApprovals() {
  const navigate = useNavigate();

  const [users, setUsers] = useState([
   {
    id: 1,
    name: "Rahul Sharma",
    email: "rahul@gmail.com",
    mobile: "9876543210",
    accountType: "Savings",
    status: "Pending",
  },
  {
    id: 2,
    name: "Anita Verma",
    email: "anita@gmail.com",
    mobile: "9123456780",
    accountType: "Current",
    status: "Pending",
  },
  {
    id: 3,
    name: "Mohammed Ali",
    email: "ali@gmail.com",
    mobile: "9988776655",
    accountType: "Savings",
    status: "Pending",
  },
  {
    id: 4,
    name: "Priya Nair",
    email: "priya@gmail.com",
    mobile: "9012345678",
    accountType: "Savings",
    status: "Pending",
  },
  {
    id: 5,
    name: "Suresh Kumar",
    email: "suresh@gmail.com",
    mobile: "8899776655",
    accountType: "Current",
    status: "Pending",
  },
  {
    id: 6,
    name: "Neha Patel",
    email: "neha@gmail.com",
    mobile: "9345612789",
    accountType: "Savings",
    status: "Pending",
  }
]);

  const updateStatus = (id, status) => {
    setUsers(
      users.map((u) =>
        u.id === id ? { ...u, status } : u
      )
    );
  };

  return (
    <div className="admin-dashboard">
      <h2>User Registration Approvals</h2>

      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Mobile</th>
            <th>Account Type</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {users.map((u) => (
            <tr key={u.id}>
              <td>{u.name}</td>
              <td>{u.email}</td>
              <td>{u.mobile}</td>
              <td>{u.accountType}</td>
              <td className={`status-${u.status.toLowerCase()}`}>
                {u.status}
              </td>
              <td>
                {u.status === "Pending" && (
                  <>
                    <button
                      className="approve-btn"
                      onClick={() => updateStatus(u.id, "Approved")}
                    >
                      Approve
                    </button>
                    <button
                      className="reject-btn"
                      onClick={() => updateStatus(u.id, "Rejected")}
                    >
                      Reject
                    </button>
                  </>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <button className="back-btn" onClick={() => navigate("/admin/dashboard")}>
        Back
      </button>
    </div>
  );
}

export default AdminUserApprovals;
