import { useNavigate } from "react-router-dom";

function getInitials(name) {
  if (!name) return "U";
  const parts = name.trim().split(/\s+/);
  return parts
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase() || "")
    .join("");
}

export default function Navbar({ user }) {
  const navigate = useNavigate();

  function handleLogout() {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login", { replace: true });
  }

  return (
    <header className="sticky top-0 z-30 border-b border-teal-100/90 bg-white/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8">
        <div className="flex min-w-0 items-center gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-700 via-teal-600 to-emerald-500 text-white shadow-sm shadow-teal-700/20">
            <svg
              className="h-5 w-5"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z" />
              <path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12" />
            </svg>
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <h1 className="truncate font-display text-sm font-bold tracking-tight text-slate-900 sm:text-base">
                Zigma Environ
              </h1>
              <span className="hidden rounded-full bg-emerald-50 px-2 py-0.5 text-[11px] font-semibold text-emerald-700 ring-1 ring-emerald-600/20 sm:inline-flex">
                Erode
              </span>
            </div>
            <p className="truncate text-[11px] font-medium text-teal-700 sm:hidden">
              Erode &bull; Eco-Fleet VMS
            </p>
            <p className="hidden text-xs text-slate-500 sm:block">
              Vehicle Management &amp; Eco-Fleet Tracking
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2.5 sm:gap-4">
          <div className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-cyan-50 to-emerald-100 text-xs font-semibold text-teal-800 ring-1 ring-teal-200/80">
              {getInitials(user?.name)}
            </div>
            <div className="hidden text-left sm:block">
              <p className="text-sm font-medium leading-none text-slate-800">
                {user?.name || "User"}
              </p>
              {user?.email && (
                <p className="mt-1 text-xs leading-none text-slate-500">{user.email}</p>
              )}
            </div>
          </div>

          <button
            type="button"
            onClick={handleLogout}
            className="min-h-[38px] rounded-xl border border-teal-200/80 bg-white px-3 py-1.5 text-xs font-medium text-teal-800 shadow-sm transition hover:border-teal-300 hover:bg-teal-50/70 sm:min-h-0 sm:px-3.5 sm:text-sm"
          >
            Logout
          </button>
        </div>
      </div>
    </header>
  );
}
