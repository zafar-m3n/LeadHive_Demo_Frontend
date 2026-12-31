import React from "react";
import { Navigate } from "react-router-dom";
import token from "@/lib/utilities";

function PrivateRoute({ children, allowedRoles }) {
  if (!token.isAuthenticated() || token.isExpired()) {
    token.logout();
    return <Navigate to="/login" replace />;
  }

  const user = token.getUserData();
  const role = user?.role?.value;

  if (allowedRoles && !allowedRoles.includes(role)) {
    if (role === "admin") return <Navigate to="/admin/dashboard" replace />;
    if (role === "manager") return <Navigate to="/manager/dashboard" replace />;
    if (role === "sales_rep") return <Navigate to="/sales/dashboard" replace />;
    if (role === "retention") return <Navigate to="/retention/dashboard" replace />;

    return <Navigate to="/login" replace />;
  }

  return children;
}

export default PrivateRoute;
