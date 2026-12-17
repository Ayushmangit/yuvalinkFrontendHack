import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const CAPABILITIES = [
  {
    icon: "bi-broadcast-pin",
    accent: "text-amber-400 bg-amber-500/10 border-amber-500/20",
    title: "Live Disaster Detection",
    desc: "Monitors regional feeds across India for floods, cyclones, earthquakes, and landslides in real time.",
  },
  {
    icon: "bi-shield-check",
    accent: "text-emerald-400 bg-emerald-500/10 border-emerald-500/20",
    title: "Verified Responders",
    desc: "Match city-based, skill-verified volunteers to active incidents without duplication or delays.",
  },
  {
    icon: "bi-chat-square-text",
    accent: "text-sky-400 bg-sky-500/10 border-sky-500/20",
    title: "Command & Field Chat",
    desc: "Structured communication channels keep control rooms and team leads aligned on the ground.",
  },
  {
    icon: "bi-activity",
    accent: "text-indigo-400 bg-indigo-500/10 border-indigo-500/20",
    title: "Operational Analytics",
    desc: "Track active incidents, pending requests, squad capacity, and deployment readiness at a glance.",
  },
];

const WORKFLOW_STEPS = [
  {
    step: "01",
    title: "Signal Detected",
    desc: "Live regional news feeds surface emerging disaster alerts for control room review.",
  },
  {
    step: "02",
    title: "Admin Verifies",
    desc: "Authorities validate the alert, assign the target city, and activate the incident.",
  },
  {
    step: "03",
    title: "Squads Dispatched",
    desc: "Nearby volunteers receive mission cards and accept or decline within policy limits.",
  },
  {
    step: "04",
    title: "Coordinated Relief",
    desc: "Teams mobilize with designated leaders and live incident chat support.",
  },
];

