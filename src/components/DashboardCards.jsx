export default function DashboardCards({
  verified = false,
  activeTasks = 0,
  tier = "-",
  status = "Unavailable",
}) {
  const isAvailable =
    status?.toLowerCase() === "available" || status?.toLowerCase() === "active";

  const cards = [
    {
      label: "Verification",
      value: verified ? "Verified" : "Pending",
      sub: verified ? "Cleared for dispatch" : "Under review",
      icon: verified ? "bi-patch-check-fill" : "bi-hourglass-split",
      badgeClass: verified
        ? "bg-emerald-50 text-emerald-600 border-emerald-200"
        : "bg-amber-50 text-amber-600 border-amber-200",
      valueClass: verified ? "text-emerald-700" : "text-amber-700",
    },
    {
      label: "Active Tasks",
      value: activeTasks,
      sub: activeTasks === 0 ? "No active assignments" : "Missions in progress",
      icon: "bi-clipboard2-pulse-fill",
      badgeClass: "bg-sky-50 text-sky-600 border-sky-200",
      valueClass: "text-slate-900",
    },
    {
      label: "Volunteer Tier",
      value: tier,
      sub: "Skill classification",
      icon: "bi-award-fill",
      badgeClass: "bg-indigo-50 text-indigo-600 border-indigo-200",
      valueClass: "text-indigo-700",
    },
    {
      label: "Availability",
      value: status,
      sub: isAvailable ? "Accepting field alerts" : "Currently offline",
      icon: "bi-broadcast",
      badgeClass: isAvailable
        ? "bg-emerald-50 text-emerald-600 border-emerald-200"
        : "bg-slate-100 text-slate-600 border-slate-200",
      valueClass: isAvailable ? "text-emerald-700" : "text-slate-700",
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {cards.map((card) => (
        <div
          key={card.label}
          className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm flex flex-col justify-between"
        >
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                {card.label}
              </p>
              <h2
                className={`mt-2 font-display text-2xl sm:text-3xl font-extrabold capitalize ${card.valueClass}`}
              >
                {card.value}
              </h2>
            </div>
            <div
              className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border ${card.badgeClass}`}
            >
              <i className={`bi ${card.icon} text-lg`} />
            </div>
          </div>
          <p className="mt-3 text-xs text-slate-500">{card.sub}</p>
        </div>
      ))}
    </div>
  );
}
