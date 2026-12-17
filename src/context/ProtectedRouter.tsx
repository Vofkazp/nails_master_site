import {Navigate, Outlet} from 'react-router';
import {ACCESS_TOKEN_KEY} from "@/context/functions.ts";

export const ProtectedRoute = () => {
  const isAuthenticated = Boolean(localStorage.getItem(ACCESS_TOKEN_KEY));
  if (!isAuthenticated) {
    return <Navigate to="/login" replace/>;
  }

  return <Outlet/>;
};