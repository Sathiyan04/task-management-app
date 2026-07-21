import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function ProtectedRoute({ children }) {
  const { isLoggedIn, loading } = useAuth();

  if (loading) {
    return <h2>Loading...</h2>;
  }

  return isLoggedIn ? children : <Navigate to="/login" replace />;
}