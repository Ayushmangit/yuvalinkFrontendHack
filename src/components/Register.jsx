import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const SUGGESTED_SKILLS = [
  "First Aid",
  "Medical Aid",
  "Rescue Operations",
  "Logistics",
  "Food & Shelter",
];

const Register = () => {
  const { register } = useAuth();
  const navigate = useNavigate();

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [city, setCity] = useState("");
  const [skills, setSkills] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  const addSuggestedSkill = (skill) => {
    const current = skills
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);
    if (current.includes(skill)) return;
    setSkills([...current, skill].join(", "));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSubmitting(true);

    try {
      const data = await register(fullName, email, password, city, skills);
      if (data?.token) {
        localStorage.setItem("token", data.token);
      }
      if (data?.user) {
        localStorage.setItem("user", JSON.stringify(data.user));
      }
      navigate("/volunteer");
    } catch (err) {
      console.error("REGISTER ERROR:", err);
      setError("Registration failed. Please check your details and try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="relative min-h-screen bg-[#070E17] text-slate-100 flex items-center justify-center px-4 py-12">
      <div
        className="absolute inset-0 bg-cover bg-center opacity-20"
        style={{ backgroundImage: "url('/d3.jpg')" }}
      />
      <div className="absolute inset-0 bg-gradient-to-br from-[#070E17]/95 via-[#0C192C]/92 to-[#070E17]/95" />

      <div className="relative z-10 w-full max-w-lg">
        {/* Brand header */}
        <div className="mb-6 flex items-center justify-between">
          <Link to="/" className="inline-flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-sky-500 to-blue-600 shadow-lg shadow-sky-500/20">
              <i className="bi bi-shield-fill-check text-white" />
            </div>
            <span className="font-display text-lg font-extrabold text-white">
              Yuva<span className="text-sky-400">Link</span>
            </span>
          </Link>
          <Link
            to="/"
            className="text-xs font-medium text-slate-400 hover:text-white transition"
          >
            ← Back to Home
          </Link>
        </div>

        <form
          onSubmit={handleSubmit}
          className="rounded-3xl border border-white/15 bg-[#0F1B2D]/90 backdrop-blur-xl p-8 shadow-2xl space-y-5"
        >
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/10 border border-emerald-400/20 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-emerald-300">
              <i className="bi bi-person-badge" /> Volunteer Registration
            </span>
            <h1 className="mt-3 font-display text-2xl sm:text-3xl font-extrabold text-white">
              Create your responder profile
            </h1>
            <p className="mt-1 text-sm text-slate-400">
              Register your city and relief skills to receive nearby assignments.
            </p>
          </div>

          {error && (
            <div className="flex items-start gap-2.5 rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-200">
              <i className="bi bi-exclamation-triangle-fill text-red-400 mt-0.5" />
              <span>{error}</span>
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="sm:col-span-2">
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1.5">
                Full Name
              </label>
              <input
                type="text"
                autoComplete="name"
                value={fullName}
                placeholder="Aarav Sharma"
                onChange={(e) => setFullName(e.target.value)}
                required
                className="w-full rounded-xl border border-white/15 bg-white/5 px-4 py-2.5 text-sm text-white placeholder-slate-500 focus:border-sky-400 focus:bg-white/10 focus:outline-none focus:ring-2 focus:ring-sky-500/30 transition"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1.5">
                Email
              </label>
              <input
                type="email"
                autoComplete="email"
                value={email}
                placeholder="you@example.com"
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full rounded-xl border border-white/15 bg-white/5 px-4 py-2.5 text-sm text-white placeholder-slate-500 focus:border-sky-400 focus:bg-white/10 focus:outline-none focus:ring-2 focus:ring-sky-500/30 transition"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1.5">
                City
              </label>
              <input
                type="text"
                autoComplete="address-level2"
                value={city}
                placeholder="e.g. Delhi"
                onChange={(e) => setCity(e.target.value)}
                required
                className="w-full rounded-xl border border-white/15 bg-white/5 px-4 py-2.5 text-sm text-white placeholder-slate-500 focus:border-sky-400 focus:bg-white/10 focus:outline-none focus:ring-2 focus:ring-sky-500/30 transition"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1.5">
                Password
              </label>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  autoComplete="new-password"
                  value={password}
                  placeholder="Minimum 8 characters"
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  className="w-full rounded-xl border border-white/15 bg-white/5 px-4 pr-11 py-2.5 text-sm text-white placeholder-slate-500 focus:border-sky-400 focus:bg-white/10 focus:outline-none focus:ring-2 focus:ring-sky-500/30 transition"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white transition"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  <i className={`bi ${showPassword ? "bi-eye-slash" : "bi-eye"}`} />
                </button>
              </div>
            </div>

            <div className="sm:col-span-2">
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1.5">
                Skills
              </label>
              <input
                type="text"
                value={skills}
                placeholder="e.g. First Aid, Rescue, Logistics"
                onChange={(e) => setSkills(e.target.value)}
                required
                className="w-full rounded-xl border border-white/15 bg-white/5 px-4 py-2.5 text-sm text-white placeholder-slate-500 focus:border-sky-400 focus:bg-white/10 focus:outline-none focus:ring-2 focus:ring-sky-500/30 transition"
              />
              <div className="mt-2.5 flex flex-wrap gap-1.5">
                {SUGGESTED_SKILLS.map((skill) => (
                  <button
                    key={skill}
                    type="button"
                    onClick={() => addSuggestedSkill(skill)}
                    className="rounded-lg border border-white/10 bg-white/5 px-2.5 py-1 text-[11px] font-medium text-slate-300 hover:border-sky-400/40 hover:bg-sky-500/15 hover:text-sky-200 transition"
                  >
                    + {skill}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-sky-500 to-blue-600 py-3 text-sm font-semibold text-white shadow-lg shadow-sky-500/25 hover:brightness-110 disabled:opacity-60 transition"
          >
            {submitting ? (
              <>
                <span className="h-4 w-4 rounded-full border-2 border-white/30 border-t-white animate-spin" />
                <span>Creating Account...</span>
              </>
            ) : (
              <>
                <span>Create Volunteer Account</span>
                <i className="bi bi-arrow-right" />
              </>
            )}
          </button>

          <p className="border-t border-white/10 pt-4 text-center text-sm text-slate-300">
            Already registered?{" "}
            <Link
              to="/login"
              className="font-semibold text-sky-400 hover:text-sky-300 hover:underline"
            >
              Sign In
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
};

export default Register;
