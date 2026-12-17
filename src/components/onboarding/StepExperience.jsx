import { useState } from "react";
import { useNavigate } from "react-router-dom";

const SKILL_OPTIONS = [
  { key: "medical", label: "Medical Support", icon: "bi-heart-pulse" },
  { key: "rescue", label: "Rescue & Evacuation", icon: "bi-life-preserver" },
  { key: "logistics", label: "Logistics & Supply", icon: "bi-box-seam" },
  { key: "crowd", label: "Crowd Assistance", icon: "bi-people" },
  { key: "cleanup", label: "Cleaning & Recovery", icon: "bi-tools" },
  { key: "data", label: "Data Collection", icon: "bi-clipboard-data" },
];

export default function StepExperience() {
  const navigate = useNavigate();

  const [hasExperience, setHasExperience] = useState(null);
  const [experienceDesc, setExperienceDesc] = useState("");
  const [skills, setSkills] = useState([]);
  const [otherSkill, setOtherSkill] = useState("");
  const [proofFile, setProofFile] = useState(null);

  const toggleSkill = (skill) => {
    setSkills((prev) =>
      prev.includes(skill) ? prev.filter((s) => s !== skill) : [...prev, skill]
    );
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    navigate("/onboarding/verify");
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div>
        <label className="block text-sm font-semibold text-slate-800 mb-3">
          Have you helped in any disaster or emergency before?
        </label>

        <div className="grid grid-cols-2 gap-3">
          {[
            { value: true, label: "Yes, I have prior experience" },
            { value: false, label: "No, this is my first time" },
          ].map((opt) => (
            <button
              key={String(opt.value)}
              type="button"
              onClick={() => setHasExperience(opt.value)}
              className={`rounded-xl border px-4 py-3 text-sm font-semibold transition ${
                hasExperience === opt.value
                  ? "border-sky-600 bg-sky-600 text-white shadow-sm"
                  : "border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100"
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      {hasExperience === true && (
        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
            Briefly describe your experience (max 200 characters)
          </label>
          <textarea
            maxLength={200}
            value={experienceDesc}
            onChange={(e) => setExperienceDesc(e.target.value)}
            className="w-full rounded-xl border border-slate-300 bg-slate-50 px-4 py-2.5 text-sm focus:border-sky-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-sky-500/20"
            rows={3}
            placeholder="Example: Assisted flood victims with food and medical distribution"
          />
        </div>
      )}

      <div>
        <label className="block text-sm font-semibold text-slate-800 mb-3">
          Select areas you can help with
        </label>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {SKILL_OPTIONS.map((skill) => {
            const selected = skills.includes(skill.key);
            return (
              <label
                key={skill.key}
                className={`flex items-center gap-3 rounded-xl border px-4 py-3 cursor-pointer transition ${
                  selected
                    ? "border-sky-600 bg-sky-50 text-sky-900"
                    : "border-slate-200 bg-slate-50/70 text-slate-700 hover:bg-slate-100"
                }`}
              >
                <input
                  type="checkbox"
                  checked={selected}
                  onChange={() => toggleSkill(skill.key)}
                  className="h-4 w-4 accent-sky-600"
                />
                <i className={`bi ${skill.icon} text-sky-600`} />
                <span className="text-sm font-medium">{skill.label}</span>
              </label>
            );
          })}
        </div>
      </div>

      <div>
        <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
          Other Skill (Optional)
        </label>
        <input
          type="text"
          value={otherSkill}
          onChange={(e) => setOtherSkill(e.target.value)}
          className="w-full rounded-xl border border-slate-300 bg-slate-50 px-4 py-2.5 text-sm focus:border-sky-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-sky-500/20"
          placeholder="e.g. Amateur radio, boat handling, translation"
        />
      </div>

      <div>
        <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-2">
          Upload Certificate / ID (Optional)
        </label>

        <div className="flex flex-wrap items-center gap-3">
          <input
            type="file"
            id="proofUpload"
            onChange={(e) => setProofFile(e.target.files[0])}
            className="hidden"
          />
          <label
            htmlFor="proofUpload"
            className="cursor-pointer inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50 transition"
          >
            <i className="bi bi-paperclip text-sky-600" />
            <span>Choose File</span>
          </label>
          {proofFile && (
            <span className="text-xs font-medium text-slate-600 truncate max-w-xs">
              {proofFile.name}
            </span>
          )}
        </div>
      </div>

      <div className="pt-2 space-y-2">
        <button
          type="submit"
          disabled={hasExperience === null || skills.length === 0}
          className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-sky-600 to-blue-700 py-3 text-sm font-semibold text-white shadow-md hover:brightness-110 disabled:opacity-50 transition"
        >
          <span>Continue to Verification</span>
          <i className="bi bi-arrow-right" />
        </button>
        <p className="text-xs text-slate-400 text-center">
          New volunteers without prior experience start at Tier-0 (General Helper).
        </p>
      </div>
    </form>
  );
}
