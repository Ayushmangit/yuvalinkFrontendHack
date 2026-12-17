export default function ProfileStrip({
  role = "Volunteer",
  name = "Field Responder",
  verified = false,
  tier = "-",
  status = "Available",
  city,
}) {
  const initials = (name || "FR")
    .split(" ")
    .map((n) => n[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  const isAvailable =
    status?.toLowerCase() === "available" || status?.toLowerCase() === "active";

  return (
    <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-4 sm:p-5 shadow-sm">
      <div className="flex items-center gap-4">
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-[#0F1C2E] to-sky-600 font-display text-base font-bold text-white">
          {initials}
        </div>
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="font-display text-lg font-bold text-slate-900">
              {name}
            </h3>
            <span
              className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                verified
                  ? "bg-emerald-100 text-emerald-700"
                  : "bg-amber-100 text-amber-800"
              }`}
            >
              <i className={`bi ${verified ? "bi-patch-check-fill" : "bi-clock"}`} />
              {verified ? "Verified" : "Pending Verification"}
            </span>
          </div>
          <p className="mt-0.5 text-xs text-slate-500 capitalize">
            {role} {city ? `• ${city}` : ""}
          </p>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-2.5">
        <span className="rounded-xl border border-sky-200 bg-sky-50 px-3.5 py-1.5 text-xs font-semibold text-sky-700">
          {tier}
        </span>
        <span
          className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-1.5 text-xs font-semibold capitalize ${
            isAvailable
              ? "bg-emerald-100 text-emerald-800"
              : "bg-slate-100 text-slate-600"
          }`}
        >
          <span
            className={`h-2 w-2 rounded-full ${
              isAvailable ? "bg-emerald-500" : "bg-slate-400"
            }`}
          />
          {status}
        </span>
      </div>
    </div>
  );
}
