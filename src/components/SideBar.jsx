import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function SideBar({
  isOpen,
  onClose,
  onOpenNews,
  onChatClick,
  onProfileClick,
  onSettingsClick,
}) {
  const { logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate("/login");
  };

  const navItems = [
    { icon: "bi-grid-1x2-fill", label: "Dashboard", onClick: onClose },
    { icon: "bi-newspaper", label: "Disaster Feed", onClick: onOpenNews },
    { icon: "bi-chat-dots-fill", label: "Incident Chat", onClick: onChatClick },
    { icon: "bi-person-circle", label: "Profile", onClick: onProfileClick },
    { icon: "bi-gear-fill", label: "Settings", onClick: onSettingsClick },
  ];

  return (
    <>
      {/* MOBILE BACKDROP */}
      {isOpen && (
        <div
          onClick={onClose}
          className="fixed inset-0 z-40 bg-slate-950/60 backdrop-blur-sm lg:hidden"
        />
      )}

      {/* DESKTOP RAIL + MOBILE DRAWER */}
      <aside
        className={`fixed top-0 left-0 z-50 h-full bg-[#0B1523] text-slate-200 border-r border-white/10 flex flex-col justify-between transition-transform duration-300 w-64 lg:w-20 ${
          isOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
        }`}
      >
        <div>
          {/* BRAND */}
          <div className="flex items-center justify-between lg:justify-center px-5 lg:px-0 py-5 border-b border-white/10">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-sky-500 to-blue-600 text-white shadow-lg shadow-sky-500/20">
                <i className="bi bi-shield-fill-check text-lg" />
              </div>
              <span className="font-display text-lg font-bold text-white lg:hidden">
                YuvaLink
              </span>
            </div>
            <button
              onClick={onClose}
              className="lg:hidden text-slate-400 hover:text-white"
              aria-label="Close menu"
            >
              <i className="bi bi-x-lg text-lg" />
            </button>
          </div>

          {/* NAV ITEMS */}
          <nav className="p-3 space-y-1.5 mt-2">
            {navItems.map((item) => (
              <button
                key={item.label}
                onClick={item.onClick}
                title={item.label}
                className="group w-full flex items-center lg:justify-center gap-3 rounded-xl px-3.5 lg:px-0 py-3 text-sm font-medium text-slate-300 hover:bg-white/10 hover:text-white transition"
              >
                <i className={`bi ${item.icon} text-lg text-sky-400 group-hover:scale-110 transition`} />
                <span className="lg:hidden">{item.label}</span>
              </button>
            ))}
          </nav>
        </div>

        {/* LOGOUT */}
        <div className="p-3 border-t border-white/10">
          <button
            onClick={handleLogout}
            title="Sign Out"
            className="w-full flex items-center lg:justify-center gap-3 rounded-xl px-3.5 lg:px-0 py-3 text-sm font-medium text-red-300 hover:bg-red-500/15 hover:text-red-200 transition"
          >
            <i className="bi bi-box-arrow-right text-lg" />
            <span className="lg:hidden">Sign Out</span>
          </button>
        </div>
      </aside>
    </>
  );
}
