import { useAuth } from "../context/AuthContext";
import LogoutButton from "./LogoutButton";

export default function User({ isOpen, onClose }) {
  const { user } = useAuth();
  if (!isOpen) return null;

  const displayName = user?.fullName || "Admin User";
  const initials = displayName
    .split(" ")
    .map((n) => n[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <div
      className="fixed inset-0 z-[999] flex items-center justify-center bg-slate-950/60 backdrop-blur-sm p-4"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-md rounded-3xl border border-slate-200 bg-white p-6 shadow-2xl"
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 flex h-8 w-8 items-center justify-center rounded-xl border border-slate-200 text-slate-500 hover:bg-slate-100 hover:text-slate-900 transition"
          aria-label="Close profile"
        >
          <i className="bi bi-x-lg text-xs" />
        </button>

        <div className="flex flex-col items-center text-center">
          <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-gradient-to-br from-[#0F1C2E] to-sky-600 text-2xl font-extrabold text-white shadow-lg">
            {initials || "YL"}
          </div>

          <h3 className="mt-4 font-display text-xl font-bold text-slate-900">
            {displayName}
          </h3>
          <p className="text-sm text-slate-500">{user?.email || "Not signed in"}</p>

          <div className="mt-6 w-full rounded-2xl border border-slate-200 bg-slate-50 p-4 space-y-3 text-sm text-left">
            <div className="flex items-center justify-between">
              <span className="text-slate-500">Role</span>
              <span className="rounded-full bg-sky-100 px-3 py-0.5 text-xs font-semibold capitalize text-sky-700">
                {user?.role || "admin"}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-slate-500">Region</span>
              <span className="font-medium text-slate-800">{user?.city || "India"}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-slate-500">Status</span>
              <span className="rounded-full bg-emerald-100 px-3 py-0.5 text-xs font-semibold capitalize text-emerald-700">
                {user?.status || "active"}
              </span>
            </div>
          </div>

          <div className="mt-6 w-full flex justify-center">
            <LogoutButton className="w-full" />
          </div>
        </div>
      </div>
    </div>
  );
}
