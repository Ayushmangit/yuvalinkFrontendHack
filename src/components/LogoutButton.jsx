import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const LogoutButton = ({ className = "" }) => {
  const { logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate("/login");
  };

  return (
    <button
      onClick={handleLogout}
      className={`inline-flex items-center justify-center gap-2 rounded-xl bg-red-50 border border-red-200 px-5 py-2.5 text-sm font-semibold text-red-600 hover:bg-red-100 transition ${className}`}
    >
      <i className="bi bi-box-arrow-right" />
      <span>Sign Out</span>
    </button>
  );
};

export default LogoutButton;
