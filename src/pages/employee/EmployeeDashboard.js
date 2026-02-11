import React from "react";
import DashboardLayout from "../../layouts/DashboardLayout";
import "../../styles/dashboard.css";

const EmployeeDashboard = () => {
  return (
    <DashboardLayout>
      <h2>Employee Dashboard</h2>
      <div className="card-grid">
        <div className="card">Leave Balance: 12</div>
        <div className="card">Pending Requests: 2</div>
        <div className="card">Approved Leaves: 5</div>
      </div>
    </DashboardLayout>
  );
};

export default EmployeeDashboard;