const Landing = () => {
  const { user } = useAuth();
  const dashboardPath = user?.role === "admin" ? "/admin" : "/volunteer";

  return (
    <div className="min-h-screen bg-[#070E17] text-slate-100 flex flex-col">
      {/* TOP NAVIGATION */}
      <header className="sticky top-0 z-40 border-b border-white/10 bg-[#070E17]/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <Link to="/" className="flex items-center gap-3 group">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-sky-500 to-blue-600 shadow-lg shadow-sky-500/25">
              <i className="bi bi-shield-fill-check text-lg text-white" />
            </div>
            <div>
              <span className="font-display text-xl font-extrabold tracking-tight text-white">
                Yuva<span className="text-sky-400">Link</span>
              </span>
              <span className="hidden sm:block text-[11px] uppercase tracking-widest text-slate-400">
                Disaster Relief Network
              </span>
            </div>
          </Link>

          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-300">
            <a href="#capabilities" className="hover:text-white transition">
              Capabilities
            </a>
            <a href="#workflow" className="hover:text-white transition">
              How It Works
            </a>
            <a href="#mission" className="hover:text-white transition">
              Mission
            </a>
          </nav>

          <div className="flex items-center gap-3">
            {user ? (
              <Link
                to={dashboardPath}
                className="inline-flex items-center gap-2 rounded-xl bg-sky-500 px-4 py-2.5 text-sm font-semibold text-white shadow-lg shadow-sky-500/20 hover:bg-sky-400 transition"
              >
                <span>Open Dashboard</span>
                <i className="bi bi-arrow-right" />
              </Link>
            ) : (
              <>
                <Link
                  to="/login"
                  className="rounded-xl px-4 py-2 text-sm font-semibold text-slate-200 hover:bg-white/10 transition"
                >
                  Sign In
                </Link>
                <Link
                  to="/register"
                  className="inline-flex items-center gap-2 rounded-xl bg-sky-500 px-4 py-2.5 text-sm font-semibold text-white shadow-lg shadow-sky-500/25 hover:bg-sky-400 transition"
                >
                  <span>Join Now</span>
                  <i className="bi bi-arrow-right" />
                </Link>
              </>
            )}
          </div>
        </div>
      </header>

      {/* HERO SECTION */}
      <section className="relative overflow-hidden border-b border-white/10">
        <div
          className="absolute inset-0 bg-cover bg-center scale-105 opacity-30"
          style={{ backgroundImage: "url('/d1.jpg')" }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#070E17]/75 via-[#0B1726]/85 to-[#070E17]" />
        <div className="absolute -top-24 left-1/2 h-96 w-[44rem] -translate-x-1/2 rounded-full bg-sky-500/15 blur-3xl pointer-events-none" />

        <div className="relative z-10 mx-auto max-w-6xl px-6 py-24 md:py-32 text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-sky-400/25 bg-sky-500/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-sky-300 mb-8">
            <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
            Real-Time Emergency & Volunteer Coordination
          </div>

          <h1 className="font-display text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight text-white leading-[1.08] max-w-4xl mx-auto">
            Coordinate disaster relief{" "}
            <span className="bg-gradient-to-r from-sky-400 via-cyan-300 to-emerald-400 bg-clip-text text-transparent">
              when every second matters.
            </span>
          </h1>

          <p className="mt-6 text-base sm:text-lg md:text-xl text-slate-300 max-w-2xl mx-auto leading-relaxed">
            YuvaLink connects control rooms with verified, city-ready volunteers
            through live incident detection, structured task allocation, and
            command chat.
          </p>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <Link
              to={user ? dashboardPath : "/register"}
              className="inline-flex items-center gap-2.5 rounded-xl bg-gradient-to-r from-sky-500 to-blue-600 px-7 py-3.5 text-base font-semibold text-white shadow-xl shadow-sky-500/25 hover:brightness-110 transition"
            >
              <i className="bi bi-person-plus-fill" />
              <span>{user ? "Go to Command Center" : "Register as Volunteer"}</span>
            </Link>

            <Link
              to="/login"
              className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/5 px-7 py-3.5 text-base font-semibold text-white backdrop-blur-md hover:bg-white/10 transition"
            >
              <i className="bi bi-box-arrow-in-right" />
              <span>Control Room / Volunteer Login</span>
            </Link>
          </div>

          {/* METRICS STRIP */}
          <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto">
            {[
              { label: "Disaster Monitoring", value: "24/7 Live" },
              { label: "Squad Cap", value: "15 / Team" },
              { label: "Responder Trust", value: "Tiered ID" },
              { label: "Coordination", value: "City-Level" },
            ].map((stat) => (
              <div
                key={stat.label}
                className="rounded-2xl border border-white/10 bg-white/[0.04] px-5 py-4 backdrop-blur-md"
              >
                <p className="font-display text-xl sm:text-2xl font-bold text-white">
                  {stat.value}
                </p>
                <p className="mt-1 text-xs uppercase tracking-wider text-slate-400">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CAPABILITIES */}
      <section id="capabilities" className="py-20 md:py-24 px-6 bg-[#0B1523]">
        <div className="mx-auto max-w-6xl">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <p className="text-xs font-semibold uppercase tracking-widest text-sky-400">
              Platform Capabilities
            </p>
            <h2 className="mt-2 font-display text-3xl md:text-4xl font-bold text-white">
              Built for high-stakes coordination
            </h2>
            <p className="mt-3 text-slate-400">
              Separate operational workspaces for emergency administrators and
              field volunteers.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {CAPABILITIES.map((item) => (
              <div
                key={item.title}
                className="group rounded-2xl border border-white/10 bg-[#101D30] p-6 transition hover:-translate-y-1 hover:border-sky-400/30 hover:shadow-xl hover:shadow-sky-950/40"
              >
                <div
                  className={`inline-flex h-12 w-12 items-center justify-center rounded-xl border ${item.accent} mb-5`}
                >
                  <i className={`bi ${item.icon} text-xl`} />
                </div>
                <h3 className="font-display text-lg font-bold text-white mb-2">
                  {item.title}
                </h3>
                <p className="text-sm text-slate-400 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WORKFLOW */}
      <section id="workflow" className="py-20 md:py-24 px-6 bg-[#070E17]">
        <div className="mx-auto max-w-6xl">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <p className="text-xs font-semibold uppercase tracking-widest text-emerald-400">
              Response Lifecycle
            </p>
            <h2 className="mt-2 font-display text-3xl md:text-4xl font-bold text-white">
              How YuvaLink activates relief
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {WORKFLOW_STEPS.map((item) => (
              <div
                key={item.step}
                className="relative rounded-2xl border border-white/10 bg-white/[0.03] p-6"
              >
                <span className="font-mono-code text-xs font-semibold text-sky-400 bg-sky-500/10 border border-sky-500/20 px-2.5 py-1 rounded-md">
                  STEP {item.step}
                </span>
                <h3 className="mt-4 font-display text-lg font-bold text-white">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm text-slate-400 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* MISSION CTA */}
      <section id="mission" className="px-6 pb-20">
        <div className="mx-auto max-w-5xl rounded-3xl border border-sky-400/20 bg-gradient-to-br from-[#122640] via-[#0F1F36] to-[#0C192C] p-10 md:p-14 text-center shadow-2xl">
          <h2 className="font-display text-3xl md:text-4xl font-bold text-white">
            Ready to support your city?
          </h2>
          <p className="mt-4 text-slate-300 max-w-xl mx-auto">
            Onboard as a verified volunteer or sign in to coordinate active
            disaster response operations.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link
              to="/register"
              className="rounded-xl bg-white px-7 py-3 text-sm font-bold text-slate-900 hover:bg-slate-100 transition"
            >
              Join as Volunteer
            </Link>
            <Link
              to="/onboarding"
              className="rounded-xl border border-white/20 bg-white/5 px-7 py-3 text-sm font-semibold text-white hover:bg-white/10 transition"
            >
              Complete Onboarding
            </Link>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="mt-auto border-t border-white/10 bg-[#050A11] py-8 px-6">
        <div className="mx-auto flex max-w-7xl flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <div className="flex items-center gap-2">
            <i className="bi bi-shield-fill-check text-sky-400" />
            <span className="font-semibold text-slate-200">YuvaLink</span>
            <span>• Disaster Response & Volunteer Coordination</span>
          </div>
          <div className="flex items-center gap-6">
            <span className="hover:text-white cursor-pointer transition">Privacy</span>
            <span className="hover:text-white cursor-pointer transition">Terms</span>
            <span className="hover:text-white cursor-pointer transition">Contact</span>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Landing;
