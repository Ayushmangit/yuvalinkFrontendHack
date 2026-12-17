import { useMemo, useState } from "react";
import { useAuth } from "../context/AuthContext";

const SEVERITY_BADGE = {
  Critical: "bg-red-100 text-red-700",
  High: "bg-orange-100 text-orange-700",
  Medium: "bg-amber-100 text-amber-800",
  Low: "bg-sky-100 text-sky-700",
};

export default function ActiveIncidentsTable({
  incidents = [],
  volunteers = [],
  loading,
  onAssigned,
}) {
  const { token } = useAuth();
  const [search, setSearch] = useState("");
  const [city, setCity] = useState("All");
  const [selectedVolunteerByIncident, setSelectedVolunteerByIncident] = useState({});
  const [busyId, setBusyId] = useState(null);
  const [feedback, setFeedback] = useState(null);

  const cityOptions = useMemo(() => {
    const unique = new Set(incidents.map((i) => (i.city || "").trim()).filter(Boolean));
    return ["All", ...Array.from(unique)];
  }, [incidents]);

  const volunteerOptions = useMemo(
    () => volunteers.filter((v) => v.role !== "admin"),
    [volunteers]
  );

  const filteredIncidents = incidents.filter((i) => {
    const name = i.name || i.incidentName || i.title || "";
    const incidentCity = (i.city || "").trim();
    const matchSearch =
      name.toLowerCase().includes(search.toLowerCase()) ||
      incidentCity.toLowerCase().includes(search.toLowerCase());
    const matchCity =
      city === "All" || incidentCity.toLowerCase() === city.toLowerCase();
    return matchSearch && matchCity;
  });

  const handleAssignVolunteer = async (incidentId) => {
    const volunteerId = selectedVolunteerByIncident[incidentId];
    if (!volunteerId) {
      setFeedback({ type: "error", text: "Please select a volunteer first." });
      return;
    }

    try {
      setBusyId(incidentId);
      setFeedback(null);
      const res = await fetch("http://localhost:3333/tasks/assigned-volunteers", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          incidentId,
          volunteerId: Number(volunteerId),
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        setFeedback({ type: "error", text: data.message || "Assignment failed." });
        return;
      }

      setFeedback({ type: "success", text: "Volunteer assigned to incident." });
      onAssigned?.();
    } catch (err) {
      console.error(err);
      setFeedback({ type: "error", text: "Failed to assign volunteer." });
    } finally {
      setBusyId(null);
    }
  };

  const handleResolve = async (incidentId) => {
    try {
      setBusyId(incidentId);
      setFeedback(null);
      const res = await fetch(
        `http://localhost:3333/incidents/${incidentId}/resolve`,
        {
          method: "PATCH",
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      if (!res.ok) {
        setFeedback({ type: "error", text: "Failed to resolve incident." });
        return;
      }

      setFeedback({ type: "success", text: `Incident #${incidentId} marked resolved.` });
      onAssigned?.();
    } catch (err) {
      console.error(err);
      setFeedback({ type: "error", text: "Server error resolving incident." });
    } finally {
      setBusyId(null);
    }
  };

  if (loading) {
    return (
      <div className="py-12 text-center text-sm text-slate-500">
        Loading active incidents...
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
            placeholder="Search incidents or city..."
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
      </div>

      {feedback && (
        <div
          className={`rounded-xl border px-4 py-2.5 text-xs font-medium ${
            feedback.type === "success"
              ? "border-emerald-200 bg-emerald-50 text-emerald-800"
              : "border-red-200 bg-red-50 text-red-700"
          }`}
        >
          {feedback.text}
        </div>
      )}

      <div className="overflow-x-auto rounded-2xl border border-slate-200">
        <table className="w-full text-sm">
          <thead className="bg-slate-50 border-b border-slate-200 text-xs font-semibold uppercase tracking-wider text-slate-500">
            <tr>
              <th className="px-4 py-3.5 text-left">ID</th>
              <th className="px-4 py-3.5 text-left">Incident</th>
              <th className="px-4 py-3.5 text-left">Severity</th>
              <th className="px-4 py-3.5 text-left">City</th>
              <th className="px-4 py-3.5 text-left">Assigned</th>
              <th className="px-4 py-3.5 text-left">Assign Volunteer</th>
              <th className="px-4 py-3.5 text-left">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 bg-white">
            {filteredIncidents.length === 0 ? (
              <tr>
                <td colSpan="7" className="px-4 py-10 text-center text-slate-500">
                  No active incidents found.
                </td>
              </tr>
            ) : (
              filteredIncidents.map((i) => (
                <tr key={i.id} className="hover:bg-slate-50/80 transition">
                  <td className="px-4 py-3.5 font-mono-code text-xs text-slate-500">
                    #{i.id}
                  </td>
                  <td className="px-4 py-3.5 font-semibold text-slate-900 max-w-xs">
                    {i.name || i.title}
                  </td>
                  <td className="px-4 py-3.5">
                    <span
                      className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                        SEVERITY_BADGE[i.severity] || SEVERITY_BADGE.High
                      }`}
                    >
                      {i.severity || "High"}
                    </span>
                  </td>
                  <td className="px-4 py-3.5">
                    <span className="inline-flex rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-semibold capitalize text-slate-700">
                      {i.city}
                    </span>
                  </td>
                  <td className="px-4 py-3.5 font-mono-code font-semibold text-slate-700">
                    {i.assignedVolunteers ?? 0}
                  </td>
                  <td className="px-4 py-3.5">
                    {volunteerOptions.length === 0 ? (
                      <span className="text-xs text-slate-400">No volunteers</span>
                    ) : (
                      <div className="flex items-center gap-2">
                        <select
                          value={selectedVolunteerByIncident[i.id] || ""}
                          onChange={(e) =>
                            setSelectedVolunteerByIncident((prev) => ({
                              ...prev,
                              [i.id]: e.target.value,
                            }))
                          }
                          className="rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs text-slate-700 max-w-[160px]"
                        >
                          <option value="">Select volunteer...</option>
                          {volunteerOptions.map((v) => (
                            <option key={v.id} value={v.id}>
                              {v.fullName} ({v.city})
                            </option>
                          ))}
                        </select>
                        <button
                          onClick={() => handleAssignVolunteer(i.id)}
                          disabled={busyId === i.id}
                          className="rounded-lg bg-sky-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-sky-700 disabled:opacity-50 transition"
                        >
                          Assign
                        </button>
                      </div>
                    )}
                  </td>
                  <td className="px-4 py-3.5">
                    <button
                      onClick={() => handleResolve(i.id)}
                      disabled={busyId === i.id}
                      className="rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-700 hover:bg-emerald-100 disabled:opacity-50 transition"
                    >
                      Resolve
                    </button>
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
