import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import Login from "../pages/auth/Login";
import Register from "../pages/auth/Register";
import EmployeeDashboard from "../pages/employee/EmployeeDashboard";
import ApplyLeave from "../pages/employee/ApplyLeave";
import MyLeaves from "../pages/employee/MyLeaves";
import ManagerDashboard from "../pages/manager/ManagerDashboard";
import Approvals from "../pages/manager/Approvals";
import AdminDashboard from "../pages/admin/AdminDashboard";
import ManageUsers from "../pages/admin/ManageUsers";
import ManageLeaveTypes from "../pages/admin/ManageLeaveTypes";
import Holidays from "../pages/admin/Holidays";
import ProtectedRoute from "../auth/ProtectedRoute";
import NotFound from "../pages/NotFound";

const AppRoutes = () => {
  return (
    <Routes>
      {/* Public */}
      <Route path="/" element={<Navigate to="/login" />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      {/* Employee */}
      <Route path="/employee/dashboard" element={
        <ProtectedRoute role="EMPLOYEE">
          <EmployeeDashboard />
        </ProtectedRoute>
      } />
      <Route path="/employee/apply-leave" element={
        <ProtectedRoute role="EMPLOYEE">
          <ApplyLeave />
        </ProtectedRoute>
      } />
      <Route path="/employee/my-leaves" element={
        <ProtectedRoute role="EMPLOYEE">
          <MyLeaves />
        </ProtectedRoute>
      } />

      {/* Manager */}
      <Route path="/manager/dashboard" element={
        <ProtectedRoute role="MANAGER">
          <ManagerDashboard />
        </ProtectedRoute>
      } />
      <Route path="/manager/approvals" element={
        <ProtectedRoute role="MANAGER">
          <Approvals />
        </ProtectedRoute>
      } />

      {/* Admin */}
      <Route path="/admin/dashboard" element={
        <ProtectedRoute role="ADMIN">
          <AdminDashboard />
        </ProtectedRoute>
      } />
      <Route path="/admin/users" element={
        <ProtectedRoute role="ADMIN">
          <ManageUsers />
        </ProtectedRoute>
      } />
      <Route path="/admin/leave-types" element={
        <ProtectedRoute role="ADMIN">
          <ManageLeaveTypes />
        </ProtectedRoute>
      } />
      <Route path="/admin/holidays" element={
        <ProtectedRoute role="ADMIN">
          <Holidays />
        </ProtectedRoute>
      } />

      {/* Fallback */}
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
};

export default AppRoutes;
