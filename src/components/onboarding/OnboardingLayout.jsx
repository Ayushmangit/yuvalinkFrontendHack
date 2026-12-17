import { Link, Outlet, useLocation } from "react-router-dom";

const STEPS = [
  { label: "Basic Info", path: "/onboarding" },
  { label: "Experience & Skills", path: "/onboarding/experience" },
  { label: "Verification", path: "/onboarding/verify" },
];

export default function OnboardingLayout() {
  const location = useLocation();

  const stepIndex = location.pathname.includes("pending")
    ? 3
    : location.pathname.includes("verify")
    ? 2
    : location.pathname.includes("experience")
    ? 1
    : 0;

  return (
    <div className="min-h-screen bg-[#070E17] py-10 px-4 flex flex-col items-center justify-center">
      <div className="w-full max-w-3xl">
        {/* TOP BRAND BAR */}
        <div className="mb-6 flex items-center justify-between text-white">
          <Link to="/" className="inline-flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-sky-500 to-blue-600 shadow-lg shadow-sky-500/20">
              <i className="bi bi-shield-fill-check text-white" />
            </div>
            <span className="font-display text-lg font-extrabold">
              Yuva<span className="text-sky-400">Link</span>
            </span>
          </Link>
          <Link
            to="/login"
            className="text-xs font-medium text-slate-400 hover:text-white transition"
          >
            Already verified? Sign In →
          </Link>
        </div>

        {/* CARD */}
        <div className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-9 shadow-2xl">
          <div className="mb-6">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-sky-50 border border-sky-200 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-sky-700">
              Responder Onboarding
            </span>
            <h1 className="mt-3 font-display text-2xl sm:text-3xl font-extrabold text-slate-900">
              Volunteer Onboarding
            </h1>
            <p className="mt-1 text-sm text-slate-500">
              Complete all steps so control rooms can verify and match you to local incidents.
            </p>
          </div>

          {/* STEPPER */}
          <div className="grid grid-cols-3 gap-3 mb-8">
            {STEPS.map((step, i) => {
              const active = i <= stepIndex;
              return (
                <div key={step.label} className="space-y-2">
                  <div
                    className={`h-2 rounded-full transition-colors ${
                      active ? "bg-sky-600" : "bg-slate-200"
                    }`}
                  />
                  <p
                    className={`text-xs font-semibold ${
                      active ? "text-slate-900" : "text-slate-400"
                    }`}
                  >
                    <span className="font-mono-code mr-1">0{i + 1}.</span>
                    {step.label}
                  </p>
                </div>
              );
            })}
          </div>

          <Outlet />
        </div>
      </div>
    </div>
  );
}
