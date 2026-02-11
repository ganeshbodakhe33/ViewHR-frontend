import React from "react";
import DashboardLayout from "../../layouts/DashboardLayout";
import "../../styles/dashboard.css";

const AdminDashboard = () => {
  return (
    <DashboardLayout>
      <h2>Admin Dashboard</h2>
      <div className="card-grid">
        <div className="card">Total Employees: 25</div>
        <div className="card">Leave Types: 4</div>
        <div className="card">Holidays: 12</div>
      </div>
    </DashboardLayout>
  );
};

export default AdminDashboard;
