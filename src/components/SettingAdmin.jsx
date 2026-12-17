import { useState } from "react";

export default function SettingAdmin({ isOpen, onClose }) {
  const [darkMode, setDarkMode] = useState(false);
  const [notifications, setNotifications] = useState(true);
  const [emailAlerts, setEmailAlerts] = useState(false);
  const [language, setLanguage] = useState("English");
  const [saved, setSaved] = useState(false);

  if (!isOpen) return null;

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => {
      setSaved(false);
      onClose();
    }, 600);
  };

  return (
    <div
      className="fixed inset-0 z-[999] flex items-center justify-center bg-slate-950/60 backdrop-blur-sm p-4"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-md rounded-3xl border border-slate-200 bg-white p-6 shadow-2xl"
      >
        <div className="flex items-center justify-between pb-4 border-b border-slate-100">
          <div>
            <h2 className="font-display text-lg font-bold text-slate-900">
              Control Room Settings
            </h2>
            <p className="text-xs text-slate-500">
              Manage alerts and display preferences
            </p>
          </div>
          <button
            onClick={onClose}
            className="flex h-8 w-8 items-center justify-center rounded-xl border border-slate-200 text-slate-500 hover:bg-slate-100 hover:text-slate-900 transition"
          >
            <i className="bi bi-x-lg text-xs" />
          </button>
        </div>

        <div className="py-5 space-y-4 text-sm">
          {[
            {
              label: "High-Contrast Dark Mode",
              desc: "Prefer dark slate workspace",
              checked: darkMode,
              onChange: setDarkMode,
            },
            {
              label: "Live Disaster Notifications",
              desc: "Instant alerts when new incidents arrive",
              checked: notifications,
              onChange: setNotifications,
            },
            {
              label: "Email Digest Alerts",
              desc: "Daily summary of volunteer dispatches",
              checked: emailAlerts,
              onChange: setEmailAlerts,
            },
          ].map((setting) => (
            <label
              key={setting.label}
              className="flex items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-slate-50/70 p-3.5 cursor-pointer hover:bg-slate-100/70 transition"
            >
              <div>
                <p className="font-semibold text-slate-800">{setting.label}</p>
                <p className="text-xs text-slate-500">{setting.desc}</p>
              </div>
              <input
                type="checkbox"
                checked={setting.checked}
                onChange={(e) => setting.onChange(e.target.checked)}
                className="h-4 w-4 accent-sky-600 rounded"
              />
            </label>
          ))}

          <div className="pt-2">
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1.5">
              Interface Language
            </label>
            <select
              value={language}
              onChange={(e) => setLanguage(e.target.value)}
              className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-800 focus:border-sky-500 focus:outline-none"
            >
              <option>English</option>
              <option>Hindi</option>
            </select>
          </div>
        </div>

        <button
          onClick={handleSave}
          className="w-full rounded-xl bg-gradient-to-r from-sky-600 to-blue-700 py-2.5 text-sm font-semibold text-white shadow-md hover:brightness-110 transition"
        >
          {saved ? "Saved ✓" : "Save Settings"}
        </button>
      </div>
    </div>
  );
}
