import { Navigate } from "react-router";
import { useAuthStore } from "../store/authStore";

export function ProtectedRoute({ children, redirectTo = "/login" }) {
  const { isLoggedIn } = useAuthStore();

  if (!isLoggedIn) {
    <Navigate to={redirectTo} replace />;
  }

  return children;
}
