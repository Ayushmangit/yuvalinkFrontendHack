export default function DetailsModal({ title, children, onClose }) {
  return (
    <div
      className="fixed inset-0 z-[999] flex items-center justify-center bg-slate-950/60 backdrop-blur-sm p-4"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative flex max-h-[88vh] w-full max-w-5xl flex-col rounded-3xl border border-slate-200 bg-white shadow-2xl overflow-hidden"
      >
        <div className="flex items-center justify-between border-b border-slate-200 px-6 py-4 bg-slate-50/70">
          <h2 className="font-display text-lg sm:text-xl font-bold text-slate-900">
            {title || "Details"}
          </h2>
          <button
            onClick={onClose}
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-500 hover:bg-slate-100 hover:text-slate-900 transition"
            aria-label="Close modal"
          >
            <i className="bi bi-x-lg text-sm" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 yl-scroll">
          {children}
        </div>
      </div>
    </div>
  );
}
