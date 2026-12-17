export default function ActivityHistory({ activities = [] }) {
  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-5 sm:p-6 shadow-sm space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="font-display text-lg font-bold text-slate-900">
            Activity History
          </h2>
          <p className="text-xs text-slate-500">
            Completed disaster relief deployments and review status
          </p>
        </div>
        <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600">
          {activities.length} Records
        </span>
      </div>

      {activities.length === 0 ? (
        <p className="py-6 text-center text-sm text-slate-500">
          No activity recorded yet.
        </p>
      ) : (
        <div className="overflow-x-auto rounded-2xl border border-slate-200">
          <table className="w-full text-sm">
            <thead className="bg-slate-50 border-b border-slate-200 text-xs font-semibold uppercase tracking-wider text-slate-500">
              <tr>
                <th className="px-4 py-3 text-left">Date</th>
                <th className="px-4 py-3 text-left">Incident</th>
                <th className="px-4 py-3 text-left">Task</th>
                <th className="px-4 py-3 text-left">Status</th>
                <th className="px-4 py-3 text-left">Feedback</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 bg-white">
              {activities.map((item, index) => (
                <tr key={index} className="hover:bg-slate-50/80 transition">
                  <td className="px-4 py-3 font-mono-code text-xs text-slate-500 whitespace-nowrap">
                    {item.date}
                  </td>
                  <td className="px-4 py-3 font-semibold text-slate-900">
                    {item.incident}
                  </td>
                  <td className="px-4 py-3 text-slate-600">{item.task}</td>
                  <td className="px-4 py-3">
                    <span
                      className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                        item.status === "Completed"
                          ? "bg-emerald-100 text-emerald-700"
                          : item.status === "Declined"
                          ? "bg-red-100 text-red-700"
                          : "bg-sky-100 text-sky-700"
                      }`}
                    >
                      {item.status}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-xs font-medium text-slate-600">
                    {item.feedback}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
