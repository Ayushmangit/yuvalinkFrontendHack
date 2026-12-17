import { useMemo, useState } from "react";
import { useAuth } from "../context/AuthContext";

export default function PendingRequestsTable({
  requests = [],
  loading,
  onVerified,
}) {
  const { token } = useAuth();
  const [search, setSearch] = useState("");
  const [city, setCity] = useState("All");
  const [tierByUser, setTierByUser] = useState({});
  const [verifyingId, setVerifyingId] = useState(null);
  const [feedback, setFeedback] = useState(null);

  const cityOptions = useMemo(() => {
    const unique = new Set(requests.map((r) => (r.city || "").trim()).filter(Boolean));
    return ["All", ...Array.from(unique)];
  }, [requests]);

  const filteredRequests = requests.filter((r) => {
    const name = (r.fullName || r.name || "").toLowerCase();
    const email = (r.email || "").toLowerCase();
    const skills = (r.skills || "").toLowerCase();
    const matchSearch =
      name.includes(search.toLowerCase()) ||
      email.includes(search.toLowerCase()) ||
      skills.includes(search.toLowerCase());
    const matchCity =
      city === "All" || (r.city || "").trim().toLowerCase() === city.toLowerCase();
    return matchSearch && matchCity;
  });

  const handleVerify = async (volunteerId) => {
    const tier = tierByUser[volunteerId] || "2";
    try {
      setVerifyingId(volunteerId);
      setFeedback(null);
      const res = await fetch(
        `http://localhost:3333/auth/volunteers/${volunteerId}/verify`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({ verification: "verified", tier }),
        }
      );

      if (!res.ok) {
        setFeedback({ type: "error", text: "Failed to verify volunteer." });
        return;
      }

      setFeedback({
        type: "success",
        text: `Volunteer #${volunteerId} verified at Tier-${tier}.`,
      });
      onVerified?.();
    } catch (err) {
      console.error(err);
      setFeedback({ type: "error", text: "Server error verifying volunteer." });
    } finally {
      setVerifyingId(null);
    }
  };

  if (loading) {
    return (
      <div className="py-12 text-center text-sm text-slate-500">
        Loading pending verification requests...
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
            placeholder="Search by name, email, or skill..."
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
              <th className="px-4 py-3.5 text-left">Name</th>
              <th className="px-4 py-3.5 text-left">Email</th>
              <th className="px-4 py-3.5 text-left">City</th>
              <th className="px-4 py-3.5 text-left">Skills</th>
              <th className="px-4 py-3.5 text-left">Assign Tier & Approve</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 bg-white">
            {filteredRequests.length === 0 ? (
              <tr>
                <td colSpan="6" className="px-4 py-10 text-center text-slate-500">
                  All registered volunteers are verified!
                </td>
              </tr>
            ) : (
              filteredRequests.map((r) => (
                <tr key={r.id} className="hover:bg-slate-50/80 transition">
                  <td className="px-4 py-3.5 font-mono-code text-xs text-slate-500">
                    #{r.id}
                  </td>
                  <td className="px-4 py-3.5 font-semibold text-slate-900">
                    {r.fullName || r.name}
                  </td>
                  <td className="px-4 py-3.5 text-slate-600">{r.email}</td>
                  <td className="px-4 py-3.5 text-slate-700">{r.city}</td>
                  <td className="px-4 py-3.5">
                    <span className="inline-flex rounded-full bg-sky-50 px-2.5 py-0.5 text-xs font-medium text-sky-700">
                      {r.skills}
                    </span>
                  </td>
                  <td className="px-4 py-3.5">
                    <div className="flex items-center gap-2">
                      <select
                        value={tierByUser[r.id] || "2"}
                        onChange={(e) =>
                          setTierByUser((prev) => ({ ...prev, [r.id]: e.target.value }))
                        }
                        className="rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs text-slate-700"
                      >
                        <option value="1">Tier 1 (Helper)</option>
                        <option value="2">Tier 2 (Field Lead)</option>
                        <option value="3">Tier 3 (Specialist)</option>
                      </select>
                      <button
                        onClick={() => handleVerify(r.id)}
                        disabled={verifyingId === r.id}
                        className="rounded-lg bg-emerald-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-emerald-700 disabled:opacity-50 transition"
                      >
                        {verifyingId === r.id ? "..." : "Verify"}
                      </button>
                    </div>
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
