import Link from "next/link";
import MockupScreen from "@/components/MockupScreen";

const Hero = () => {
  return (
    <section className="min-h-screen flex items-center px-6 pt-28 pb-16">
      <div className="max-w-6xl mx-auto w-full grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
        {/* Left column — Text + Buttons */}
        <div className="flex flex-col gap-6 text-center lg:text-left items-center lg:items-start">
          <h1
            className="
              text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight
              bg-linear-to-b from-(--color-primary) to-(--color-secondary)
              bg-clip-text text-transparent
            "
          >
            Operatonal Workflow Software
          </h1>

          <h2
            className="text-2xl sm:text-3xl lg:text-4xl font-semibold bg-(--color-heading-2)
              bg-clip-text text-transparent"
          >
            Automate one high-value workflow in 30–60 days — with tailored
            integrations to your systems.
          </h2>

          <p
            className="
              max-w-xl text-md sm:text-xl leading-relaxed
              bg-(--color-paragraph)
              bg-clip-text text-transparent
            "
          >
            Pilot-led delivery for Distribution/Manufacturing and Insurance
            operations. Working slice live by week 2, then scale in Phase 2.
          </p>

          {/* Mockup — mobile only (between paragraph and buttons) */}
          <div className="w-full lg:hidden">
            <MockupScreen variant="approvals" />
          </div>

          {/* Buttons */}
          <div className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto">
            <Link
              href="/contact"
              className="
                relative w-full sm:w-auto px-8 py-3 rounded-lg
                bg-(--color-primary)/80 text-white font-semibold
                shadow-[0_0_10px_rgba(34,211,238,0.5)]
                cursor-pointer
                overflow-hidden
                transition-all duration-200
                hover:brightness-100 hover:shadow-[0_0_40px_rgba(34,211,238,0.6)]
                active:scale-95
                before:pointer-events-none before:absolute before:inset-0 before:rounded-lg
                before:bg-linear-to-r before:from-white/20 before:to-transparent
              "
            >
              Book a 15-min Fit Check
            </Link>

            <Link
              href="#pilot-menu"
              className="
                w-full sm:w-auto px-8 py-3 rounded-lg
                bg-transparent text-white font-semibold
                border border-(--color-primary)
                cursor-pointer
                transition-all duration-200
                hover:bg-(--color-primary)/10 hover:shadow-[0_0_20px_rgba(34,211,238,0.2)]
                active:scale-95
              "
            >
              View Pilot Menu
            </Link>
          </div>
          <p className="text-sm sm:text-md text-(--color-trust-text)">
            .NET + React + Azure delivery • RBAC + audit trail • Fixed scope
            pilots • Change control
          </p>
        </div>

        {/* Right column — Mockup (desktop only) */}
        <div className="hidden lg:block">
          <MockupScreen variant="approvals" />
        </div>
      </div>
    </section>
  );
};

export default Hero;
