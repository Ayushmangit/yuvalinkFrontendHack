export default function TeamDetails({
  teamName = "-",
  category = "-",
  role = "-",
  leaderName = "-",
  leaderContact = "-",
}) {
  const fields = [
    { label: "Team Name", value: teamName, icon: "bi-people" },
    { label: "Team Category", value: category, icon: "bi-tags" },
    { label: "Assigned Role", value: role, icon: "bi-person-badge" },
    {
      label: "Team Leader Contact",
      value: `${leaderName}${leaderContact ? ` (${leaderContact})` : ""}`,
      icon: "bi-telephone",
    },
  ];

  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-5 sm:p-6 shadow-sm space-y-4">
      <div>
        <h2 className="font-display text-lg font-bold text-slate-900">
          Squad & Team Details
        </h2>
        <p className="text-xs text-slate-500">
          Your active deployment unit and leadership contact
        </p>
      </div>

      <div className="space-y-3">
        {fields.map((item) => (
          <div
            key={item.label}
            className="flex items-start gap-3 rounded-2xl border border-slate-200 bg-slate-50/70 p-3.5"
          >
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white border border-slate-200 text-sky-600">
              <i className={`bi ${item.icon}`} />
            </div>
            <div>
              <span className="block text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                {item.label}
              </span>
              <p className="mt-0.5 text-sm font-semibold text-slate-900">
                {item.value}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
