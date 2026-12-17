import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function StepVerification() {
  const navigate = useNavigate();

  const [certificate, setCertificate] = useState(null);
  const [livePhoto, setLivePhoto] = useState(null);
  const [consent, setConsent] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!consent) {
      setError("Please confirm the verification consent checkbox to proceed.");
      return;
    }

    navigate("/onboarding/pending");
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {error && (
        <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {error}
        </div>
      )}

      <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-5">
        <label className="block text-sm font-semibold text-slate-800 mb-1">
          Skill / Training Certificate (Optional)
        </label>
        <p className="text-xs text-slate-500 mb-3">
          Helps administrators assign higher responder tiers faster.
        </p>

        <div className="flex flex-wrap items-center gap-3">
          <input
            type="file"
            id="certificate"
            onChange={(e) => setCertificate(e.target.files[0])}
            className="hidden"
          />
          <label
            htmlFor="certificate"
            className="cursor-pointer inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-100 transition"
          >
            <i className="bi bi-file-earmark-arrow-up text-sky-600" />
            <span>Upload Certificate</span>
          </label>

          {certificate && (
            <span className="text-xs font-medium text-slate-600 truncate max-w-xs">
              {certificate.name}
            </span>
          )}
        </div>
      </div>

      <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-5">
        <label className="block text-sm font-semibold text-slate-800 mb-1">
          Live Photo (Identity Confirmation)
        </label>
        <p className="text-xs text-slate-500 mb-3">
          Used strictly to prevent duplicate accounts. Not shared publicly.
        </p>

        <div className="flex flex-wrap items-center gap-3">
          <input
            type="file"
            accept="image/*"
            id="livePhoto"
            onChange={(e) => setLivePhoto(e.target.files[0])}
            className="hidden"
          />
          <label
            htmlFor="livePhoto"
            className="cursor-pointer inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-100 transition"
          >
            <i className="bi bi-camera text-sky-600" />
            <span>Capture / Upload Photo</span>
          </label>

          {livePhoto && (
            <span className="text-xs font-medium text-slate-600 truncate max-w-xs">
              {livePhoto.name}
            </span>
          )}
        </div>
      </div>

      <label className="flex items-start gap-3 rounded-2xl border border-slate-200 bg-white p-4 cursor-pointer">
        <input
          type="checkbox"
          checked={consent}
          onChange={(e) => {
            setConsent(e.target.checked);
            setError("");
          }}
          className="mt-1 h-4 w-4 accent-sky-600"
        />
        <span className="text-sm text-slate-700 leading-relaxed">
          I confirm that the information provided is accurate and I consent to
          identity verification for emergency safety purposes.
        </span>
      </label>

      <button
        type="submit"
        className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-sky-600 to-emerald-600 py-3 text-sm font-semibold text-white shadow-md hover:brightness-110 transition"
      >
        <i className="bi bi-shield-check" />
        <span>Submit for Verification</span>
      </button>
    </form>
  );
}
