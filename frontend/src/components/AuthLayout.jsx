export default function AuthLayout({ title, subtitle, children }) {
  return (
    <div className="flex min-h-[100dvh] flex-col lg:flex-row">
      {/* Brand / Overview Panel (Desktop) */}
      <aside className="relative hidden w-full flex-col justify-between overflow-hidden bg-gradient-to-br from-cyan-950 via-teal-900 to-emerald-950 p-10 text-white lg:flex lg:w-[45%] xl:w-[43%]">
        {/* Nature-inspired ambient orbs */}
        <div className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-cyan-400/20 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-28 -left-24 h-96 w-96 rounded-full bg-emerald-400/20 blur-3xl" />
        <div className="pointer-events-none absolute right-12 top-1/2 h-56 w-56 -translate-y-1/2 rounded-full bg-teal-400/10 blur-2xl" />

        {/* Subtle organic wave / contour pattern */}
        <svg
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.07]"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <pattern id="eco-grid" width="48" height="48" patternUnits="userSpaceOnUse">
              <path
                d="M 48 0 L 0 0 0 48"
                fill="none"
                stroke="currentColor"
                strokeWidth="0.75"
              />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#eco-grid)" />
        </svg>

        {/* Brand Header */}
        <div className="relative z-10 flex items-center gap-3.5">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-400 to-emerald-500 text-white shadow-lg shadow-emerald-950/40 ring-1 ring-white/25">
            <svg
              className="h-6 w-6"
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
          <div>
            <span className="font-display text-lg font-bold tracking-tight text-white">
              Zigma Environ
            </span>
            <p className="text-xs font-medium text-teal-200/90">
              Erode &bull; Eco-Fleet Operations
            </p>
          </div>
        </div>

        {/* Hero Copy */}
        <div className="relative z-10 my-auto max-w-md space-y-6">
          <span className="inline-flex items-center gap-2 rounded-full border border-teal-400/30 bg-teal-950/60 px-3.5 py-1.5 text-xs font-medium text-emerald-200 backdrop-blur-sm">
            <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.8)]" />
            Sustainable Fleet Management &bull; Erode
          </span>

          <h2 className="font-display text-3xl font-bold leading-tight tracking-tight text-white xl:text-4xl">
            Clean, coordinated fleet operations for a greener tomorrow.
          </h2>

          <p className="text-sm leading-relaxed text-cyan-100/80">
            Centralized VIN &amp; registration tracking, live vehicle availability, and audit-safe
            archiving engineered for Zigma Environ&apos;s environmental fleet.
          </p>

          <div className="grid grid-cols-3 gap-3 pt-2">
            <div className="rounded-xl border border-white/10 bg-white/5 p-3.5 backdrop-blur-sm">
              <p className="text-[11px] font-medium uppercase tracking-wider text-cyan-200/75">
                Status
              </p>
              <p className="mt-1 text-sm font-semibold text-emerald-300">Available</p>
            </div>
            <div className="rounded-xl border border-white/10 bg-white/5 p-3.5 backdrop-blur-sm">
              <p className="text-[11px] font-medium uppercase tracking-wider text-cyan-200/75">
                Tracking
              </p>
              <p className="mt-1 text-sm font-semibold text-cyan-300">VIN &amp; Reg</p>
            </div>
            <div className="rounded-xl border border-white/10 bg-white/5 p-3.5 backdrop-blur-sm">
              <p className="text-[11px] font-medium uppercase tracking-wider text-cyan-200/75">
                Safety
              </p>
              <p className="mt-1 text-sm font-semibold text-teal-200">Soft Delete</p>
            </div>
          </div>
        </div>

        <p className="relative z-10 text-xs text-teal-200/60">
          Zigma Environ VMS &bull; Erode, Tamil Nadu
        </p>
      </aside>

      {/* Form Panel */}
      <main className="flex flex-1 items-center justify-center px-4 py-6 sm:px-6 sm:py-10 lg:px-12">
        <div className="w-full max-w-md rounded-2xl border border-teal-100/90 bg-white/95 p-6 shadow-card backdrop-blur-sm sm:p-8">
          <div className="mb-6 text-center lg:text-left">
            {/* Mobile / Tablet Brand Mark */}
            <div className="mb-4 flex flex-col items-center gap-2 lg:hidden">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-600 to-emerald-500 text-white shadow-md shadow-teal-600/20">
                <svg
                  className="h-6 w-6"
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
              <span className="text-xs font-semibold uppercase tracking-wider text-teal-700">
                Zigma Environ &bull; Erode
              </span>
            </div>

            <h1 className="font-display text-2xl font-bold tracking-tight text-slate-900">
              {title}
            </h1>
            <p className="mt-1.5 text-sm text-slate-600">{subtitle}</p>
          </div>
          {children}
        </div>
      </main>
    </div>
  );
}
