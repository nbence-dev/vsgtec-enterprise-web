import MockupScreen from "@/components/MockupScreen";

const bullets = [
  "We start from proven pilot patterns (exceptions, approvals, audit, reporting)",
  "We configure and tweak to your process and authority limits",
  "We integrate into your tools (ERP/WMS/insurance platforms, email, Excel)",
  "Anything outside scope becomes a change request (protects timeline and cost)",
] as const;

const TailoredPilots = () => {
  return (
    <section className="px-6 py-24">
      <div className="max-w-6xl mx-auto w-full grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
        {/* Left — Text Content */}
        <div className="flex flex-col gap-6 text-center lg:text-left items-center lg:items-start">
          <h2
            className="
              text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight
              bg-linear-to-b from-(--color-primary) to-(--color-secondary)
              bg-clip-text text-transparent
            "
          >
            Productized pilots — tailored to your reality
          </h2>

          <p
            className="
              max-w-xl text-md sm:text-lg leading-relaxed
              text-(--color-paragraph)
            "
          >
            We don&rsquo;t start from a blank page — or lock you into a rigid
            template. Our pilots use proven patterns and adapt them to how your
            business actually runs.
          </p>

          <ul className="flex flex-col gap-3 max-w-xl w-full">
            {bullets.map((text) => (
              <li key={text} className="flex items-start gap-3 text-left">
                {/* Check icon */}
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-5 w-5 mt-0.5 shrink-0 text-(--color-primary)"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M5 13l4 4L19 7"
                  />
                </svg>
                <span className="text-sm sm:text-base leading-relaxed text-(--color-heading-2)">
                  {text}
                </span>
              </li>
            ))}
          </ul>
        </div>

        {/* Right — Mockup */}
        <div className="w-full">
          <MockupScreen variant="bordereaux" />
        </div>
      </div>
    </section>
  );
};

export default TailoredPilots;
