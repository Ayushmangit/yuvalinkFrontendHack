import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import AdminDashboard from "../context/AdminDashboard";
import VolunteerDashboard from "../context/VolunteerDashboard";

const ProtectedRoute = () => {
  const { user, role, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen bg-[#070E17] flex items-center justify-center text-slate-300">
        <div className="flex items-center gap-3 text-sm font-medium">
          <span className="h-5 w-5 rounded-full border-2 border-sky-400/30 border-t-sky-400 animate-spin" />
          <span>Loading command center...</span>
        </div>
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  if (role === "admin") {
    return <AdminDashboard />;
  }

  return <VolunteerDashboard />;
};

export default ProtectedRoute;
