import React from "react";
import { Outlet } from "react-router-dom";
import logo from "../../assets/logo.png";
import "./index.css";

const AuthLayout = () => {
  return (
    <div className="signup-container d-flex">
      <div className="signup">
        <Outlet />
      </div>
    </div>
  );
};

export default AuthLayout;
