

import React, { useContext } from "react";
import { Navigate } from "react-router-dom";
import { UserContext } from "./UserContext";

const ProtectedRoute = ({ children }) => {
  const { userInfo } = useContext(UserContext);

  // wait until userInfo is checked
  if (userInfo === null) return null;

  if (!userInfo?.id) {
    return <Navigate to="/login" replace />;
  }

  return children;
};

export default ProtectedRoute;
