const steps = [
  {
    step: "01",
    title: "Pilot",
    timeline: "30–60 days",
    description:
      "Fixed scope pilot. A live working slice delivered by week 2 with measurable KPIs agreed upfront.",
    highlight: "Live by week 2",
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        className="h-6 w-6"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={1.5}
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M15.59 14.37a6 6 0 01-5.84 7.38v-4.8m5.84-2.58a14.98 14.98 0 006.16-12.12A14.98 14.98 0 009.631 8.41m5.96 5.96a14.926 14.926 0 01-5.841 2.58m-.119-8.54a6 6 0 00-7.381 5.84h4.8m2.581-5.84a14.927 14.927 0 00-2.58 5.84m2.699 2.7c-.103.021-.207.041-.311.06a15.09 15.09 0 01-2.448-2.448 14.9 14.9 0 01.06-.312m-2.24 2.39a4.493 4.493 0 00-1.757 4.306 4.493 4.493 0 004.306-1.758M16.5 9a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0z"
        />
      </svg>
    ),
  },
  {
    step: "02",
    title: "Phase 2 Build",
    timeline: "Milestones",
    description:
      "Expand workflows, integrations, reporting, and controls through milestone-based delivery with full change control.",
    highlight: "Milestone delivery",
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        className="h-6 w-6"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={1.5}
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M6.429 9.75L2.25 12l4.179 2.25m0-4.5l5.571 3 5.571-3m-11.142 0L2.25 7.5 12 2.25l9.75 5.25-4.179 2.25m0 0L12 12.75 6.43 9.75m11.14 0l4.179 2.25L12 17.25 2.25 12l4.179-2.25m11.142 0l4.179 2.25L12 22.5 2.25 17.25l4.179-2.25"
        />
      </svg>
    ),
  },
  {
    step: "03",
    title: "Run Retainer",
    timeline: "Ongoing",
    description:
      "Ongoing support, monitoring, and continuous improvements to keep the system performing.",
    highlight: "Continuous support",
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        className="h-6 w-6"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={1.5}
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0l3.181 3.183a8.25 8.25 0 0013.803-3.7M4.031 9.865a8.25 8.25 0 0113.803-3.7l3.181 3.182m0-4.991v4.99"
        />
      </svg>
    ),
  },
] as const;

const HowItWorks = () => {
  return (
    <section className="px-6 py-8">
      <div className="max-w-6xl mx-auto w-full flex flex-col gap-14">
        {/* Section Header */}
        <div className="text-center flex flex-col gap-3">
          <h2
            className="
              text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight
              bg-linear-to-b from-(--color-primary) to-(--color-secondary)
              bg-clip-text text-transparent
            "
          >
            How It Works
          </h2>
          <p className="text-md sm:text-lg text-(--color-heading-2) max-w-2xl mx-auto">
            A structured path from pilot to production — designed for enterprise
            operations.
          </p>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {steps.map(
            ({ step, title, timeline, description, highlight, icon }) => (
              <div
                key={step}
                className="
                group relative rounded-2xl p-8
                bg-white/5 backdrop-blur-xl
                border border-white/10
                shadow-lg shadow-black/10
                transition-all duration-300
                hover:border-(--color-primary)/30
                hover:shadow-[0_0_30px_rgba(34,211,238,0.08)]
                hover:-translate-y-1
              "
              >
                {/* Step number + Icon */}
                <div className="flex items-center justify-between mb-6">
                  <span className="text-xs font-semibold tracking-widest uppercase text-(--color-primary)/60">
                    Step {step}
                  </span>
                  <span className="text-(--color-primary)/60 transition-colors duration-300 group-hover:text-(--color-primary)">
                    {icon}
                  </span>
                </div>

                {/* Title + Timeline */}
                <h3 className="text-xl font-semibold text-white mb-1">
                  {title}
                </h3>
                <span className="text-sm text-(--color-heading-2) mb-4 block">
                  {timeline}
                </span>

                {/* Description */}
                <p className="text-sm leading-relaxed text-(--color-paragraph) mb-6">
                  {description}
                </p>

                {/* Highlight Label */}
                <span
                  className="
                  inline-flex items-center gap-1.5
                  text-xs font-medium tracking-wide
                  text-(--color-primary) bg-(--color-primary)/10
                  px-3 py-1.5 rounded-full
                "
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-(--color-primary)" />
                  {highlight}
                </span>
              </div>
            ),
          )}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
