"use client";

import Link from "next/link";

export default function Error({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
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
              bg-red-500/10 text-red-400 border border-red-500/20
            "
          >
            <span className="w-1.5 h-1.5 rounded-full bg-red-400 animate-pulse" />
            System Status
          </span>
        </div>

        {/* Headline */}
        <h1 className="text-2xl sm:text-3xl font-bold text-white mb-3 leading-tight">
          Something interrupted the workflow.
        </h1>

        {/* Description */}
        <p className="text-sm sm:text-base text-gray-400 leading-relaxed mb-8">
          This page failed to load, but your session and data are safe. Try
          refreshing the page or return to the main workflow.
        </p>

        {/* System log */}
        <div className="rounded-lg bg-black/40 border border-white/[0.07] p-4 mb-8 font-mono">
          <p className="text-[10px] uppercase tracking-widest text-gray-600 mb-2">
            System Log
          </p>
          <div className="flex flex-col gap-1">
            <p className="text-xs text-gray-500">
              <span className="text-red-400/80">ERR</span> connection.timeout
            </p>
            <p className="text-xs text-gray-500">
              <span className="text-amber-400/80">WRN</span> retrying module
              render…
            </p>
            <p className="text-xs text-gray-600">
              <span className="text-gray-600">INF</span> session.state:
              preserved
            </p>
          </div>
        </div>

        {/* Actions */}
        <div className="flex flex-col sm:flex-row gap-3">
          <button
            onClick={() => reset()}
            className="
              relative flex-1 px-6 py-3 rounded-lg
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
            Retry Page
          </button>

          <Link
            href="/"
            className="
              flex-1 px-6 py-3 rounded-lg text-center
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
