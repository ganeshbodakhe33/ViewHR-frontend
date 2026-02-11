import React from "react";
import DashboardLayout from "../../layouts/DashboardLayout";
import "../../styles/dashboard.css";

const ManagerDashboard = () => {
  return (
    <DashboardLayout>
      <h2>Manager Dashboard</h2>
      <div className="card-grid">
        <div className="card">Pending Approvals: 4</div>
        <div className="card">Team Members: 6</div>
      </div>
    </DashboardLayout>
  );
};

export default ManagerDashboard;
