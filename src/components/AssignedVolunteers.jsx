import { useCallback, useEffect, useMemo, useState } from "react";
import { useAuth } from "../context/AuthContext";

export default function AssignedVolunteersTable({ onChanged }) {
  const [assigned, setAssigned] = useState([]);
  const [loading, setLoading] = useState(true);
  const { token } = useAuth();
  const [search, setSearch] = useState("");
  const [city, setCity] = useState("All");
  const [removingId, setRemovingId] = useState(null);

  const fetchAssignedVolunteers = useCallback(async () => {
    if (!token) {
      setLoading(false);
      return;
    }

    try {
      const res = await fetch(
        "http://localhost:3333/tasks/assigned-volunteers",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (!res.ok) {
        throw new Error("Failed to fetch assigned volunteers");
      }

      const data = await res.json();

      const mapped = (Array.isArray(data) ? data : []).map((item, index) => ({
        assignmentId: item.id,
        id: `V${String(index + 1).padStart(3, "0")}`,
        name: item.fullName || "-",
        email: item.email || "-",
        incident: item.incident || "-",
        city: item.city || "-",
      }));

      setAssigned(mapped);
    } catch (err) {
      console.error("Error fetching assigned volunteers", err);
    } finally {
      setLoading(false);
    }
  }, [token]);

  useEffect(() => {
    fetchAssignedVolunteers();
  }, [fetchAssignedVolunteers]);

  const handleUnassign = async (assignmentId) => {
    try {
      setRemovingId(assignmentId);
      const res = await fetch(
        `http://localhost:3333/tasks/assigned-volunteers/${assignmentId}`,
        {
          method: "DELETE",
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      if (res.ok) {
        await fetchAssignedVolunteers();
        onChanged?.();
      }
    } catch (err) {
      console.error("Failed to unassign volunteer", err);
    } finally {
      setRemovingId(null);
    }
  };

  const cityOptions = useMemo(() => {
    const unique = new Set(assigned.map((v) => (v.city || "").trim()).filter(Boolean));
    return ["All", ...Array.from(unique)];
  }, [assigned]);

  const filteredAssigned = assigned.filter((v) => {
    const matchSearch =
      v.name.toLowerCase().includes(search.toLowerCase()) ||
      v.email.toLowerCase().includes(search.toLowerCase()) ||
      v.incident.toLowerCase().includes(search.toLowerCase());
    const matchCity =
      city === "All" || (v.city || "").trim().toLowerCase() === city.toLowerCase();
    return matchSearch && matchCity;
  });

  if (loading) {
    return (
      <div className="py-12 text-center text-sm text-slate-500">
        Loading assigned volunteers...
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
            placeholder="Search volunteers or incidents..."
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

      <div className="overflow-x-auto rounded-2xl border border-slate-200">
        <table className="w-full text-sm">
          <thead className="bg-slate-50 border-b border-slate-200 text-xs font-semibold uppercase tracking-wider text-slate-500">
            <tr>
              <th className="px-4 py-3.5 text-left">Volunteer ID</th>
              <th className="px-4 py-3.5 text-left">Name</th>
              <th className="px-4 py-3.5 text-left">Email</th>
              <th className="px-4 py-3.5 text-left">Incident</th>
              <th className="px-4 py-3.5 text-left">City</th>
              <th className="px-4 py-3.5 text-left">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 bg-white">
            {filteredAssigned.length === 0 ? (
              <tr>
                <td colSpan="6" className="px-4 py-10 text-center text-slate-500">
                  No assigned volunteers found.
                </td>
              </tr>
            ) : (
              filteredAssigned.map((v) => (
                <tr key={v.assignmentId || v.id} className="hover:bg-slate-50/80 transition">
                  <td className="px-4 py-3.5 font-mono-code text-xs text-slate-500">
                    {v.id}
                  </td>
                  <td className="px-4 py-3.5 font-semibold text-slate-900">
                    {v.name}
                  </td>
                  <td className="px-4 py-3.5 text-slate-600">{v.email}</td>
                  <td className="px-4 py-3.5 text-slate-800 max-w-xs">{v.incident}</td>
                  <td className="px-4 py-3.5">
                    <span className="inline-flex rounded-full bg-emerald-100 px-2.5 py-0.5 text-xs font-semibold capitalize text-emerald-700">
                      {v.city}
                    </span>
                  </td>
                  <td className="px-4 py-3.5">
                    <button
                      onClick={() => handleUnassign(v.assignmentId)}
                      disabled={removingId === v.assignmentId}
                      className="rounded-lg border border-red-200 bg-red-50 px-3 py-1 text-xs font-semibold text-red-600 hover:bg-red-100 disabled:opacity-50 transition"
                    >
                      {removingId === v.assignmentId ? "..." : "Unassign"}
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
