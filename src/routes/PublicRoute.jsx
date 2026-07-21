import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function PublicRoute({ children }) {
  const { isLoggedIn, loading } = useAuth();

  if (loading) {
    return <h2>Loading...</h2>;
  }

  return isLoggedIn ? (
    <Navigate to="/dashboard" replace />
  ) : (
    children
  );
}