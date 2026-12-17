import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function StepBasicInfo() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    fullName: "",
    email: "",
    dob: "",
    gender: "",
    phone: "",
    occupation: "",
    currentAddress: "",
    permanentAddress: "",
    liveLocation: null,
    liveLocationText: "",
  });

  const [locationError, setLocationError] = useState("");
  const [loadingLocation, setLoadingLocation] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const fetchLiveLocation = () => {
    if (!navigator.geolocation) {
      setLocationError("Geolocation is not supported by this browser.");
      return;
    }

    setLoadingLocation(true);

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const latitude = position.coords.latitude;
        const longitude = position.coords.longitude;

        try {
          const res = await fetch(
            `https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}`
          );
          const data = await res.json();

          setForm((prev) => ({
            ...prev,
            liveLocation: { latitude, longitude },
            liveLocationText: data.display_name || `${latitude}, ${longitude}`,
          }));
          setLocationError("");
        } catch {
          setForm((prev) => ({
            ...prev,
            liveLocation: { latitude, longitude },
            liveLocationText: `${latitude}, ${longitude}`,
          }));
        }

        setLoadingLocation(false);
      },
      () => {
        setLocationError("Location permission denied. Please enable location access.");
        setLoadingLocation(false);
      }
    );
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.liveLocation) {
      setLocationError("Please capture your live location to continue.");
      return;
    }

    const token = localStorage.getItem("token");
    if (token) {
      try {
        await fetch("http://localhost:3333/auth/onboarding", {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            fullName: form.fullName,
            latitude: form.liveLocation.latitude,
            longitude: form.liveLocation.longitude,
          }),
        });
      } catch (err) {
        console.error("Onboarding location sync failed:", err);
      }
    }

    navigate("/onboarding/experience");
  };

  const inputClass =
    "w-full rounded-xl border border-slate-300 bg-slate-50 px-4 py-2.5 text-sm text-slate-900 placeholder-slate-400 focus:border-sky-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-sky-500/20 transition";

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
            Full Name
          </label>
          <input
            type="text"
            name="fullName"
            value={form.fullName}
            onChange={handleChange}
            required
            className={inputClass}
            placeholder="Enter your full name"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
            Email Address
          </label>
          <input
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            required
            className={inputClass}
            placeholder="example@gmail.com"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
            Date of Birth
          </label>
          <input
            type="date"
            name="dob"
            value={form.dob}
            onChange={handleChange}
            required
            className={inputClass}
          />
          <p className="text-[11px] text-slate-400 mt-1">
            Age must be 20 years or above
          </p>
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
            Gender
          </label>
          <select
            name="gender"
            value={form.gender}
            onChange={handleChange}
            required
            className={inputClass}
          >
            <option value="">Select gender</option>
            <option value="male">Male</option>
            <option value="female">Female</option>
            <option value="other">Other</option>
          </select>
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
            Phone Number
          </label>
          <input
            type="tel"
            name="phone"
            value={form.phone}
            onChange={handleChange}
            required
            maxLength={10}
            className={inputClass}
            placeholder="10 digit mobile number"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
            Occupation
          </label>
          <input
            type="text"
            name="occupation"
            value={form.occupation}
            onChange={handleChange}
            required
            className={inputClass}
            placeholder="Student / Professional / Other"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
            Current Address
          </label>
          <textarea
            name="currentAddress"
            value={form.currentAddress}
            onChange={handleChange}
            rows={3}
            required
            className={inputClass}
          />
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
            Permanent Address
          </label>
          <textarea
            name="permanentAddress"
            value={form.permanentAddress}
            onChange={handleChange}
            rows={3}
            required
            className={inputClass}
          />
        </div>
      </div>

      {/* LIVE LOCATION */}
      <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <p className="text-sm font-semibold text-slate-800">
              Live Location Verification
            </p>
            <p className="text-xs text-slate-500">
              Required for city-level disaster alert matching
            </p>
          </div>
          <button
            type="button"
            onClick={fetchLiveLocation}
            disabled={loadingLocation}
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-sky-600 bg-white px-4 py-2 text-xs font-semibold text-sky-700 hover:bg-sky-50 transition"
          >
            <i className="bi bi-geo-alt-fill" />
            <span>{loadingLocation ? "Fetching Location..." : "Capture Live Location"}</span>
          </button>
        </div>

        {form.liveLocation && (
          <div className="mt-3 rounded-xl border border-emerald-200 bg-emerald-50 p-3 text-xs text-emerald-800">
            <p className="font-semibold flex items-center gap-1.5">
              <i className="bi bi-check-circle-fill text-emerald-600" />
              Live location captured
            </p>
            <p className="mt-1 text-emerald-700">{form.liveLocationText}</p>
          </div>
        )}

        {locationError && (
          <p className="mt-2 text-xs font-medium text-red-600">{locationError}</p>
        )}
      </div>

      <button
        type="submit"
        className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-sky-600 to-blue-700 py-3 text-sm font-semibold text-white shadow-md hover:brightness-110 transition"
      >
        <span>Continue to Experience & Skills</span>
        <i className="bi bi-arrow-right" />
      </button>
    </form>
  );
}
