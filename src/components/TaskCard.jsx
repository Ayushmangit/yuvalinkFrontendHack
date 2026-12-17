import { useState } from "react";

const STAGES = ["Accepted", "En Route", "On Site", "Completed"];

const SEVERITY_STYLE = {
  Critical: "bg-red-100 text-red-700",
  High: "bg-orange-100 text-orange-700",
  Medium: "bg-amber-100 text-amber-800",
  Low: "bg-sky-100 text-sky-700",
};

export default function TaskCard({
  title,
  status,
  progressStage = "Pending",
  severity = "High",
  notes = "",
  incident,
  supervisor,
  startTime,
  onAccept,
  onDecline,
  onStageChange,
  declineDisabled,
}) {
  const [note, setNote] = useState(notes || "");
  const [updating, setUpdating] = useState(false);

  const currentStage = progressStage || status;
  const isAcceptedOrActive = status === "Accepted" || status === "Completed";

  const handleStageClick = async (stage) => {
    if (!onStageChange) return;
    setUpdating(true);
    try {
      await onStageChange(stage, note);
    } finally {
      setUpdating(false);
    }
  };

  return (
    <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-5 space-y-4 hover:bg-white hover:border-sky-200 transition">
      <div className="flex items-start justify-between gap-3">
        <div className="space-y-1">
          <span
            className={`inline-flex rounded-md px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider ${
              SEVERITY_STYLE[severity] || SEVERITY_STYLE.High
            }`}
          >
            {severity} Severity
          </span>
          <h3 className="font-display text-base font-bold text-slate-900">
            {title}
          </h3>
        </div>
        <span
          className={`shrink-0 rounded-full px-3 py-1 text-xs font-semibold ${
            currentStage === "Pending"
              ? "bg-amber-100 text-amber-800"
              : currentStage === "Completed"
              ? "bg-emerald-100 text-emerald-700"
              : "bg-sky-100 text-sky-700"
          }`}
        >
          {currentStage}
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs text-slate-600">
        <div className="rounded-xl bg-white border border-slate-200 px-3 py-2">
          <span className="block text-[11px] text-slate-400">Incident</span>
          <span className="font-semibold text-slate-800">{incident}</span>
        </div>
        <div className="rounded-xl bg-white border border-slate-200 px-3 py-2">
          <span className="block text-[11px] text-slate-400">Supervisor</span>
          <span className="font-semibold text-slate-800">{supervisor}</span>
        </div>
        <div className="rounded-xl bg-white border border-slate-200 px-3 py-2">
          <span className="block text-[11px] text-slate-400">Start Time</span>
          <span className="font-semibold text-slate-800">{startTime}</span>
        </div>
      </div>

      {status === "Pending" && (
        <div className="flex gap-3 pt-1">
          <button
            onClick={onAccept}
            className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-700 transition"
          >
            <i className="bi bi-check-lg" />
            <span>Accept Mission</span>
          </button>

          <button
            onClick={onDecline}
            disabled={declineDisabled}
            className={`inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-semibold transition ${
              declineDisabled
                ? "bg-slate-200 text-slate-400 cursor-not-allowed"
                : "border border-red-200 bg-red-50 text-red-600 hover:bg-red-100"
            }`}
          >
            <i className="bi bi-x-lg" />
            <span>Decline</span>
          </button>
        </div>
      )}

      {isAcceptedOrActive && (
        <div className="rounded-xl border border-slate-200 bg-white p-3.5 space-y-3">
          <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
            Field Progress Checkpoints
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {STAGES.map((stage) => {
              const active = currentStage === stage;
              return (
                <button
                  key={stage}
                  type="button"
                  disabled={updating}
                  onClick={() => handleStageClick(stage)}
                  className={`rounded-lg px-2.5 py-1.5 text-xs font-semibold border transition ${
                    active
                      ? stage === "Completed"
                        ? "border-emerald-600 bg-emerald-600 text-white"
                        : "border-sky-600 bg-sky-600 text-white"
                      : "border-slate-200 bg-slate-50 text-slate-600 hover:bg-slate-100"
                  }`}
                >
                  {stage}
                </button>
              );
            })}
          </div>
          <input
            type="text"
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="Optional field note (e.g. Distributed 40 aid kits)..."
            className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs text-slate-800 focus:border-sky-500 focus:bg-white focus:outline-none"
          />
        </div>
      )}
    </div>
  );
}
