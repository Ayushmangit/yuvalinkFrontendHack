import { useMemo, useState } from "react";

export default function TotalVolunteerTable({ volunteers = [], loading }) {
  const [search, setSearch] = useState("");
  const [city, setCity] = useState("All");
  const [skill, setSkill] = useState("All");

  const cityOptions = useMemo(() => {
    const unique = new Set(volunteers.map((v) => (v.city || "").trim()).filter(Boolean));
    return ["All", ...Array.from(unique)];
  }, [volunteers]);

  const filteredVolunteers = volunteers.filter((v) => {
    const name = (v.fullName || "").toLowerCase();
    const email = (v.email || "").toLowerCase();
    const matchSearch =
      name.includes(search.toLowerCase()) ||
      email.includes(search.toLowerCase());

    const matchCity =
      city === "All" || (v.city || "").trim().toLowerCase() === city.toLowerCase();
    const matchSkill =
      skill === "All" || (v.skills || "").toLowerCase().includes(skill.toLowerCase());

    return matchSearch && matchCity && matchSkill;
  });

  if (loading) {
    return (
      <div className="py-12 text-center text-sm text-slate-500">
        Loading volunteers...
      </div>
    );
  }

  return (
    <div className="space-y-5">
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <i className="bi bi-search absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 text-sm" />
          <input
            type="text"
            placeholder="Search by name or email..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full rounded-xl border border-slate-200 bg-slate-50 pl-10 pr-4 py-2.5 text-sm focus:border-sky-500 focus:bg-white focus:outline-none"
          />
        </div>

        <select
          value={city}
          onChange={(e) => setCity(e.target.value)}
          className="rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-700"
        >
          {cityOptions.map((c) => (
            <option key={c} value={c}>
              {c === "All" ? "All Cities" : c}
            </option>
          ))}
        </select>

        <select
          value={skill}
          onChange={(e) => setSkill(e.target.value)}
          className="rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-700"
        >
          <option value="All">All Skills</option>
          <option value="Medical Aid">Medical Aid</option>
          <option value="Logistics">Logistics</option>
          <option value="Rescue Operations">Rescue Operations</option>
          <option value="First Aid">First Aid</option>
        </select>
      </div>

      <div className="overflow-x-auto rounded-2xl border border-slate-200">
        <table className="w-full text-sm">
          <thead className="bg-slate-50 border-b border-slate-200 text-xs font-semibold uppercase tracking-wider text-slate-500">
            <tr>
              <th className="px-4 py-3.5 text-left">ID</th>
              <th className="px-4 py-3.5 text-left">Name</th>
              <th className="px-4 py-3.5 text-left">Email</th>
              <th className="px-4 py-3.5 text-left">City</th>
              <th className="px-4 py-3.5 text-left">Skills</th>
              <th className="px-4 py-3.5 text-left">Tier</th>
              <th className="px-4 py-3.5 text-left">Verification</th>
              <th className="px-4 py-3.5 text-left">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 bg-white">
            {filteredVolunteers.length === 0 ? (
              <tr>
                <td colSpan="8" className="px-4 py-10 text-center text-slate-500">
                  No volunteers match the selected filters.
                </td>
              </tr>
            ) : (
              filteredVolunteers.map((v) => (
                <tr key={v.id} className="hover:bg-slate-50/80 transition">
                  <td className="px-4 py-3.5 font-mono-code text-xs text-slate-500">
                    #{v.id}
                  </td>
                  <td className="px-4 py-3.5 font-semibold text-slate-900">
                    {v.fullName}
                  </td>
                  <td className="px-4 py-3.5 text-slate-600">{v.email}</td>
                  <td className="px-4 py-3.5 text-slate-700">{v.city}</td>
                  <td className="px-4 py-3.5 text-slate-600">{v.skills}</td>
                  <td className="px-4 py-3.5">
                    <span className="inline-flex rounded-full bg-sky-100 px-2.5 py-0.5 text-xs font-semibold text-sky-700">
                      Tier-{v.tier || "1"}
                    </span>
                  </td>
                  <td className="px-4 py-3.5">
                    <span
                      className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-semibold capitalize ${
                        v.verification === "verified"
                          ? "bg-emerald-100 text-emerald-700"
                          : "bg-amber-100 text-amber-800"
                      }`}
                    >
                      {v.verification || "unverified"}
                    </span>
                  </td>
                  <td className="px-4 py-3.5">
                    <span
                      className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-semibold capitalize ${
                        v.status === "active"
                          ? "bg-emerald-100 text-emerald-700"
                          : "bg-slate-100 text-slate-600"
                      }`}
                    >
                      {v.status || "active"}
                    </span>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
