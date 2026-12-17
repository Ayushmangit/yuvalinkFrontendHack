import { useCallback, useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import TaskCard from "./TaskCard";

export default function TasksSection({ onTaskUpdated }) {
  const { user, token } = useAuth();
  const [tasks, setTasks] = useState([]);
  const [declineCount, setDeclineCount] = useState(user?.declineCount || 0);
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState("");

  const fetchTasks = useCallback(async () => {
    const authToken = token || localStorage.getItem("token");
    if (!authToken) {
      setLoading(false);
      return;
    }

    try {
      const res = await fetch("http://localhost:3333/tasks/pending", {
        headers: {
          Authorization: `Bearer ${authToken}`,
        },
      });

      if (!res.ok) {
        throw new Error("Failed to fetch tasks");
      }

      const data = await res.json();

      const mappedTasks = (Array.isArray(data) ? data : []).map((item) => ({
        id: item.taskId || item.incidentId,
        taskId: item.taskId,
        incidentId: item.incidentId,
        title: item.title || item.incident,
        status: item.status || "Pending",
        progressStage: item.progressStage || item.status || "Pending",
        severity: item.severity || "High",
        notes: item.notes || "",
        incident: `${item.incident} - ${item.city}`,
        supervisor: item.supervisor || "District Control Room",
        startTime: item.startTime
          ? new Date(item.startTime).toLocaleString()
          : "To be notified",
      }));

      setTasks(mappedTasks);
      if (Array.isArray(data) && data.length > 0 && typeof data[0].declineCount === "number") {
        setDeclineCount(data[0].declineCount);
      } else if (typeof user?.declineCount === "number") {
        setDeclineCount(user.declineCount);
      }
    } catch (err) {
      console.error("Failed to fetch tasks", err);
    } finally {
      setLoading(false);
    }
  }, [token, user?.declineCount]);

  useEffect(() => {
    fetchTasks();
  }, [fetchTasks]);

  const handleAccept = async (incidentId) => {
    try {
      setErrorMsg("");
      const res = await fetch("http://localhost:3333/tasks/pending/accept", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token || localStorage.getItem("token")}`,
        },
        body: JSON.stringify({ incidentId }),
      });

      if (!res.ok) {
        setErrorMsg("Unable to accept mission.");
        return;
      }

      await fetchTasks();
      onTaskUpdated?.();
    } catch (err) {
      console.error("Failed to accept task", err);
    }
  };

  const handleDecline = async (incidentId) => {
    if (declineCount >= 3) return;

    try {
      setErrorMsg("");
      const res = await fetch("http://localhost:3333/tasks/pending/decline", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token || localStorage.getItem("token")}`,
        },
        body: JSON.stringify({ incidentId }),
      });

      const data = await res.json();
      if (!res.ok) {
        setErrorMsg(data.message || "Unable to decline task.");
        return;
      }

      setDeclineCount(data.declineCount ?? declineCount + 1);
      setTasks((prev) => prev.filter((task) => task.incidentId !== incidentId));
      onTaskUpdated?.();
    } catch (err) {
      console.error("Failed to decline task", err);
    }
  };

  const handleUpdateStage = async (taskId, progressStage, notes) => {
    try {
      setErrorMsg("");
      const res = await fetch(`http://localhost:3333/tasks/${taskId}/progress`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token || localStorage.getItem("token")}`,
        },
        body: JSON.stringify({ progressStage, notes }),
      });

      if (!res.ok) {
        setErrorMsg("Failed to update mission stage.");
        return;
      }

      await fetchTasks();
      onTaskUpdated?.();
    } catch (err) {
      console.error("Failed to update mission stage", err);
    }
  };

  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-5 sm:p-6 shadow-sm space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h2 className="font-display text-lg font-bold text-slate-900">
            Assigned Tasks & Missions
          </h2>
          <p className="text-xs text-slate-500">
            Showing missions for {user?.city || "your city"} and direct dispatches
          </p>
        </div>
        <span className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-semibold text-slate-600">
          Declines used: {declineCount}/3
        </span>
      </div>

      {errorMsg && (
        <div className="rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-medium text-red-700">
          {errorMsg}
        </div>
      )}

      {loading ? (
        <div className="py-8 text-center text-sm text-slate-500">
          Loading assigned missions...
        </div>
      ) : tasks.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-200 bg-slate-50 p-8 text-center">
          <i className="bi bi-check2-circle text-2xl text-slate-400" />
          <p className="mt-2 text-sm font-medium text-slate-600">
            No pending missions for {user?.city || "your city"} right now.
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {tasks.map((task) => (
            <TaskCard
              key={task.id}
              {...task}
              onAccept={() => handleAccept(task.incidentId)}
              onDecline={() => handleDecline(task.incidentId)}
              onStageChange={(stage, note) =>
                handleUpdateStage(task.taskId, stage, note)
              }
              declineDisabled={declineCount >= 3}
            />
          ))}
        </div>
      )}

      <div className="flex items-start gap-2 rounded-xl border border-amber-200 bg-amber-50/70 px-3.5 py-2.5 text-xs text-amber-800">
        <i className="bi bi-info-circle-fill mt-0.5 text-amber-600" />
        <span>
          You can decline up to 3 tasks (saved across sessions). Repeated declines may trigger a temporary cooldown.
        </span>
      </div>
    </div>
  );
}
