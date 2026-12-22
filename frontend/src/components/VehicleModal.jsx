import { useEffect, useState } from "react";

const STATUS_OPTIONS = ["Available", "Assigned", "In Maintenance", "Retired"];

const EMPTY_FORM = {
  vin: "",
  registrationNumber: "",
  make: "",
  model: "",
  year: new Date().getFullYear(),
  status: "Available",
};

export default function VehicleModal({ isOpen, vehicle, onClose, onSave }) {
  const [form, setForm] = useState(EMPTY_FORM);
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const isEditing = Boolean(vehicle);

  useEffect(() => {
    if (vehicle) {
      setForm({
        vin: vehicle.vin,
        registrationNumber: vehicle.registrationNumber,
        make: vehicle.make,
        model: vehicle.model,
        year: vehicle.year,
        status: vehicle.status,
      });
    } else {
      setForm(EMPTY_FORM);
    }
    setError("");
  }, [vehicle, isOpen]);

  if (!isOpen) return null;

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");

    const yearNum = Number(form.year);
    const maxYear = new Date().getFullYear() + 1;
    if (
      !form.vin.trim() ||
      !form.registrationNumber.trim() ||
      !form.make.trim() ||
      !form.model.trim()
    ) {
      setError("All fields are required.");
      return;
    }
    if (!Number.isInteger(yearNum) || yearNum < 1900 || yearNum > maxYear) {
      setError(`Year must be between 1900 and ${maxYear}.`);
      return;
    }

    setSubmitting(true);
    try {
      await onSave({
        ...form,
        vin: form.vin.trim().toUpperCase(),
        registrationNumber: form.registrationNumber.trim().toUpperCase(),
        make: form.make.trim(),
        model: form.model.trim(),
        year: yearNum,
      });
      onClose();
    } catch (err) {
      setError(err.response?.data?.error || "Failed to save vehicle.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-cyan-950/50 backdrop-blur-sm sm:items-center sm:p-4">
      <div className="max-h-[92dvh] w-full overflow-y-auto rounded-t-2xl border border-teal-100 bg-white p-5 pb-7 shadow-modal sm:max-w-lg sm:rounded-2xl sm:p-6">
        <div className="mx-auto mb-3 h-1 w-10 rounded-full bg-slate-300 sm:hidden" />
        <div className="mb-5 flex items-center justify-between border-b border-teal-100/80 pb-3.5">
          <div>
            <h2 className="font-display text-lg font-semibold text-slate-900">
              {isEditing ? "Edit Vehicle" : "Add New Vehicle"}
            </h2>
            <p className="text-xs text-slate-500">
              {isEditing
                ? "Update fleet details or current operational status."
                : "Register a new vehicle into the Zigma Environ fleet."}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1.5 text-slate-400 transition hover:bg-teal-50 hover:text-teal-700"
            aria-label="Close modal"
          >
            ✕
          </button>
        </div>

        {error && (
          <div
            role="alert"
            className="mb-4 rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-sm text-red-700"
          >
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-600">
                VIN
              </label>
              <input
                type="text"
                name="vin"
                value={form.vin}
                onChange={handleChange}
                placeholder="1HGCM82633A004352"
                required
                className="min-h-[44px] w-full rounded-xl border border-slate-300 bg-slate-50/40 px-3.5 py-2.5 font-mono text-base uppercase transition focus:border-teal-600 focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal-500/20 sm:text-sm"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-600">
                Registration Number
              </label>
              <input
                type="text"
                name="registrationNumber"
                value={form.registrationNumber}
                onChange={handleChange}
                placeholder="TN-33-AB-4521"
                required
                className="min-h-[44px] w-full rounded-xl border border-slate-300 bg-slate-50/40 px-3.5 py-2.5 text-base uppercase transition focus:border-teal-600 focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal-500/20 sm:text-sm"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-600">
                Make
              </label>
              <input
                type="text"
                name="make"
                value={form.make}
                onChange={handleChange}
                placeholder="Tata"
                required
                className="min-h-[44px] w-full rounded-xl border border-slate-300 bg-slate-50/40 px-3.5 py-2.5 text-base transition focus:border-teal-600 focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal-500/20 sm:text-sm"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-600">
                Model
              </label>
              <input
                type="text"
                name="model"
                value={form.model}
                onChange={handleChange}
                placeholder="Ace EV"
                required
                className="min-h-[44px] w-full rounded-xl border border-slate-300 bg-slate-50/40 px-3.5 py-2.5 text-base transition focus:border-teal-600 focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal-500/20 sm:text-sm"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-600">
                Year
              </label>
              <input
                type="number"
                name="year"
                value={form.year}
                onChange={handleChange}
                min={1900}
                max={new Date().getFullYear() + 1}
                required
                className="min-h-[44px] w-full rounded-xl border border-slate-300 bg-slate-50/40 px-3.5 py-2.5 text-base transition focus:border-teal-600 focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal-500/20 sm:text-sm"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-600">
                Status
              </label>
              <select
                name="status"
                value={form.status}
                onChange={handleChange}
                className="min-h-[44px] w-full rounded-xl border border-slate-300 bg-slate-50/40 px-3.5 py-2.5 text-base transition focus:border-teal-600 focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal-500/20 sm:text-sm"
              >
                {STATUS_OPTIONS.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="flex flex-col-reverse gap-2.5 pt-3 sm:flex-row sm:justify-end sm:gap-3">
            <button
              type="button"
              onClick={onClose}
              className="min-h-[44px] w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm font-medium text-slate-700 transition hover:bg-slate-50 sm:min-h-0 sm:w-auto sm:py-2"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={submitting}
              className="min-h-[44px] w-full rounded-xl bg-gradient-to-r from-cyan-700 via-teal-600 to-emerald-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm shadow-teal-700/20 transition hover:from-cyan-800 hover:via-teal-700 hover:to-emerald-700 disabled:cursor-not-allowed disabled:opacity-60 sm:min-h-0 sm:w-auto sm:py-2"
            >
              {submitting ? "Saving..." : isEditing ? "Save Changes" : "Add Vehicle"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
