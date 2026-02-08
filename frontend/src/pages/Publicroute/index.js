import React from "react";
import { Navigate } from "react-router-dom";

const Publicroutes = ({ children }) => {
  const jwtToken = localStorage.getItem("token");

  if (jwtToken) {
    return <Navigate to="/dashboard" replace />;
  }

  return children;
};

export default Publicroutes;
