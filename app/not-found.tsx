import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center px-6 py-20">
      <div
        className="
          relative w-full max-w-lg rounded-xl p-8
          bg-white/5 backdrop-blur-xl
          border border-white/10
          shadow-[0_24px_80px_rgba(0,0,0,0.4)]
          ring-1 ring-inset ring-white/[0.07]
        "
      >
        {/* Status badge */}
        <div className="mb-6">
          <span
            className="
              inline-flex items-center gap-2 px-3 py-1 rounded-full
              text-xs font-semibold tracking-wide uppercase
              bg-amber-500/10 text-amber-400 border border-amber-500/20
            "
          >
            <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse" />
            System Notice
          </span>
        </div>
        {/* Headline */}
        <h1 className="text-2xl sm:text-3xl font-bold text-white mb-3 leading-tight">
          Workflow route not found.
        </h1>
        {/* Description */}
        <p className="text-sm sm:text-base text-gray-400 leading-relaxed mb-8">
          The page you&apos;re looking for doesn&apos;t exist or may have moved.
          Return to the main workflow or book a quick fit check to explore
          automation opportunities.
        </p>
        {/* System log
        <div className="rounded-lg bg-black/40 border border-white/[0.07] p-4 mb-8 font-mono">
          <p className="text-[10px] uppercase tracking-widest text-gray-600 mb-2">
            System Log
          </p>
          <div className="flex flex-col gap-1">
            <p className="text-xs text-gray-500">
              <span className="text-red-400/80">ERR</span> route.lookup → failed
            </p>
            <p className="text-xs text-gray-500">
              <span className="text-amber-400/80">WRN</span> fallback.redirect →
              available
            </p>
            <p className="text-xs text-gray-600">
              <span className="text-gray-600">INF</span> status.code → 404
            </p>
          </div>
        </div> */}
        {/* Actions */}
        <div className="flex flex-col sm:flex-row gap-3 items-center justify-center">
          <Link
            href="/contact"
            className="
              relative flex-1 px-6 py-3 rounded-lg text-center
              bg-(--color-primary)/80 text-white font-semibold
              shadow-[0_0_20px_rgba(34,211,238,0.4)]
              cursor-pointer overflow-hidden
              transition-all duration-200
              hover:brightness-110 hover:shadow-[0_0_40px_rgba(34,211,238,0.6)]
              active:scale-95
              before:pointer-events-none before:absolute before:inset-0 before:rounded-lg
              before:bg-linear-to-r before:from-white/20 before:to-transparent
            "
          >
            Book a 15-min Fit Check
          </Link>

          <Link
            href="/"
            className="
              flex-1 px-17 lg:px-6  rounded-lg text-center py-3 lg:py-6
              bg-transparent text-white font-semibold
              border border-(--color-primary)
              cursor-pointer
              transition-all duration-200
              hover:bg-(--color-primary)/10 hover:shadow-[0_0_20px_rgba(34,211,238,0.2)]
              active:scale-95
            "
          >
            Return Home
          </Link>
        </div>
      </div>
    </div>
  );
}
