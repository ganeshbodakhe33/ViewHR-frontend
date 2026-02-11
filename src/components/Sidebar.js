import React from "react";
import { NavLink } from "react-router-dom";
import { useAuth } from "../auth/AuthContext";
import "../styles/layout.css";

const Sidebar = () => {
  const { user } = useAuth();

  return (
    <div className="sidebar">
      <h2 className="sidebar-logo">ViewHR</h2>

      {user?.role === "EMPLOYEE" && (
        <>
          <NavLink to="/employee/dashboard">Dashboard</NavLink>
          <NavLink to="/employee/apply-leave">Apply Leave</NavLink>
          <NavLink to="/employee/my-leaves">My Leaves</NavLink>
        </>
      )}

      {user?.role === "MANAGER" && (
        <>
          <NavLink to="/manager/dashboard">Dashboard</NavLink>
          <NavLink to="/manager/approvals">Approvals</NavLink>
          <NavLink to="/manager/team-calendar">Team Calendar</NavLink>
        </>
      )}

      {user?.role === "ADMIN" && (
        <>
          <NavLink to="/admin/dashboard">Dashboard</NavLink>
          <NavLink to="/admin/users">Manage Users</NavLink>
          <NavLink to="/admin/leave-types">Leave Types</NavLink>
          <NavLink to="/admin/holidays">Holidays</NavLink>
        </>
      )}
    </div>
  );
};

export default Sidebar;
