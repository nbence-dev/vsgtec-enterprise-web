export default function Loading() {
  return (
    <div className="min-h-screen bg-[#0B1220] flex items-center justify-center px-6">
      <div className="flex flex-col items-center text-center max-w-md gap-8">
        {/* Animated spinner */}
        <div className="relative w-16 h-16">
          <div
            className="
              absolute inset-0 rounded-full
              border-2 border-white/10
            "
          />
          <div
            className="
              absolute inset-0 rounded-full
              border-2 border-transparent border-t-(--color-primary)
              animate-spin
              drop-shadow-[0_0_12px_rgba(34,211,238,0.5)]
            "
          />
        </div>

        {/* Headline */}
        <h1 className="text-xl sm:text-2xl font-semibold text-white leading-snug">
          Initializing workflow environment…
        </h1>

        {/* Supporting text */}
        <p className="text-sm text-gray-500 leading-relaxed -mt-4">
          Preparing automation modules and loading system components.
        </p>

        {/* System status messages */}
        <div className="flex flex-col items-center gap-1.5 font-mono">
          <p className="text-xs text-(--color-primary)/60 animate-pulse">
            Loading automation modules…
          </p>
          <p className="text-xs text-gray-600 animate-pulse [animation-delay:200ms]">
            Connecting workflow services…
          </p>
          <p className="text-xs text-gray-600 animate-pulse [animation-delay:400ms]">
            Preparing integration layer…
          </p>
          <p className="text-xs text-gray-700 animate-pulse [animation-delay:600ms]">
            Starting orchestration engine…
          </p>
        </div>
      </div>
    </div>
  );
}
