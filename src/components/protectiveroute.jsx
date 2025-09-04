import React, { useContext } from "react";
import { Navigate, useLocation } from "react-router-dom";
import { AuthContext } from "./authcontext";

const ProtectedRoute = ({ children, allowedRoles }) => {
  const { token, role } = useContext(AuthContext);
  const location = useLocation();

  console.log("DEBUG ProtectedRoute:", { token, role, allowedRoles });

  // Check if user is logged in
  if (!token) {
    return <Navigate to="/loginpage" replace state={{ from: location }} />;
  }

  // Check if user's role is allowed
  if (allowedRoles && !allowedRoles.includes(role)) {
    return <Navigate to="/unauthorized" replace />;
  }

  // Otherwise allow access
  return children;
};

export default ProtectedRoute;

