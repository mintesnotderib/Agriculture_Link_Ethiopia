import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

const ProtectedRoute = ({ allowedRoles }) => {
  const { user } = useAuth();

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  if (allowedRoles && !allowedRoles.includes(user.role)) {
    const dashboards = {
      farmer: "/farmer/dashboard",
      buyer: "/buyer/dashboard",
      admin: "/admin/dashboard"
    };

    return <Navigate to={dashboards[user.role] || "/"} replace />;
  }

  return <Outlet />;
};

export default ProtectedRoute;