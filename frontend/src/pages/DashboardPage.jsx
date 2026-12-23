import { useCallback, useEffect, useState } from "react";
import api from "../api/axios";
import Navbar from "../components/Navbar";
import VehicleModal from "../components/VehicleModal";
import DeleteConfirmModal from "../components/DeleteConfirmModal";

const STATUS_FILTERS = ["All", "Available", "Assigned", "In Maintenance", "Retired"];

const STATUS_STYLES = {
  Available: {
    badge: "bg-emerald-50 text-emerald-700 ring-emerald-600/20",
    dot: "bg-emerald-500",
  },
  Assigned: {
    badge: "bg-cyan-50 text-cyan-700 ring-cyan-600/20",
    dot: "bg-cyan-500",
  },
  "In Maintenance": {
    badge: "bg-amber-50 text-amber-700 ring-amber-600/20",
    dot: "bg-amber-500",
  },
  Retired: {
    badge: "bg-slate-100 text-slate-600 ring-slate-500/20",
    dot: "bg-slate-400",
  },
};

function StatusBadge({ status }) {
  const style = STATUS_STYLES[status] || STATUS_STYLES.Retired;
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium ring-1 ring-inset ${style.badge}`}
    >
      <span className={`h-1.5 w-1.5 rounded-full ${style.dot}`} />
      {status}
    </span>
  );
}

export default function DashboardPage() {
  const storedUser = localStorage.getItem("user");
  const user = storedUser ? JSON.parse(storedUser) : null;

  const [vehicles, setVehicles] = useState([]);
  const [summary, setSummary] = useState({
    total: 0,
    available: 0,
    assigned: 0,
    maintenance: 0,
  });
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [modalOpen, setModalOpen] = useState(false);
  const [editingVehicle, setEditingVehicle] = useState(null);
  const [deletingVehicle, setDeletingVehicle] = useState(null);

  const computeSummary = useCallback((list) => {
    setSummary({
      total: list.length,
      available: list.filter((v) => v.status === "Available").length,
      assigned: list.filter((v) => v.status === "Assigned").length,
      maintenance: list.filter((v) => v.status === "In Maintenance").length,
    });
  }, []);

  const fetchSummary = useCallback(async () => {
    try {
      const { data } = await api.get("/vehicles");
      computeSummary(data);
    } catch {
      // Errors handled in main fetch
    }
  }, [computeSummary]);

  const fetchVehicles = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const params = {};
      if (search.trim()) params.search = search.trim();
      if (statusFilter !== "All") params.status = statusFilter;

      const { data } = await api.get("/vehicles", { params });
      setVehicles(data);
      if (!search.trim() && statusFilter === "All") {
        computeSummary(data);
      }
    } catch (err) {
      setError(err.response?.data?.error || "Failed to load vehicles.");
    } finally {
      setLoading(false);
    }
  }, [search, statusFilter, computeSummary]);

  useEffect(() => {
    const timer = setTimeout(() => {
      fetchVehicles();
    }, 200);
    return () => clearTimeout(timer);
  }, [fetchVehicles]);

  function openAddModal() {
    setEditingVehicle(null);
    setModalOpen(true);
  }

  function openEditModal(vehicle) {
    setEditingVehicle(vehicle);
    setModalOpen(true);
  }

  async function handleSaveVehicle(payload) {
    if (editingVehicle) {
      await api.put(`/vehicles/${editingVehicle.id}`, payload);
    } else {
      await api.post("/vehicles", payload);
    }
    await Promise.all([fetchVehicles(), fetchSummary()]);
  }

  async function handleSoftDelete(vehicleId) {
    try {
      await api.patch(`/vehicles/${vehicleId}/soft-delete`);
      setVehicles((prev) => prev.filter((v) => v.id !== vehicleId));
      setDeletingVehicle(null);
      await fetchSummary();
    } catch (err) {
      setError(err.response?.data?.error || "Failed to remove vehicle.");
      setDeletingVehicle(null);
    }
  }

  const summaryCards = [
    {
      label: "Total Active",
      value: summary.total,
      accent: "border-l-cyan-700",
      pill: "bg-cyan-50 text-cyan-800 ring-1 ring-cyan-200/70",
    },
    {
      label: "Available",
      value: summary.available,
      accent: "border-l-emerald-500",
      pill: "bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200/70",
    },
    {
      label: "Assigned",
      value: summary.assigned,
      accent: "border-l-teal-500",
      pill: "bg-teal-50 text-teal-700 ring-1 ring-teal-200/70",
    },
    {
      label: "In Maintenance",
      value: summary.maintenance,
      accent: "border-l-amber-500",
      pill: "bg-amber-50 text-amber-700 ring-1 ring-amber-200/70",
    },
  ];

  return (
    <div className="flex min-h-[100dvh] flex-col">
      <Navbar user={user} />

      <main className="mx-auto w-full max-w-7xl flex-1 px-3.5 py-5 sm:px-6 sm:py-8 lg:px-8">
        {/* Page Header Banner */}
        <section className="relative mb-6 overflow-hidden rounded-2xl bg-gradient-to-r from-cyan-950 via-teal-900 to-emerald-900 p-5 text-white shadow-card sm:p-6">
          <div className="pointer-events-none absolute -right-12 -top-12 h-48 w-48 rounded-full bg-emerald-400/20 blur-2xl" />
          <div className="pointer-events-none absolute -bottom-12 left-1/3 h-40 w-40 rounded-full bg-cyan-400/15 blur-2xl" />

          <div className="relative z-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-2.5 py-0.5 text-[11px] font-medium text-emerald-200 backdrop-blur-sm">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                Zigma Environ &bull; Erode Operations
              </span>
              <h2 className="mt-2 font-display text-xl font-bold tracking-tight text-white sm:text-2xl">
                Fleet Overview
              </h2>
              <p className="mt-1 text-sm text-cyan-100/80">
                Monitor active vehicles, update assignments, and manage maintenance status.
              </p>
            </div>

            <button
              type="button"
              onClick={openAddModal}
              className="inline-flex min-h-[44px] w-full shrink-0 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 px-4 py-2.5 text-sm font-semibold text-white shadow-md shadow-emerald-950/30 transition hover:from-emerald-400 hover:to-teal-400 active:scale-[0.99] sm:w-auto"
            >
              <span className="text-base leading-none">+</span>
              <span>Add Vehicle</span>
            </button>
          </div>
        </section>

        {/* Summary KPI Cards */}
        <section className="grid grid-cols-2 gap-2.5 sm:gap-4 lg:grid-cols-4">
          {summaryCards.map((card) => (
            <div
              key={card.label}
              className={`rounded-2xl border border-teal-100/90 border-l-4 ${card.accent} bg-white/95 p-3.5 shadow-card transition hover:-translate-y-0.5 hover:shadow-md sm:p-5`}
            >
              <div className="flex items-start justify-between gap-1.5 sm:items-center sm:gap-2">
                <p className="text-[11px] font-semibold uppercase leading-tight tracking-wider text-slate-500 sm:text-xs">
                  {card.label}
                </p>
                <span className={`shrink-0 rounded-full px-2 py-0.5 text-[10px] font-medium sm:text-[11px] ${card.pill}`}>
                  Live
                </span>
              </div>
              <p className="mt-2 font-display text-2xl font-bold tracking-tight text-slate-900 sm:mt-2.5 sm:text-3xl">
                {card.value}
              </p>
            </div>
          ))}
        </section>

        {/* Search & Filter Toolbar */}
        <section className="mt-5 flex flex-col gap-3 rounded-2xl border border-teal-100/90 bg-white/95 p-3.5 shadow-card sm:mt-6 lg:flex-row lg:items-center lg:justify-between lg:p-4">
          <div className="relative flex-1">
            <svg
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-teal-600/70"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <circle cx="11" cy="11" r="8" />
              <path d="m21 21-4.3-4.3" />
            </svg>
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by VIN, registration, make, or model..."
              className="min-h-[44px] w-full rounded-xl border border-slate-200 bg-teal-50/30 py-2.5 pl-10 pr-10 text-base transition focus:border-teal-600 focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal-500/20 sm:text-sm"
            />
            {search && (
              <button
                type="button"
                onClick={() => setSearch("")}
                className="absolute right-2 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-lg text-xs text-slate-400 hover:bg-slate-100 hover:text-slate-600"
                aria-label="Clear search"
              >
                ✕
              </button>
            )}
          </div>

          {/* Horizontally scrollable 1-tap filter pills on mobile, wrapping on larger screens */}
          <div className="no-scrollbar flex items-center gap-1.5 overflow-x-auto pb-0.5 sm:flex-wrap sm:overflow-visible sm:pb-0">
            {STATUS_FILTERS.map((status) => {
              const active = statusFilter === status;
              return (
                <button
                  key={status}
                  type="button"
                  onClick={() => setStatusFilter(status)}
                  className={`min-h-[38px] shrink-0 rounded-xl px-3.5 py-1.5 text-xs font-semibold transition ${
                    active
                      ? "bg-gradient-to-r from-cyan-700 to-emerald-600 text-white shadow-sm"
                      : "bg-slate-100/80 text-slate-600 hover:bg-teal-50 hover:text-teal-800"
                  }`}
                >
                  {status}
                </button>
              );
            })}
          </div>
        </section>

        {error && (
          <div
            role="alert"
            className="mt-4 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
          >
            {error}
          </div>
        )}

        {/* Vehicle List */}
        <section className="mt-5">
          {loading ? (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {[1, 2, 3, 4, 5, 6].map((item) => (
                <div
                  key={item}
                  className="overflow-hidden rounded-2xl border border-teal-100/80 bg-white shadow-card"
                >
                  <div className="h-44 animate-pulse bg-slate-100" />
                  <div className="space-y-3 p-4">
                    <div className="h-5 w-2/3 animate-pulse rounded bg-slate-100" />
                    <div className="h-4 w-1/3 animate-pulse rounded bg-slate-100" />
                    <div className="h-12 animate-pulse rounded-xl bg-slate-50" />
                  </div>
                </div>
              ))}
            </div>
          ) : vehicles.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-teal-300/80 bg-white/90 px-6 py-12 text-center shadow-card">
              <p className="font-display text-base font-semibold text-slate-800">
                No vehicles found
              </p>
              <p className="mt-1 text-sm text-slate-500">
                {search || statusFilter !== "All"
                  ? "Try adjusting your search or status filter."
                  : "Get started by adding your first vehicle to the Zigma Environ fleet."}
              </p>
              {!search && statusFilter === "All" && (
                <button
                  type="button"
                  onClick={openAddModal}
                  className="mt-4 inline-flex items-center rounded-xl bg-gradient-to-r from-cyan-700 to-emerald-600 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:from-cyan-800 hover:to-emerald-700"
                >
                  + Add First Vehicle
                </button>
              )}
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {vehicles.map((vehicle) => (
                <article
                  key={vehicle.id}
                  className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-teal-100/90 bg-white/95 shadow-card transition hover:-translate-y-0.5 hover:shadow-md"
                >
                  <div>
                    {/* Vehicle Image Header */}
                    <div className="relative h-44 w-full overflow-hidden bg-gradient-to-br from-cyan-50 via-teal-50 to-emerald-50">
                      {vehicle.imageUrl ? (
                        <img
                          src={vehicle.imageUrl}
                          alt={`${vehicle.year} ${vehicle.make} ${vehicle.model}`}
                          className="h-full w-full object-cover transition duration-300 group-hover:scale-[1.03]"
                        />
                      ) : (
                        <div className="flex h-full w-full flex-col items-center justify-center gap-1.5 text-teal-700/45">
                          <svg
                            className="h-11 w-11"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            aria-hidden="true"
                          >
                            <path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2" />
                            <circle cx="7" cy="17" r="2" />
                            <path d="M9 17h6" />
                            <circle cx="17" cy="17" r="2" />
                          </svg>
                          <span className="text-xs font-medium">No Vehicle Photo</span>
                        </div>
                      )}

                      <div className="absolute right-3 top-3">
                        <StatusBadge status={vehicle.status} />
                      </div>
                      <span className="absolute bottom-3 left-3 rounded-lg bg-slate-900/75 px-2.5 py-1 text-xs font-semibold text-white backdrop-blur-sm">
                        {vehicle.year}
                      </span>
                    </div>

                    {/* Vehicle Details */}
                    <div className="p-4">
                      <h3 className="break-words font-display text-lg font-semibold leading-snug text-slate-900">
                        {vehicle.make} {vehicle.model}
                      </h3>
                      <p className="mt-1 inline-flex items-center rounded-lg bg-teal-50 px-2.5 py-1 text-xs font-semibold text-teal-800 ring-1 ring-teal-200/70">
                        {vehicle.registrationNumber}
                      </p>

                      <div className="mt-3 rounded-xl border border-teal-100/80 bg-teal-50/40 px-3 py-2">
                        <p className="text-[11px] font-medium uppercase tracking-wider text-teal-700/70">
                          VIN
                        </p>
                        <p className="mt-0.5 break-all font-mono text-xs text-slate-800">
                          {vehicle.vin}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Card Actions */}
                  <div className="grid grid-cols-2 gap-2.5 border-t border-slate-100 px-4 py-3">
                    <button
                      type="button"
                      onClick={() => openEditModal(vehicle)}
                      className="min-h-[42px] rounded-xl border border-teal-200 bg-teal-50/50 px-3 py-2 text-xs font-semibold text-teal-800 transition hover:bg-teal-100/70"
                    >
                      Edit
                    </button>
                    <button
                      type="button"
                      onClick={() => setDeletingVehicle(vehicle)}
                      className="min-h-[42px] rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-xs font-semibold text-red-700 transition hover:bg-red-100"
                    >
                      Delete
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>
      </main>

      <footer className="mt-8 border-t border-teal-100/80 bg-white/60 py-4 text-center text-xs text-slate-500">
        Zigma Environ &bull; Erode &bull; Eco-Fleet Vehicle Management System
      </footer>

      <VehicleModal
        isOpen={modalOpen}
        vehicle={editingVehicle}
        onClose={() => setModalOpen(false)}
        onSave={handleSaveVehicle}
      />

      <DeleteConfirmModal
        vehicle={deletingVehicle}
        onCancel={() => setDeletingVehicle(null)}
        onConfirm={handleSoftDelete}
      />
    </div>
  );
}
