// src/components/ProtectedRoute.jsx
import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function ProtectedRoute({ children, requiredRole }) {
  const { user } = useAuth();

  // Если пользователь не авторизован → на login
  if (!user) {
    return <Navigate to="/login" replace />;
  }

  // Если роль указана и не совпадает → на главную
  if (requiredRole && user.role !== requiredRole) {
    return <Navigate to="/" replace />;
  }

  // Всё ок — показать контент
  return children;
}
