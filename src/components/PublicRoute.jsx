import React from "react";
import { Navigate } from "react-router-dom";
import token from "@/lib/utilities";

function PublicRoute({ children }) {
  if (token.isAuthenticated()) {
    const user = token.getUserData();
    const role = user?.role?.value;

    if (role === "admin") return <Navigate to="/admin/dashboard" replace />;
    if (role === "manager") return <Navigate to="/manager/dashboard" replace />;
    if (role === "sales_rep") return <Navigate to="/sales/dashboard" replace />;
    if (role === "retention") return <Navigate to="/retention/dashboard" replace />;

    return <Navigate to="/login" replace />;
  }

  return children;
}

export default PublicRoute;
