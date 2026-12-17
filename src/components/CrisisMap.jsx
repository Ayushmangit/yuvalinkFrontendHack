import { useEffect, useRef } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

const SEVERITY_COLORS = {
  Critical: "#ef4444",
  High: "#f97316",
  Medium: "#eab308",
  Low: "#0ea5e9",
};

export default function CrisisMap({ incidents = [], volunteers = [] }) {
  const mapContainerRef = useRef(null);
  const mapInstanceRef = useRef(null);
  const layerGroupRef = useRef(null);

  useEffect(() => {
    if (!mapContainerRef.current || mapInstanceRef.current) return;

    const map = L.map(mapContainerRef.current, {
      center: [22.9734, 78.6569],
      zoom: 5,
      scrollWheelZoom: false,
    });

    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution: "&copy; OpenStreetMap contributors",
      maxZoom: 18,
    }).addTo(map);

    layerGroupRef.current = L.layerGroup().addTo(map);
    mapInstanceRef.current = map;

    return () => {
      map.remove();
      mapInstanceRef.current = null;
      layerGroupRef.current = null;
    };
  }, []);

  useEffect(() => {
    const map = mapInstanceRef.current;
    const layerGroup = layerGroupRef.current;
    if (!map || !layerGroup) return;

    layerGroup.clearLayers();
    const bounds = [];

    incidents.forEach((inc, idx) => {
      if (typeof inc.latitude !== "number" || typeof inc.longitude !== "number") {
        return;
      }
      const jitter = (idx % 5) * 0.015;
      const lat = inc.latitude + jitter;
      const lng = inc.longitude + jitter;
      const color = SEVERITY_COLORS[inc.severity] || SEVERITY_COLORS.High;

      const marker = L.circleMarker([lat, lng], {
        radius: inc.severity === "Critical" ? 13 : 10,
        color: "#ffffff",
        weight: 2,
        fillColor: color,
        fillOpacity: 0.9,
      });

      marker.bindPopup(
        `<div style="min-width:180px;font-family:Inter,sans-serif;">
          <div style="font-size:11px;font-weight:700;text-transform:uppercase;color:${color};margin-bottom:4px;">
            ${inc.severity || "High"} Incident • ${inc.city}
          </div>
          <div style="font-size:13px;font-weight:700;color:#0f172a;margin-bottom:4px;">
            ${inc.name}
          </div>
          <div style="font-size:12px;color:#475569;">
            Assigned Volunteers: <strong>${inc.assignedVolunteers ?? 0}</strong>
          </div>
        </div>`
      );

      marker.addTo(layerGroup);
      bounds.push([lat, lng]);
    });

    volunteers
      .filter((v) => v.role !== "admin")
      .forEach((vol, idx) => {
        if (typeof vol.latitude !== "number" || typeof vol.longitude !== "number") {
          return;
        }
        const offsetLat = ((idx % 4) - 1.5) * 0.03;
        const offsetLng = (((idx + 2) % 4) - 1.5) * 0.03;
        const lat = vol.latitude + offsetLat;
        const lng = vol.longitude + offsetLng;
        const isActive = vol.status === "active";
        const color = isActive ? "#10b981" : "#64748b";

        const marker = L.circleMarker([lat, lng], {
          radius: 7,
          color: "#ffffff",
          weight: 2,
          fillColor: color,
          fillOpacity: 0.9,
        });

        marker.bindPopup(
          `<div style="min-width:170px;font-family:Inter,sans-serif;">
            <div style="font-size:11px;font-weight:700;text-transform:uppercase;color:${color};margin-bottom:2px;">
              ${isActive ? "Available Volunteer" : "Offline Volunteer"}
            </div>
            <div style="font-size:13px;font-weight:700;color:#0f172a;">
              ${vol.fullName || vol.email}
            </div>
            <div style="font-size:12px;color:#475569;margin-top:2px;">
              ${vol.city} • ${vol.skills || "General"}
            </div>
          </div>`
        );

        marker.addTo(layerGroup);
        bounds.push([lat, lng]);
      });

    if (bounds.length > 0) {
      map.fitBounds(bounds, { padding: [40, 40], maxZoom: 10 });
    }
  }, [incidents, volunteers]);

  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-5 sm:p-6 shadow-sm space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="font-display text-lg font-bold text-slate-900">
            Live Crisis & Responder Map
          </h3>
          <p className="text-xs text-slate-500">
            Geographic view of active incident zones and registered city responders
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 text-xs font-medium text-slate-600">
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-red-500" />
            Critical / High Incident
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-500" />
            Available Volunteer
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-slate-500" />
            Offline
          </span>
        </div>
      </div>

      <div
        ref={mapContainerRef}
        className="h-72 sm:h-80 w-full rounded-2xl border border-slate-200 overflow-hidden z-0"
      />
    </div>
  );
}
