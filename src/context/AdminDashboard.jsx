import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import DetailsModal from "../components/DetailsModal";
import StatsPanel from "../components/StatsPanel";
import SideBar from "../components/SideBar";
import Chat from "../components/Chat";
import User from "../components/User";
import NewsFeed from "../components/NewsFeed";
import SettingAdmin from "../components/SettingAdmin";
import CrisisMap from "../components/CrisisMap";

const HERO_SLIDES = [
  {
    src: "/d1.jpg",
    tag: "Emergency Response",
    title: "Real-Time Disaster Coordination Across India",
    subtitle: "Verify incoming alerts, mobilize local squads, and track field progress.",
  },
  {
    src: "/d3.jpg",
    tag: "Field Readiness",
    title: "Rapid Volunteer Dispatch & Team Formation",
    subtitle: "Match verified skills to affected cities within minutes.",
  },
  {
    src: "/d4.jpg",
    tag: "Medical & Relief",
    title: "Structured Logistics & Relief Operations",
    subtitle: "Prevent resource duplication with centralized incident tracking.",
  },
  {
    src: "/d5.jpg",
    tag: "Community Resilience",
    title: "Connected Control Room & Field Leadership",
    subtitle: "Keep team leaders aligned through dedicated incident channels.",
  },
];

export default function AdminDashboard() {
  const { token, user } = useAuth();

  const [settingsOpen, setSettingsOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [index, setIndex] = useState(0);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [showAllFeed, setShowAllFeed] = useState(false);
  const [chatOpen, setChatOpen] = useState(false);
  const [allNews, setAllNews] = useState([]);

  const [showDetails, setShowDetails] = useState(false);
  const [selectedIncident, setSelectedIncident] = useState(null);
  const [city, setCity] = useState("");
  const [severity, setSeverity] = useState("High");
  const [activating, setActivating] = useState(false);
  const [modalError, setModalError] = useState("");

  const [showManualModal, setShowManualModal] = useState(false);
  const [manualForm, setManualForm] = useState({
    name: "",
    city: "",
    severity: "Critical",
    description: "",
  });

  const [feedback, setFeedback] = useState(null);
  const [refreshKey, setRefreshKey] = useState(0);
  const [mapData, setMapData] = useState({ incidents: [], volunteers: [] });

  const next = () => setIndex((prev) => (prev + 1) % HERO_SLIDES.length);
  const prev = () =>
    setIndex((prev) => (prev === 0 ? HERO_SLIDES.length - 1 : prev - 1));

  const handleActivateClick = (item) => {
    setSelectedIncident(item);
    setModalError("");
    setSeverity("High");
    setShowAllFeed(false);
    setShowDetails(true);
  };

  const handleActivateIncident = async () => {
    if (!token) {
      setModalError("Not authenticated. Please sign in again.");
      return;
    }
    if (!city.trim()) {
      setModalError("Please enter the affected city.");
      return;
    }

    try {
      setActivating(true);
      setModalError("");
      const res = await fetch("http://localhost:3333/incidents", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          name: selectedIncident.title,
          description: selectedIncident.description || "No description provided",
          city: city.trim(),
          severity,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        setModalError(data.message || "Activation failed.");
        return;
      }

      setFeedback({
        type: "success",
        text: `Incident activated for ${city.trim()} (${severity}).`,
      });
      setRefreshKey((k) => k + 1);
      setShowDetails(false);
      setCity("");
    } catch (err) {
      console.error(err);
      setModalError("Unable to reach backend server.");
    } finally {
      setActivating(false);
    }
  };

  const handleManualCreate = async (e) => {
    e.preventDefault();
    if (!token) return;

    try {
      setActivating(true);
      setModalError("");
      const res = await fetch("http://localhost:3333/incidents", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(manualForm),
      });

      const data = await res.json();
      if (!res.ok) {
        setModalError(data.message || "Failed to create incident.");
        return;
      }

      setFeedback({
        type: "success",
        text: `Manual incident "${manualForm.name}" created for ${manualForm.city}.`,
      });
      setRefreshKey((k) => k + 1);
      setShowManualModal(false);
      setManualForm({ name: "", city: "", severity: "Critical", description: "" });
    } catch (err) {
      console.error(err);
      setModalError("Unable to reach backend server.");
    } finally {
      setActivating(false);
    }
  };

  const activeSlide = HERO_SLIDES[index];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex">
      <SideBar
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        onOpenNews={() => {
          setShowAllFeed(true);
          setSidebarOpen(false);
        }}
        onChatClick={() => {
          setChatOpen(true);
          setSidebarOpen(false);
        }}
        onProfileClick={() => {
          setProfileOpen(true);
          setSidebarOpen(false);
        }}
        onSettingsClick={() => {
          setSettingsOpen(true);
          setSidebarOpen(false);
        }}
      />

      <div className="flex-1 flex flex-col min-w-0 lg:pl-20">
        {/* TOP COMMAND BAR */}
        <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/85 backdrop-blur-xl">
          <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8 py-3.5 gap-3">
            <div className="flex items-center gap-3">
              <button
                onClick={() => setSidebarOpen(true)}
                className="lg:hidden inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 hover:bg-slate-100 transition"
                aria-label="Open navigation"
              >
                <i className="bi bi-list text-xl" />
              </button>

              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[#0F1C2E] to-sky-600 text-white shadow-sm">
                  <i className="bi bi-shield-fill-check" />
                </div>
                <div>
                  <h1 className="font-display text-base sm:text-lg font-bold text-slate-900 leading-tight">
                    YuvaLink Command Center
                  </h1>
                  <p className="text-xs text-slate-500">
                    Incident Verification, Geo-Map & Volunteer Dispatch
                  </p>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2.5">
              <button
                onClick={() => {
                  setModalError("");
                  setShowManualModal(true);
                }}
                className="inline-flex items-center gap-1.5 rounded-xl bg-red-600 px-3.5 py-2 text-xs font-semibold text-white shadow-sm hover:bg-red-700 transition"
              >
                <i className="bi bi-plus-circle-fill" />
                <span className="hidden sm:inline">Report SOS Incident</span>
                <span className="sm:hidden">SOS</span>
              </button>

              <button
                onClick={() => setShowAllFeed(true)}
                className="hidden md:inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100 transition"
              >
                <i className="bi bi-newspaper text-sky-600" />
                <span>All Alerts</span>
              </button>

              <button
                onClick={() => setProfileOpen(true)}
                className="inline-flex items-center gap-2.5 rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-sm font-medium text-slate-700 hover:bg-slate-100 transition"
              >
                <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#0F1C2E] text-xs font-bold text-white">
                  {user?.fullName?.[0]?.toUpperCase() || "A"}
                </span>
                <span className="hidden sm:inline max-w-[130px] truncate">
                  {user?.fullName || "Admin"}
                </span>
              </button>
            </div>
          </div>
        </header>

        {feedback && (
          <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 pt-4">
            <div
              className={`flex items-center justify-between rounded-xl border px-4 py-3 text-sm font-medium ${
                feedback.type === "success"
                  ? "border-emerald-200 bg-emerald-50 text-emerald-800"
                  : "border-red-200 bg-red-50 text-red-800"
              }`}
            >
              <div className="flex items-center gap-2">
                <i
                  className={`bi ${
                    feedback.type === "success"
                      ? "bi-check-circle-fill text-emerald-600"
                      : "bi-exclamation-triangle-fill text-red-600"
                  }`}
                />
                <span>{feedback.text}</span>
              </div>
              <button
                onClick={() => setFeedback(null)}
                className="text-current opacity-60 hover:opacity-100"
              >
                <i className="bi bi-x-lg" />
              </button>
            </div>
          </div>
        )}

        <main className="mx-auto w-full max-w-7xl flex-1 px-4 sm:px-6 lg:px-8 py-6 space-y-6">
          {/* HERO BANNER */}
          <section className="relative overflow-hidden rounded-3xl border border-slate-200 bg-[#0B1523] shadow-lg">
            <div className="relative h-52 sm:h-60 w-full">
              <img
                src={activeSlide.src}
                alt={activeSlide.title}
                className="h-full w-full object-cover opacity-50 transition-all duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-[#070E17]/95 via-[#0B1523]/75 to-transparent" />

              <div className="absolute inset-0 flex flex-col justify-between p-6 sm:p-8">
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-2 rounded-full border border-sky-400/30 bg-sky-500/15 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-sky-300 backdrop-blur-md">
                    <i className="bi bi-broadcast" />
                    {activeSlide.tag}
                  </span>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={prev}
                      className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/15 bg-black/30 text-white backdrop-blur-md hover:bg-white/20 transition"
                      aria-label="Previous slide"
                    >
                      <i className="bi bi-chevron-left" />
                    </button>
                    <button
                      onClick={next}
                      className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/15 bg-black/30 text-white backdrop-blur-md hover:bg-white/20 transition"
                      aria-label="Next slide"
                    >
                      <i className="bi bi-chevron-right" />
                    </button>
                  </div>
                </div>

                <div className="max-w-2xl">
                  <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-white leading-tight">
                    {activeSlide.title}
                  </h2>
                  <p className="mt-1.5 text-sm sm:text-base text-slate-300">
                    {activeSlide.subtitle}
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* LIVE CRISIS MAP */}
          <CrisisMap incidents={mapData.incidents} volunteers={mapData.volunteers} />

          {/* OPERATIONS GRID: STATS + COMMAND CHAT */}
          <section className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-stretch">
            <div className="xl:col-span-7">
              <StatsPanel
                refreshKey={refreshKey}
                onDataLoaded={(data) => setMapData(data)}
              />
            </div>
            <div className="xl:col-span-5">
              <Chat
                expanded={chatOpen}
                onExpand={() => setChatOpen(true)}
                onClose={() => setChatOpen(false)}
                incidents={mapData.incidents}
              />
            </div>
          </section>

          {/* LIVE DISASTER NEWS FEED */}
          <section className="rounded-3xl border border-slate-200 bg-white p-5 sm:p-6 shadow-sm">
            <NewsFeed
              onViewAll={() => setShowAllFeed(true)}
              onDataLoaded={(data) => setAllNews(data)}
              onActivate={handleActivateClick}
            />
          </section>
        </main>

        <footer className="mt-10 border-t border-slate-200 bg-white">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
            <div className="max-w-xl">
              <p className="font-display text-sm font-bold text-slate-900">
                YuvaLink Disaster Coordination Network
              </p>
              <p className="mt-1 text-xs text-slate-500 leading-relaxed">
                Connecting verified volunteers with emergency control rooms across India for faster, structured disaster relief.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-5 text-xs text-slate-500">
              <span className="hover:text-slate-800 cursor-pointer">Privacy Policy</span>
              <span className="hover:text-slate-800 cursor-pointer">Terms of Service</span>
              <span className="hover:text-slate-800 cursor-pointer">Contact Us</span>
              <span className="text-slate-400">© 2025 YuvaLink</span>
            </div>
          </div>
        </footer>
      </div>

      <User isOpen={profileOpen} onClose={() => setProfileOpen(false)} />
      <SettingAdmin isOpen={settingsOpen} onClose={() => setSettingsOpen(false)} />

      {/* MANUAL SOS INCIDENT MODAL */}
      {showManualModal && (
        <DetailsModal
          title="Report Manual / Helpline Incident"
          onClose={() => setShowManualModal(false)}
        >
          <form onSubmit={handleManualCreate} className="space-y-4 text-sm">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
                Incident Title
              </label>
              <input
                type="text"
                required
                value={manualForm.name}
                onChange={(e) => setManualForm({ ...manualForm, name: e.target.value })}
                placeholder="e.g. Flash Flood Relief - Sector 4"
                className="w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
                  Affected City
                </label>
                <input
                  type="text"
                  required
                  value={manualForm.city}
                  onChange={(e) => setManualForm({ ...manualForm, city: e.target.value })}
                  placeholder="e.g. Moradabad"
                  className="w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
                  Severity Level
                </label>
                <select
                  value={manualForm.severity}
                  onChange={(e) => setManualForm({ ...manualForm, severity: e.target.value })}
                  className="w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm"
                >
                  <option value="Critical">Critical</option>
                  <option value="High">High</option>
                  <option value="Medium">Medium</option>
                  <option value="Low">Low</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
                Situation Description
              </label>
              <textarea
                rows={3}
                required
                value={manualForm.description}
                onChange={(e) =>
                  setManualForm({ ...manualForm, description: e.target.value })
                }
                placeholder="Describe required aid, medical supplies, or evacuation needs..."
                className="w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm"
              />
            </div>

            {modalError && (
              <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-2.5 text-xs font-medium text-red-700">
                {modalError}
              </div>
            )}

            <div className="flex justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={() => setShowManualModal(false)}
                className="rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-600 hover:bg-slate-100"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={activating}
                className="rounded-xl bg-red-600 px-6 py-2.5 text-sm font-semibold text-white hover:bg-red-700 disabled:opacity-60 transition"
              >
                {activating ? "Creating..." : "Create & Dispatch Incident"}
              </button>
            </div>
          </form>
        </DetailsModal>
      )}

      {/* ACTIVATE INCIDENT MODAL */}
      {showDetails && selectedIncident && (
        <DetailsModal
          title="Activate Incident"
          onClose={() => {
            setShowDetails(false);
            setCity("");
          }}
        >
          <div className="space-y-5 text-sm">
            <div className="rounded-2xl border border-amber-200 bg-amber-50/70 p-4">
              <p className="text-xs font-semibold uppercase tracking-wider text-amber-700 mb-1">
                Alert Headline
              </p>
              <p className="font-semibold text-slate-900 text-base">
                {selectedIncident.title}
              </p>
            </div>

            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1">
                Description
              </p>
              <p className="text-slate-700 leading-relaxed">
                {selectedIncident.description || "No description provided."}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-2">
                  Target City for Dispatch
                </label>
                <input
                  type="text"
                  value={city}
                  onChange={(e) => {
                    setCity(e.target.value);
                    setModalError("");
                  }}
                  placeholder="e.g. Moradabad, Delhi, Guwahati"
                  className="w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm text-slate-900 focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-500/20"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-2">
                  Severity
                </label>
                <select
                  value={severity}
                  onChange={(e) => setSeverity(e.target.value)}
                  className="w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-900"
                >
                  <option value="Critical">Critical</option>
                  <option value="High">High</option>
                  <option value="Medium">Medium</option>
                  <option value="Low">Low</option>
                </select>
              </div>
            </div>

            {modalError && (
              <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-2.5 text-xs font-medium text-red-700">
                {modalError}
              </div>
            )}

            <div className="flex justify-end gap-3 pt-2">
              <button
                onClick={() => {
                  setShowDetails(false);
                  setCity("");
                }}
                className="rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-600 hover:bg-slate-100 transition"
              >
                Cancel
              </button>
              <button
                onClick={handleActivateIncident}
                disabled={activating}
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-sky-600 to-emerald-600 px-6 py-2.5 text-sm font-semibold text-white shadow-md hover:brightness-110 disabled:opacity-60 transition"
              >
                <i className="bi bi-lightning-charge-fill" />
                <span>{activating ? "Activating..." : "Activate Incident"}</span>
              </button>
            </div>
          </div>
        </DetailsModal>
      )}

      {/* VIEW ALL NEWS MODAL */}
      {showAllFeed && (
        <DetailsModal
          title="Live Disaster Intelligence Feed"
          onClose={() => setShowAllFeed(false)}
        >
          {allNews.length === 0 ? (
            <div className="py-12 text-center text-slate-500 text-sm">
              No disaster news alerts available right now.
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {allNews.map((item, i) => (
                <div
                  key={i}
                  className="flex flex-col rounded-2xl border border-slate-200 bg-slate-50/70 p-5 hover:border-sky-300 hover:bg-white hover:shadow-md transition"
                >
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="rounded-md bg-amber-100 px-2.5 py-0.5 text-[11px] font-semibold text-amber-800 truncate">
                      {item.source?.name || "Alert"}
                    </span>
                    <span className="text-[11px] text-slate-400 shrink-0">
                      {item.publishedAt
                        ? new Date(item.publishedAt).toLocaleDateString()
                        : ""}
                    </span>
                  </div>

                  <h4 className="font-display font-bold text-slate-900 text-base leading-snug mb-2 line-clamp-3">
                    {item.title}
                  </h4>

                  <p className="text-slate-600 text-xs leading-relaxed mb-4 line-clamp-4">
                    {item.description || "No description available."}
                  </p>

                  <div className="mt-auto flex items-center justify-between gap-2 pt-3 border-t border-slate-200">
                    {item.url ? (
                      <a
                        href={item.url}
                        target="_blank"
                        rel="noreferrer"
                        className="text-xs font-semibold text-sky-600 hover:text-sky-700 hover:underline"
                      >
                        Read source →
                      </a>
                    ) : (
                      <span />
                    )}

                    <button
                      onClick={() => handleActivateClick(item)}
                      className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-sky-600 to-blue-700 px-4 py-2 text-xs font-semibold text-white hover:brightness-110 transition"
                    >
                      <i className="bi bi-lightning-charge-fill" />
                      <span>Activate</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </DetailsModal>
      )}
    </div>
  );
}
