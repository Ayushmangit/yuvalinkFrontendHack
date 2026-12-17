import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Login = () => {
  const { login } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSubmitting(true);

    try {
      const data = await login(email, password);

      if (!data || !data.token) {
        setError("Invalid email or password. Please try again.");
        return;
      }

      localStorage.setItem("token", data.token);
      localStorage.setItem("user", JSON.stringify(data.user));

      if (data.user.role === "admin") {
        navigate("/admin");
      } else {
        navigate("/volunteer");
      }
    } catch (err) {
      console.error("LOGIN ERROR:", err);
      setError("Invalid email or password. Please verify your credentials.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="relative min-h-screen bg-[#070E17] text-slate-100 flex items-center justify-center px-4 py-12">
      <div
        className="absolute inset-0 bg-cover bg-center opacity-25"
        style={{ backgroundImage: "url('/d1.jpg')" }}
      />
      <div className="absolute inset-0 bg-gradient-to-br from-[#070E17]/95 via-[#0C192C]/90 to-[#070E17]/95" />

      <div className="relative z-10 w-full max-w-md">
        {/* Back / Brand header */}
        <div className="mb-6 flex items-center justify-between">
          <Link to="/" className="inline-flex items-center gap-2.5 group">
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
          className="rounded-3xl border border-white/15 bg-[#0F1B2D]/90 backdrop-blur-xl p-8 shadow-2xl space-y-6"
        >
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-sky-500/10 border border-sky-400/20 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-sky-300">
              <i className="bi bi-lock-fill" /> Secure Access
            </span>
            <h1 className="mt-3 font-display text-2xl sm:text-3xl font-extrabold text-white">
              Sign in to YuvaLink
            </h1>
            <p className="mt-1.5 text-sm text-slate-400">
              Access your volunteer mission feed or admin command center.
            </p>
          </div>

          {error && (
            <div className="flex items-start gap-2.5 rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-200">
              <i className="bi bi-exclamation-triangle-fill text-red-400 mt-0.5" />
              <span>{error}</span>
            </div>
          )}

          <div className="space-y-4">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-2">
                Email Address
              </label>
              <div className="relative">
                <i className="bi bi-envelope absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type="email"
                  autoComplete="email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full rounded-xl border border-white/15 bg-white/5 pl-10 pr-4 py-2.5 text-sm text-white placeholder-slate-500 focus:border-sky-400 focus:bg-white/10 focus:outline-none focus:ring-2 focus:ring-sky-500/30 transition"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-2">
                Password
              </label>
              <div className="relative">
                <i className="bi bi-key absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type={showPassword ? "text" : "password"}
                  autoComplete="current-password"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full rounded-xl border border-white/15 bg-white/5 pl-10 pr-11 py-2.5 text-sm text-white placeholder-slate-500 focus:border-sky-400 focus:bg-white/10 focus:outline-none focus:ring-2 focus:ring-sky-500/30 transition"
                  required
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
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-sky-500 to-blue-600 py-3 text-sm font-semibold text-white shadow-lg shadow-sky-500/25 hover:brightness-110 disabled:opacity-60 transition"
          >
            {submitting ? (
              <>
                <span className="h-4 w-4 rounded-full border-2 border-white/30 border-t-white animate-spin" />
                <span>Signing In...</span>
              </>
            ) : (
              <>
                <span>Sign In</span>
                <i className="bi bi-arrow-right" />
              </>
            )}
          </button>

          <div className="border-t border-white/10 pt-5 text-center space-y-2">
            <p className="text-sm text-slate-300">
              Don’t have an account?{" "}
              <Link
                to="/register"
                className="font-semibold text-sky-400 hover:text-sky-300 hover:underline"
              >
                Register as Volunteer
              </Link>
            </p>
            <p className="text-xs text-slate-500">
              Role-based access for verified volunteers & control room admins
            </p>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Login;
