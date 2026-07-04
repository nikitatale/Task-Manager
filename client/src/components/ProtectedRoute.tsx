
import { Navigate, Outlet } from "react-router-dom";


import { useAppSelector } from "../store/hooks";

function ProtectedRoute({ adminOnly = false }: { adminOnly?: boolean }) {

  const { user, token } = useAppSelector((state) => state.auth);


  if (!token || !user) return <Navigate to="/login" replace />;

  if (adminOnly && user.role !== "admin") return <Navigate to="/dashboard" replace />;

  return <Outlet />;
}

export default ProtectedRoute;
