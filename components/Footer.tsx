import Link from "next/link";
import Image from "next/image";
import vsgLogo from "../public/vsg_logo.png";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "Pilots", href: "/pilots" },
  { label: "Case Studies", href: "/proof" },
  { label: "ROI Calculator", href: "/roi" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
] as const;

const Footer = () => {
  return (
    <footer className="px-6 pt-0 pb-8">
      {/* ── Top Divider ── */}
      <div className="max-w-6xl mx-auto border-t border-white/10" />

      {/* ── Main Grid ── */}
      <div className="max-w-6xl mx-auto pt-14 pb-10 grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-10">
        {/* Column 1 — Company */}
        <div className="flex flex-col gap-5">
          <Link
            href="/"
            className="flex items-center gap-2 w-fit transition-opacity hover:opacity-80 active:scale-95"
          >
            <Image src={vsgLogo} alt="VSG Logo" width={36} height={36} />
            <span className="text-xl font-bold">
              <span className="text-(--color-primary)">VSG</span>{" "}
              <span className="text-(--color-secondary)">Tech</span>
            </span>
          </Link>

          <p className="text-sm leading-relaxed text-(--color-paragraph) max-w-xs">
            VSG Tech builds operational automation systems for complex
            businesses. Our structured pilots help companies validate ROI
            quickly before scaling production automation.
          </p>

          {/* Social Icons */}
          <div className="flex items-center gap-4">
            {/* Email */}
            <a
              href="mailto:hello@vsgtech.co"
              aria-label="Email"
              className="text-(--color-trust-text) transition-colors duration-200 hover:text-(--color-primary)"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={1.5}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75"
                />
              </svg>
            </a>

            {/* LinkedIn */}
            <a
              href="https://linkedin.com/company/vsgtech"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="text-(--color-trust-text) transition-colors duration-200 hover:text-(--color-primary)"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
              </svg>
            </a>
          </div>
        </div>

        {/* Column 2 — Navigation */}
        <div className="flex flex-col gap-5">
          <h4 className="text-sm font-semibold tracking-wide uppercase text-(--color-heading-2)">
            Navigation
          </h4>
          <ul className="flex flex-col gap-3">
            {navLinks.map(({ label, href }) => (
              <li key={href}>
                <Link
                  href={href}
                  className="text-sm text-(--color-paragraph) transition-colors duration-200 hover:text-(--color-primary)"
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Column 3 — Get Started */}
        <div className="flex flex-col gap-5">
          <h4 className="text-sm font-semibold tracking-wide uppercase text-(--color-heading-2)">
            Get Started
          </h4>
          <p className="text-sm leading-relaxed text-(--color-paragraph) max-w-xs">
            30-day automation pilots available for the right workflow.
          </p>
          <Link
            href="/contact"
            className="
              w-fit px-8 py-3 rounded-lg
              bg-(--color-primary)/80 text-white text-sm font-semibold
              shadow-[0_0_10px_rgba(34,211,238,0.5)]
              cursor-pointer
              overflow-hidden
              transition-all duration-200
              hover:brightness-100 hover:shadow-[0_0_40px_rgba(34,211,238,0.6)]
              active:scale-95
            "
          >
            Book a 15-Minute Fit Check
          </Link>
        </div>
      </div>

      {/* ── Bottom Divider ── */}
      <div className="max-w-6xl mx-auto border-t border-white/10" />

      {/* ── Bottom Bar ── */}
      <div className="max-w-6xl mx-auto pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="text-xs text-(--color-trust-text)">
          &copy; {new Date().getFullYear()} VSG Tech. All rights reserved.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-1.5 text-xs text-(--color-trust-text)">
          .NET + React + Azure delivery • RBAC + audit trail • Fixed scope
          pilots • Change control
        </div>
      </div>
    </footer>
  );
};

export default Footer;
