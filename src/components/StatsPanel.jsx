import { useEffect, useRef, useState } from "react";
import { useAuth } from "../context/AuthContext";
import DetailsModal from "../components/DetailsModal";
import TotalVolunteerTable from "../components/Totalvolunteer";
import PendingRequestsTable from "./PendingRequest";
import ActiveIncidentsTable from "./ActiveIncident";
import AssignedVolunteersTable from "./AssignedVolunteers";

export default function StatsPanel({ refreshKey = 0, onDataLoaded }) {
  const [openModal, setOpenModal] = useState(false);
  const [modalType, setModalType] = useState("");
  const { token } = useAuth();
  const [volunteers, setVolunteers] = useState([]);
  const [pendingVolunteers, setPendingVolunteers] = useState([]);
  const [incidents, setIncidents] = useState([]);
  const [assignedCount, setAssignedCount] = useState(0);
  const [loadingStats, setLoadingStats] = useState(true);
  const [localRefresh, setLocalRefresh] = useState(0);

  const onDataLoadedRef = useRef(onDataLoaded);
  useEffect(() => {
    onDataLoadedRef.current = onDataLoaded;
  }, [onDataLoaded]);

  const openDetails = (type) => {
    setModalType(type);
    setOpenModal(true);
  };

  useEffect(() => {
    if (!token) {
      setLoadingStats(false);
      return;
    }

    const fetchStats = async () => {
      try {
        setLoadingStats(true);

        const [incidentsRes, volunteersRes, pendingRes, assignedRes] =
          await Promise.all([
            fetch("http://localhost:3333/incidents", {
              headers: {
                Authorization: `Bearer ${token}`,
                Accept: "application/json",
              },
            }),
            fetch("http://localhost:3333/auth/", {
              headers: {
                Authorization: `Bearer ${token}`,
                Accept: "application/json",
              },
            }),
            fetch("http://localhost:3333/auth/pending-volunteers", {
              headers: {
                Authorization: `Bearer ${token}`,
                Accept: "application/json",
              },
            }),
            fetch("http://localhost:3333/tasks/assigned-volunteers", {
              headers: {
                Authorization: `Bearer ${token}`,
                Accept: "application/json",
              },
            }),
          ]);

        const [incidentsData, volunteersData, pendingData, assignedData] =
          await Promise.all([
            incidentsRes.ok ? incidentsRes.json() : [],
            volunteersRes.ok ? volunteersRes.json() : [],
            pendingRes.ok ? pendingRes.json() : [],
            assignedRes.ok ? assignedRes.json() : [],
          ]);

        const safeIncidents = Array.isArray(incidentsData) ? incidentsData : [];
        const safeVolunteers = Array.isArray(volunteersData) ? volunteersData : [];
        const safePending = Array.isArray(pendingData) ? pendingData : [];
        const safeAssigned = Array.isArray(assignedData) ? assignedData : [];

        setIncidents(safeIncidents);
        setVolunteers(safeVolunteers);
        setPendingVolunteers(safePending);
        setAssignedCount(safeAssigned.length);
        onDataLoadedRef.current?.({
          incidents: safeIncidents,
          volunteers: safeVolunteers,
        });
      } catch (err) {
        console.error("Stats fetch failed", err);
        setIncidents([]);
        setVolunteers([]);
        setPendingVolunteers([]);
        setAssignedCount(0);
      } finally {
        setLoadingStats(false);
      }
    };

    fetchStats();
  }, [token, refreshKey, localRefresh]);

  const statCards = [
    {
      key: "volunteers",
      label: "Total Volunteers",
      value: loadingStats ? "—" : volunteers.filter((v) => v.role !== "admin").length,
      sub: "Registered responders",
      icon: "bi-people-fill",
      accent: "bg-sky-50 text-sky-600 border-sky-200",
    },
    {
      key: "requests",
      label: "Pending Verification",
      value: loadingStats ? "—" : pendingVolunteers.length,
      sub: "Awaiting admin approval",
      icon: "bi-hourglass-split",
      accent: "bg-amber-50 text-amber-600 border-amber-200",
    },
    {
      key: "incidents",
      label: "Active Incidents",
      value: loadingStats ? "—" : incidents.length,
      sub: "Live emergency zones",
      icon: "bi-exclamation-triangle-fill",
      accent: "bg-red-50 text-red-600 border-red-200",
    },
    {
      key: "assigned",
      label: "Assigned Volunteers",
      value: loadingStats ? "—" : assignedCount,
      sub: "Currently deployed",
      icon: "bi-person-check-fill",
      accent: "bg-emerald-50 text-emerald-600 border-emerald-200",
    },
  ];

  const triggerRefresh = () => setLocalRefresh((r) => r + 1);

  return (
    <div className="h-full rounded-3xl border border-slate-200 bg-white p-5 sm:p-6 shadow-sm flex flex-col">
      <div className="flex items-center justify-between mb-5">
        <div>
          <h3 className="font-display text-lg font-bold text-slate-900">
            Operations Overview
          </h3>
          <p className="text-xs text-slate-500">
            Click any metric card to manage incidents, approvals, and deployments
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 flex-1">
        {statCards.map((card) => (
          <button
            key={card.key}
            type="button"
            onClick={() => openDetails(card.key)}
            className="group text-left rounded-2xl border border-slate-200 bg-slate-50/70 p-5 flex flex-col justify-between hover:border-sky-300 hover:bg-white hover:shadow-md transition"
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                  {card.label}
                </p>
                <p className="mt-2 font-display text-3xl font-extrabold text-slate-900">
                  {card.value}
                </p>
                <p className="mt-1 text-xs text-slate-500">{card.sub}</p>
              </div>
              <div
                className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border ${card.accent}`}
              >
                <i className={`bi ${card.icon} text-lg`} />
              </div>
            </div>

            <div className="mt-4 pt-3 border-t border-slate-200/80 flex items-center justify-between text-xs font-semibold text-sky-600 group-hover:text-sky-700">
              <span>Manage & Inspect</span>
              <i className="bi bi-arrow-right group-hover:translate-x-0.5 transition" />
            </div>
          </button>
        ))}
      </div>

      {openModal && (
        <DetailsModal
          title={
            modalType === "volunteers"
              ? "Registered Volunteers"
              : modalType === "requests"
              ? "Pending Volunteer Verifications"
              : modalType === "incidents"
              ? "Active Incidents & Dispatch"
              : modalType === "assigned"
              ? "Assigned Volunteers"
              : ""
          }
          onClose={() => setOpenModal(false)}
        >
          {modalType === "volunteers" && (
            <TotalVolunteerTable
              volunteers={volunteers.filter((v) => v.role !== "admin")}
              loading={loadingStats}
            />
          )}
          {modalType === "requests" && (
            <PendingRequestsTable
              requests={pendingVolunteers}
              loading={loadingStats}
              onVerified={triggerRefresh}
            />
          )}
          {modalType === "incidents" && (
            <ActiveIncidentsTable
              incidents={incidents}
              volunteers={volunteers}
              loading={loadingStats}
              onAssigned={triggerRefresh}
            />
          )}
          {modalType === "assigned" && (
            <AssignedVolunteersTable onChanged={triggerRefresh} />
          )}
        </DetailsModal>
      )}
    </div>
  );
}
