import { useEffect, useRef, useState } from "react";
import DetailsModal from "./DetailsModal";
import { useAuth } from "../context/AuthContext";

export default function NewsFeed({ onViewAll, onDataLoaded, onActivate }) {
  const [news, setNews] = useState([]);
  const [loading, setLoading] = useState(true);
  const { token } = useAuth();
  const [showModal, setShowModal] = useState(false);
  const [selectedIncident, setSelectedIncident] = useState(null);
  const [city, setCity] = useState("");
  const [statusMsg, setStatusMsg] = useState(null);
  const onDataLoadedRef = useRef(onDataLoaded);

  useEffect(() => {
    onDataLoadedRef.current = onDataLoaded;
  }, [onDataLoaded]);

  useEffect(() => {
    const headers = token ? { Authorization: `Bearer ${token}` } : {};
    fetch("http://localhost:3333/news", { headers })
      .then((res) => (res.ok ? res.json() : Promise.reject(new Error("News fetch failed"))))
      .then((data) => {
        const articles = data.articles || [];
        setNews(articles);
        onDataLoadedRef.current?.(articles);
        setLoading(false);
      })
      .catch((err) => {
        console.error("News API error:", err);
        setLoading(false);
      });
  }, [token]);

  const handleActivate = async (item) => {
    if (!token) {
      setStatusMsg({ type: "error", text: "Not authenticated. Please sign in again." });
      return;
    }

    if (!city || city.trim() === "") {
      setStatusMsg({ type: "error", text: "City is required to activate an incident." });
      return;
    }

    const payload = {
      name: item.title,
      description: item.description || "No description provided",
      city: city.trim(),
    };

    try {
      const res = await fetch("http://localhost:3333/incidents", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(payload),
      });

      const data = await res.json();

      if (!res.ok) {
        setStatusMsg({ type: "error", text: data.message || "Activation failed." });
        return;
      }

      setShowModal(false);
      setCity("");
      setStatusMsg({ type: "success", text: `Incident activated for ${payload.city}.` });
    } catch (err) {
      console.error("ERROR 👉", err);
      setStatusMsg({ type: "error", text: "Server error while activating incident." });
    }
  };

  return (
    <div className="w-full space-y-5">
      {/* HEADER */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-amber-500 animate-pulse" />
            <h3 className="font-display text-lg sm:text-xl font-bold text-slate-900">
              Live Disaster Feed
            </h3>
          </div>
          <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
            Real-time emergency alerts across India ready for admin verification
          </p>
        </div>

        <button
          onClick={onViewAll}
          className="inline-flex items-center gap-2 rounded-xl bg-[#0F1C2E] px-4 py-2 text-xs sm:text-sm font-semibold text-white hover:bg-slate-800 transition"
        >
          <span>View All ({news.length})</span>
          <i className="bi bi-arrow-right" />
        </button>
      </div>

      {statusMsg && (
        <div
          className={`rounded-xl border px-4 py-2.5 text-sm font-medium ${
            statusMsg.type === "success"
              ? "border-emerald-200 bg-emerald-50 text-emerald-800"
              : "border-red-200 bg-red-50 text-red-800"
          }`}
        >
          {statusMsg.text}
        </div>
      )}

      {/* FEED CONTENT */}
      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[0, 1, 2].map((skeleton) => (
            <div
              key={skeleton}
              className="h-64 rounded-2xl border border-slate-200 bg-slate-100 animate-pulse p-5"
            />
          ))}
        </div>
      ) : news.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-slate-50 p-10 text-center text-sm text-slate-500">
          No live disaster feed articles returned right now.
        </div>
      ) : (
        <div className="flex gap-5 overflow-x-auto pb-2 yl-scroll">
          {news.slice(0, 6).map((item, i) => (
            <article
              key={i}
              className="min-w-[290px] max-w-[310px] flex flex-col rounded-2xl border border-slate-200 bg-slate-50/60 p-5 hover:border-sky-300 hover:bg-white hover:shadow-md transition"
            >
              <div className="flex items-center justify-between gap-2 mb-3">
                <span className="inline-flex items-center gap-1.5 rounded-md bg-amber-100 px-2.5 py-0.5 text-[11px] font-semibold text-amber-800 truncate">
                  <i className="bi bi-exclamation-circle-fill text-[10px]" />
                  {item.source?.name || "News Alert"}
                </span>
                <span className="font-mono-code text-[11px] text-slate-400 shrink-0">
                  {new Date(item.publishedAt).toLocaleTimeString([], {
                    hour: "2-digit",
                    minute: "2-digit",
                  })}
                </span>
              </div>

              <h4 className="font-display font-bold text-slate-900 text-base leading-snug mb-2 line-clamp-3">
                {item.title}
              </h4>

              <p className="text-slate-600 text-xs leading-relaxed mb-4 line-clamp-3">
                {item.description || "No description available."}
              </p>

              <div className="mt-auto flex items-center justify-between gap-2 pt-3 border-t border-slate-200">
                {item.url ? (
                  <a
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-semibold text-sky-600 hover:text-sky-700 hover:underline"
                  >
                    More info →
                  </a>
                ) : (
                  <span />
                )}

                <button
                  onClick={() => {
                    if (onActivate) {
                      onActivate(item);
                    } else {
                      setSelectedIncident(item);
                      setShowModal(true);
                    }
                  }}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-sky-600 to-blue-700 px-4 py-2 text-xs font-semibold text-white shadow-sm hover:brightness-110 transition"
                >
                  <i className="bi bi-lightning-charge-fill" />
                  <span>Activate</span>
                </button>
              </div>
            </article>
          ))}
        </div>
      )}

      {/* FALLBACK MODAL IF ONACTIVATE NOT PROVIDED */}
      {showModal && selectedIncident && (
        <DetailsModal
          title="Activate Incident"
          onClose={() => {
            setShowModal(false);
            setCity("");
          }}
        >
          <div className="space-y-4 text-sm">
            <div>
              <span className="font-semibold">Title:</span>
              <p>{selectedIncident.title}</p>
            </div>
            <div>
              <span className="font-semibold">Description:</span>
              <p>{selectedIncident.description || "N/A"}</p>
            </div>
            <div>
              <label className="block font-semibold mb-1">Enter City</label>
              <input
                type="text"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                placeholder="e.g. Guwahati"
                className="w-full rounded-xl border border-slate-300 px-3 py-2"
              />
            </div>
            <div className="flex justify-end pt-2">
              <button
                onClick={() => handleActivate(selectedIncident)}
                className="rounded-xl bg-gradient-to-r from-sky-600 to-emerald-600 px-6 py-2 text-white font-semibold"
              >
                Activate Incident
              </button>
            </div>
          </div>
        </DetailsModal>
      )}
    </div>
  );
}
