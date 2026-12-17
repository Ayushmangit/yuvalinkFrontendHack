import { useNavigate } from "react-router-dom";

export default function VerificationPending() {
  const navigate = useNavigate();

  return (
    <div className="py-8 flex items-center justify-center">
      <div className="max-w-md text-center space-y-5">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-amber-100 text-amber-600">
          <i className="bi bi-hourglass-split text-3xl" />
        </div>

        <div>
          <h2 className="font-display text-2xl font-extrabold text-slate-900">
            Verification in Progress
          </h2>
          <p className="mt-2 text-sm text-slate-600 leading-relaxed">
            Thank you for registering with <strong>YuvaLink</strong>. Your
            responder profile is currently under review by our verification team.
          </p>
        </div>

        <div className="rounded-2xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm font-semibold text-amber-800">
          Current Status: Pending Approval
        </div>

        <p className="text-xs text-slate-500">
          You’ll be notified once your profile is approved. Please do not create duplicate accounts.
        </p>

        <button
          onClick={() => navigate("/")}
          className="inline-flex items-center gap-2 rounded-xl bg-[#0F1C2E] px-6 py-2.5 text-sm font-semibold text-white hover:bg-slate-800 transition"
        >
          <i className="bi bi-house" />
          <span>Return to Home</span>
        </button>
      </div>
    </div>
  );
}
