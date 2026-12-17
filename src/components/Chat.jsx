import { useCallback, useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";

export default function Chat({
  expanded,
  onExpand,
  onClose,
  incidents = [],
  title = "Incident Command Chat",
}) {
  const { token, user } = useAuth();
  const [selectedIncidentId, setSelectedIncidentId] = useState("");
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [isUrgent, setIsUrgent] = useState(false);
  const [sending, setSending] = useState(false);

  const activeIncidentId =
    selectedIncidentId || (incidents.length > 0 ? String(incidents[0].id) : "");

  const fetchMessages = useCallback(async () => {
    if (!token || !activeIncidentId) {
      setMessages([]);
      return;
    }

    try {
      const res = await fetch(
        `http://localhost:3333/incidents/${activeIncidentId}/messages`,
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      if (res.ok) {
        const data = await res.json();
        setMessages(Array.isArray(data) ? data : []);
      }
    } catch (err) {
      console.error("Failed to load messages", err);
    }
  }, [token, activeIncidentId]);

  useEffect(() => {
    fetchMessages();
    if (!activeIncidentId) return;
    const interval = setInterval(fetchMessages, 5000);
    return () => clearInterval(interval);
  }, [fetchMessages, activeIncidentId]);

  const handleSend = async (e) => {
    if (e) e.preventDefault();
    if (!input.trim() || !activeIncidentId || !token) return;

    try {
      setSending(true);
      const res = await fetch(
        `http://localhost:3333/incidents/${activeIncidentId}/messages`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({ body: input.trim(), isUrgent }),
        }
      );

      if (res.ok) {
        const created = await res.json();
        setMessages((prev) => [...prev, created]);
        setInput("");
        setIsUrgent(false);
      }
    } catch (err) {
      console.error("Failed to send message", err);
    } finally {
      setSending(false);
    }
  };

  const MessageBubble = ({ msg }) => {
    const isOwn = user?.id === msg.userId || msg.role === user?.role;

    return (
      <div className={`flex flex-col ${isOwn ? "items-end" : "items-start"}`}>
        <div className="flex items-center gap-1.5 text-[11px] font-medium text-slate-400 mb-1 px-1">
          <span>{msg.sender}</span>
          <span className="rounded bg-slate-100 px-1.5 py-0.5 text-[10px] capitalize text-slate-600">
            {msg.role}
          </span>
          {msg.isUrgent && (
            <span className="rounded bg-red-100 px-1.5 py-0.5 text-[10px] font-bold text-red-700">
              URGENT
            </span>
          )}
        </div>
        <div
          className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed ${
            msg.isUrgent
              ? "bg-red-600 text-white rounded-br-sm shadow-sm"
              : isOwn
              ? "bg-sky-600 text-white rounded-br-sm shadow-sm"
              : "bg-slate-100 text-slate-800 rounded-bl-sm border border-slate-200"
          }`}
        >
          {msg.text}
        </div>
      </div>
    );
  };

  const channelSelector = (
    <select
      value={activeIncidentId}
      onChange={(e) => setSelectedIncidentId(e.target.value)}
      className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-medium text-slate-700 focus:border-sky-500 focus:bg-white focus:outline-none"
    >
      {incidents.length === 0 ? (
        <option value="">No active incident channels</option>
      ) : (
        incidents.map((inc) => (
          <option key={inc.id} value={inc.id}>
            #{inc.id} • {inc.city} — {inc.name}
          </option>
        ))
      )}
    </select>
  );

  return (
    <>
      <div className="h-full min-h-[380px] rounded-3xl border border-slate-200 bg-white p-5 sm:p-6 shadow-sm flex flex-col">
        <div className="flex items-center justify-between pb-3 border-b border-slate-100">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-sky-50 text-sky-600 border border-sky-200">
              <i className="bi bi-chat-dots-fill" />
            </div>
            <div>
              <h3 className="font-display text-base font-bold text-slate-900">
                {title}
              </h3>
              <p className="text-[11px] text-emerald-600 font-medium flex items-center gap-1">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                Live Room • Synced to PostgreSQL
              </p>
            </div>
          </div>

          {onExpand && (
            <button
              onClick={onExpand}
              title="Expand chat"
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 text-slate-500 hover:bg-slate-100 hover:text-slate-900 transition"
            >
              <i className="bi bi-arrows-angle-expand text-xs" />
            </button>
          )}
        </div>

        <div className="pt-3">{channelSelector}</div>

        <div className="flex-1 overflow-y-auto space-y-3 py-4 max-h-[230px] yl-scroll">
          {!activeIncidentId ? (
            <p className="text-center text-xs text-slate-400 py-8">
              Activate an incident to open its live command chat room.
            </p>
          ) : messages.length === 0 ? (
            <p className="text-center text-xs text-slate-400 py-8">
              No messages in this incident room yet. Start coordination below.
            </p>
          ) : (
            messages.map((msg) => <MessageBubble key={msg.id} msg={msg} />)
          )}
        </div>

        <form onSubmit={handleSend} className="space-y-2 pt-3 border-t border-slate-100">
          <div className="flex items-center justify-between">
            <label className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 cursor-pointer">
              <input
                type="checkbox"
                checked={isUrgent}
                onChange={(e) => setIsUrgent(e.target.checked)}
                className="accent-red-600"
              />
              <span className={isUrgent ? "text-red-600 font-semibold" : ""}>
                Urgent Broadcast
              </span>
            </label>
          </div>

          <div className="flex gap-2">
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              disabled={!activeIncidentId || sending}
              className="flex-1 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 placeholder-slate-400 focus:border-sky-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-sky-500/20 disabled:opacity-60"
              placeholder={
                activeIncidentId ? "Dispatch message..." : "Select an incident first"
              }
            />
            <button
              type="submit"
              disabled={!activeIncidentId || sending}
              className="inline-flex items-center justify-center rounded-xl bg-[#0F1C2E] px-4 text-white hover:bg-slate-800 disabled:opacity-50 transition"
              aria-label="Send message"
            >
              <i className="bi bi-send-fill text-sm" />
            </button>
          </div>
        </form>
      </div>

      {expanded && (
        <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-slate-950/60 backdrop-blur-sm p-4">
          <div className="flex h-[84vh] w-full max-w-3xl flex-col rounded-3xl border border-slate-200 bg-white p-6 shadow-2xl">
            <div className="flex items-center justify-between pb-4 border-b border-slate-200 gap-4">
              <div className="flex-1">
                <h3 className="font-display text-lg font-bold text-slate-900">
                  {title}
                </h3>
                <div className="mt-2">{channelSelector}</div>
              </div>
              <button
                onClick={onClose}
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-slate-200 text-slate-500 hover:bg-slate-100 hover:text-slate-900 transition"
              >
                <i className="bi bi-x-lg" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto space-y-3 py-4 yl-scroll">
              {messages.length === 0 ? (
                <p className="text-center text-sm text-slate-400 py-12">
                  No messages in this incident room yet.
                </p>
              ) : (
                messages.map((msg) => <MessageBubble key={msg.id} msg={msg} />)
              )}
            </div>

            <form onSubmit={handleSend} className="space-y-2.5 pt-4 border-t border-slate-200">
              <label className="inline-flex items-center gap-2 text-xs font-medium text-slate-600 cursor-pointer">
                <input
                  type="checkbox"
                  checked={isUrgent}
                  onChange={(e) => setIsUrgent(e.target.checked)}
                  className="accent-red-600"
                />
                <span className={isUrgent ? "text-red-600 font-semibold" : ""}>
                  Mark as Urgent Broadcast
                </span>
              </label>
              <div className="flex gap-2.5">
                <input
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  disabled={!activeIncidentId || sending}
                  className="flex-1 rounded-xl border border-slate-300 bg-slate-50 px-4 py-3 text-sm text-slate-900 focus:border-sky-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-sky-500/20"
                  placeholder="Type an instruction or field update..."
                />
                <button
                  type="submit"
                  disabled={!activeIncidentId || sending}
                  className="inline-flex items-center gap-2 rounded-xl bg-sky-600 px-5 py-3 text-sm font-semibold text-white hover:bg-sky-700 disabled:opacity-50 transition"
                >
                  <span>Send</span>
                  <i className="bi bi-send-fill" />
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
