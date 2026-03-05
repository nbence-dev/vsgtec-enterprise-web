export default function Loading() {
  return (
    <div className="min-h-screen bg-[#0B1220]">
      {/* Navbar Skeleton */}
      <div className="fixed top-0 left-0 right-0 z-50 mt-5 px-4">
        <div
          className="
            mx-auto max-w-6xl rounded-[10px] px-6 py-3
            flex items-center justify-between
            bg-white/5 backdrop-blur-xl
            border border-white/10
          "
        >
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-lg bg-white/10 animate-pulse" />
            <div className="w-24 h-5 rounded bg-white/10 animate-pulse" />
          </div>
          <div className="hidden md:flex items-center gap-6">
            <div className="w-14 h-4 rounded bg-white/8 animate-pulse" />
            <div className="w-12 h-4 rounded bg-white/8 animate-pulse" />
            <div className="w-16 h-4 rounded bg-white/8 animate-pulse" />
            <div className="w-24 h-9 rounded-lg bg-white/10 animate-pulse" />
          </div>
          <div className="md:hidden w-8 h-8 rounded bg-white/8 animate-pulse" />
        </div>
      </div>

      {/* Hero Skeleton */}
      <section className="min-h-screen flex items-center px-6 pt-28 pb-16">
        <div className="max-w-6xl mx-auto w-full grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Column — Text Skeletons */}
          <div className="flex flex-col gap-6 items-center lg:items-start">
            {/* H1 skeleton */}
            <div className="flex flex-col gap-3 w-full max-w-lg">
              <div className="h-10 sm:h-12 lg:h-14 w-full rounded-lg bg-white/8 animate-pulse" />
              <div className="h-10 sm:h-12 lg:h-14 w-3/4 rounded-lg bg-white/6 animate-pulse" />
            </div>

            {/* H2 skeleton */}
            <div className="flex flex-col gap-2 w-full max-w-md">
              <div className="h-6 sm:h-8 w-full rounded bg-white/6 animate-pulse" />
              <div className="h-6 sm:h-8 w-5/6 rounded bg-white/5 animate-pulse" />
              <div className="h-6 sm:h-8 w-2/3 rounded bg-white/4 animate-pulse" />
            </div>

            {/* Paragraph skeleton */}
            <div className="flex flex-col gap-2 w-full max-w-sm">
              <div className="h-4 w-full rounded bg-white/5 animate-pulse" />
              <div className="h-4 w-11/12 rounded bg-white/4 animate-pulse" />
              <div className="h-4 w-4/5 rounded bg-white/4 animate-pulse" />
            </div>

            {/* Mockup — mobile only */}
            <div className="w-full lg:hidden">
              <MockupSkeleton />
            </div>

            {/* Button skeletons */}
            <div className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto">
              <div className="w-full sm:w-52 h-12 rounded-lg bg-cyan-400/15 animate-pulse" />
              <div className="w-full sm:w-40 h-12 rounded-lg border border-white/10 bg-white/4 animate-pulse" />
            </div>

            {/* Trust line skeleton */}
            <div className="h-3 w-72 rounded bg-white/4 animate-pulse" />
          </div>

          {/* Right Column — Mockup Skeleton (desktop) */}
          <div className="hidden lg:block">
            <MockupSkeleton />
          </div>
        </div>
      </section>
    </div>
  );
}

function MockupSkeleton() {
  return (
    <div
      className="
        w-full rounded-xl p-4 overflow-hidden
        bg-linear-to-b from-slate-900 to-[#0B1220]
        border border-white/10
        shadow-[0_24px_80px_rgba(0,0,0,0.5)]
        ring-1 ring-inset ring-white/[0.07]
      "
    >
      {/* Window chrome */}
      <div className="flex items-center gap-1.5 mb-4">
        <div className="w-2.5 h-2.5 rounded-full bg-red-500/30 animate-pulse" />
        <div className="w-2.5 h-2.5 rounded-full bg-amber-500/30 animate-pulse" />
        <div className="w-2.5 h-2.5 rounded-full bg-emerald-500/30 animate-pulse" />
        <div className="flex-1 mx-3 h-5 rounded bg-white/5 animate-pulse" />
      </div>

      {/* Header row */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex flex-col gap-1.5">
          <div className="h-3.5 w-36 rounded bg-white/8 animate-pulse" />
          <div className="h-3 w-28 rounded bg-white/5 animate-pulse" />
        </div>
        <div className="flex gap-2">
          <div className="h-6 w-16 rounded bg-amber-500/10 animate-pulse" />
          <div className="h-6 w-18 rounded bg-violet-400/10 animate-pulse" />
        </div>
      </div>

      {/* Table skeleton */}
      <div className="rounded-lg border border-white/[0.07] overflow-hidden">
        {/* Table header */}
        <div className="flex gap-3 px-3 py-2.5 bg-white/4 border-b border-white/[0.07]">
          <div className="h-3 w-16 rounded bg-white/8 animate-pulse" />
          <div className="h-3 w-20 rounded bg-white/8 animate-pulse flex-1" />
          <div className="h-3 w-14 rounded bg-white/8 animate-pulse" />
          <div className="h-3 w-14 rounded bg-white/8 animate-pulse" />
          <div className="h-3 w-8 rounded bg-white/8 animate-pulse" />
        </div>

        {/* Table rows */}
        {Array.from({ length: 5 }).map((_, i) => (
          <div
            key={i}
            className={`flex items-center gap-3 px-3 py-3 ${i < 4 ? "border-b border-white/5" : ""}`}
          >
            <div className="h-3 w-16 rounded bg-white/6 animate-pulse" />
            <div className="h-3 w-24 rounded bg-white/5 animate-pulse flex-1" />
            <div className="h-3 w-14 rounded bg-white/5 animate-pulse" />
            <div className="h-5 w-16 rounded-full bg-white/6 animate-pulse" />
            <div className="h-3 w-8 rounded bg-white/4 animate-pulse" />
          </div>
        ))}
      </div>

      {/* Metric cards skeleton */}
      <div className="grid grid-cols-2 gap-2 mt-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <div
            key={i}
            className="rounded-lg p-3 bg-white/4 border border-white/[0.07]"
          >
            <div className="h-2.5 w-20 rounded bg-white/6 animate-pulse mb-2" />
            <div className="h-4 w-12 rounded bg-white/10 animate-pulse mb-1" />
            <div className="h-2.5 w-8 rounded bg-emerald-400/20 animate-pulse" />
          </div>
        ))}
      </div>

      {/* Chart placeholder */}
      <div className="mt-4 rounded-lg p-3 bg-white/3 border border-white/[0.07]">
        <div className="h-2.5 w-32 rounded bg-white/6 animate-pulse mb-3" />
        <div className="flex items-end gap-1 h-10">
          {[40, 65, 50, 80, 55, 35, 25].map((h, i) => (
            <div
              key={i}
              className="flex-1 rounded-sm bg-blue-600/20 animate-pulse"
              style={{ height: `${h}%` }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
