import React from "react";
import { useAuth } from "../auth/AuthContext";
import "../styles/layout.css";

const Navbar = () => {
  const { user, logout } = useAuth();

  return (
    <div className="navbar">
      <h3>ViewHR</h3>
      <div className="navbar-right">
        <span>{user?.email}</span>
        <button className="btn-logout" onClick={logout}>
          Logout
        </button>
      </div>
    </div>
  );
};

export default Navbar;
