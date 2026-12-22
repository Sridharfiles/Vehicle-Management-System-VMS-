import { useState } from "react";

export default function DeleteConfirmModal({ vehicle, onCancel, onConfirm }) {
  const [deleting, setDeleting] = useState(false);

  if (!vehicle) return null;

  async function handleConfirm() {
    setDeleting(true);
    try {
      await onConfirm(vehicle.id);
    } finally {
      setDeleting(false);
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-cyan-950/50 backdrop-blur-sm sm:items-center sm:p-4">
      <div className="w-full rounded-t-2xl border border-teal-100 bg-white p-5 pb-7 shadow-modal sm:max-w-md sm:rounded-2xl sm:p-6">
        <div className="mx-auto mb-3 h-1 w-10 rounded-full bg-slate-300 sm:hidden" />
        <div className="flex items-start gap-3.5">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-red-50 font-bold text-red-600 ring-1 ring-red-200">
            !
          </div>
          <div>
            <h2 className="font-display text-lg font-semibold text-slate-900">Remove Vehicle?</h2>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
              Are you sure you want to remove{" "}
              <span className="font-semibold text-slate-900">
                {vehicle.year} {vehicle.make} {vehicle.model}
              </span>{" "}
              ({vehicle.registrationNumber}) from the active fleet? The record will be archived in
              the database.
            </p>
          </div>
        </div>

        <div className="mt-6 flex flex-col-reverse gap-2.5 sm:flex-row sm:justify-end sm:gap-3">
          <button
            type="button"
            onClick={onCancel}
            disabled={deleting}
            className="min-h-[44px] w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm font-medium text-slate-700 transition hover:bg-slate-50 sm:min-h-0 sm:w-auto sm:py-2"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={handleConfirm}
            disabled={deleting}
            className="min-h-[44px] w-full rounded-xl bg-red-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-60 sm:min-h-0 sm:w-auto sm:py-2"
          >
            {deleting ? "Removing..." : "Confirm Delete"}
          </button>
        </div>
      </div>
    </div>
  );
}
