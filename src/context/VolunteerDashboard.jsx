import { useCallback, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import DetailsModal from "../components/DetailsModal";
import VolunteerSideBar from "../components/VolunteerSideBar";
import ProfileStrip from "../components/ProfileStrip";
import DashboardCards from "../components/DashboardCards";
import TasksSection from "../components/TasksSection";
import TeamDetails from "../components/TeamDetails";
import ActivityHistory from "../components/ActivityHistory";
import Chat from "../components/Chat";
import { useAuth } from "./AuthContext";

const FIELD_SLIDES = [
  {
    src: "/d3.jpg",
    tag: "Field Operations",
    title: "Active Mission Readiness",
    subtitle: "Review assigned incidents, confirm deployment, and coordinate with your squad lead.",
  },
  {
    src: "/d4.jpg",
    tag: "Medical & Aid",
    title: "Skill-Matched Relief Tasks",
    subtitle: "Assignments are prioritized based on your city and verified skill tier.",
  },
  {
    src: "/d5.jpg",
    tag: "Squad Coordination",
    title: "Structured 15-Member Response Teams",
    subtitle: "Stay connected with your designated unit commander during active relief.",
  },
  {
    src: "/d6.jpg",
    tag: "Safety First",
    title: "Verified Responder Accountability",
    subtitle: "Track completed missions and feedback across every relief deployment.",
  },
];

const INITIAL_TEAM = {
  teamName: "Relief Operations Unit - Alpha",
  category: "Medical & Logistics Support",
  role: "Field Coordinator",
  leaderName: "District Control Room",
  leaderContact: "+91-112 (Emergency Desk)",
};

export default function VolunteerDashboard() {
  const { user, token, logout, refreshUser } = useAuth();
  const navigate = useNavigate();

  const [activeModal, setActiveModal] = useState(null);
  const [index, setIndex] = useState(0);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [togglingStatus, setTogglingStatus] = useState(false);
  const [incidents, setIncidents] = useState([]);
  const [activities, setActivities] = useState([]);
  const [chatExpanded, setChatExpanded] = useState(false);

  const loadVolunteerData = useCallback(async () => {
    if (!token) return;
    try {
      const [incRes, actRes] = await Promise.all([
        fetch("http://localhost:3333/incidents", {
          headers: { Authorization: `Bearer ${token}` },
        }),
        fetch("http://localhost:3333/auth/activity", {
          headers: { Authorization: `Bearer ${token}` },
        }),
      ]);

      if (incRes.ok) {
        const incData = await incRes.json();
        setIncidents(Array.isArray(incData) ? incData : []);
      }
      if (actRes.ok) {
        const actData = await actRes.json();
        setActivities(Array.isArray(actData) ? actData : []);
      }
    } catch (err) {
      console.error("Failed loading volunteer data", err);
    }
  }, [token]);

  useEffect(() => {
    loadVolunteerData();
  }, [loadVolunteerData]);

  const handleLogout = async () => {
    await logout();
    navigate("/login");
  };

  const handleToggleAvailability = async () => {
    if (!token) return;
    const nextStatus = user?.status === "active" ? "inactive" : "active";
    try {
      setTogglingStatus(true);
      const res = await fetch("http://localhost:3333/auth/availability", {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ status: nextStatus }),
      });
      if (res.ok) {
        await refreshUser?.();
      }
    } catch (err) {
      console.error("Availability toggle failed", err);
    } finally {
      setTogglingStatus(false);
    }
  };

  const next = () => setIndex((prev) => (prev + 1) % FIELD_SLIDES.length);
  const prev = () =>
    setIndex((prev) => (prev === 0 ? FIELD_SLIDES.length - 1 : prev - 1));

  const activeSlide = FIELD_SLIDES[index];
  const isVerified = user?.verification === "verified" || Boolean(user?.verified);
  const activeTasksCount = user?.activeTasks ?? 0;
  const tierLabel = user?.tier ? `Tier-${user.tier}` : "Tier-1";
  const isActive = user?.status === "active";
  const availabilityStatus = isActive ? "Available" : "Offline";

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex">
      <VolunteerSideBar
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        onNavigate={(section) => {
          setSidebarOpen(false);
          if (section === "logout") {
            handleLogout();
            return;
          }
          if (section === "top") {
            setActiveModal(null);
            window.scrollTo({ top: 0, behavior: "smooth" });
            return;
          }
          setActiveModal(section);
        }}
      />

      <div className="flex-1 flex flex-col min-w-0 lg:pl-20">
        {/* TOP HEADER */}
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
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[#0F1C2E] to-emerald-600 text-white shadow-sm">
                  <i className="bi bi-shield-fill-check" />
                </div>
                <div>
                  <h1 className="font-display text-base sm:text-lg font-bold text-slate-900 leading-tight">
                    YuvaLink Volunteer Hub
                  </h1>
                  <p className="text-xs text-slate-500">
                    Field Missions, Squad Chat & Activity Log
                  </p>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2.5">
              <button
                onClick={handleToggleAvailability}
                disabled={togglingStatus}
                className={`inline-flex items-center gap-2 rounded-xl border px-3.5 py-2 text-xs font-semibold transition ${
                  isActive
                    ? "border-emerald-200 bg-emerald-50 text-emerald-700 hover:bg-emerald-100"
                    : "border-slate-200 bg-slate-100 text-slate-600 hover:bg-slate-200"
                }`}
              >
                <span
                  className={`h-2 w-2 rounded-full ${
                    isActive ? "bg-emerald-500 animate-pulse" : "bg-slate-400"
                  }`}
                />
                <span>{togglingStatus ? "Updating..." : availabilityStatus}</span>
              </button>

              <button
                onClick={handleLogout}
                className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100 transition"
              >
                <i className="bi bi-box-arrow-right text-red-500" />
                <span className="hidden sm:inline">Sign Out</span>
              </button>
            </div>
          </div>
        </header>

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
                  <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-500/15 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-emerald-300 backdrop-blur-md">
                    <i className="bi bi-geo-alt-fill" />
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
                  <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-white">
                    {activeSlide.title}
                  </h2>
                  <p className="mt-1.5 text-sm sm:text-base text-slate-300">
                    {activeSlide.subtitle}
                  </p>
                </div>
              </div>
            </div>
          </section>

          <ProfileStrip
            role={user?.role || "Volunteer"}
            name={user?.fullName || "Field Responder"}
            verified={isVerified}
            tier={tierLabel}
            status={availabilityStatus}
            city={user?.city}
          />

          <DashboardCards
            verified={isVerified}
            activeTasks={activeTasksCount}
            tier={tierLabel}
            status={availabilityStatus}
          />

          {/* TASKS + TEAM & CHAT GRID */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div id="tasks" className="lg:col-span-7">
              <TasksSection
                onTaskUpdated={() => {
                  loadVolunteerData();
                  refreshUser?.();
                }}
              />
            </div>
            <div className="lg:col-span-5 space-y-6">
              <div id="team">
                <TeamDetails {...INITIAL_TEAM} />
              </div>
              <Chat
                expanded={chatExpanded}
                onExpand={() => setChatExpanded(true)}
                onClose={() => setChatExpanded(false)}
                incidents={incidents}
                title="Squad & Control Room Chat"
              />
            </div>
          </div>

          <div id="history">
            <ActivityHistory activities={activities} />
          </div>
        </main>

        <footer className="mt-10 border-t border-slate-200 bg-white">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
            <div>
              <p className="font-display text-sm font-bold text-slate-900">
                YuvaLink Volunteer Network
              </p>
              <p className="mt-1 text-xs text-slate-500">
                Coordinating trained community responders across India during critical emergencies.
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

      {["tasks", "team", "history"].includes(activeModal) && (
        <DetailsModal
          title={
            activeModal === "tasks"
              ? "Assigned Tasks & Missions"
              : activeModal === "team"
              ? "Squad & Team Details"
              : "Activity History"
          }
          onClose={() => setActiveModal(null)}
        >
          {activeModal === "tasks" && (
            <TasksSection
              onTaskUpdated={() => {
                loadVolunteerData();
                refreshUser?.();
              }}
            />
          )}
          {activeModal === "team" && <TeamDetails {...INITIAL_TEAM} />}
          {activeModal === "history" && <ActivityHistory activities={activities} />}
        </DetailsModal>
      )}
    </div>
  );
}
