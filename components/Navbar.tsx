"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import vsgLogo from "../public/vsg_logo.png";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 mt-5 px-4">
      <nav
        className="
          relative mx-auto max-w-6xl rounded-[10px] px-6 py-3
          flex items-center justify-between
          bg-white/5 backdrop-blur-xl
          border border-white/10
          shadow-lg shadow-black/10
          before:pointer-events-none before:absolute before:inset-0 before:rounded-[10px]
          before:bg-linear-to-r before:from-white/10 before:to-transparent
        "
      >
        {/* Left — Logo + Brand */}
        <Link
          href="/"
          className="flex items-center gap-2 cursor-pointer transition-opacity hover:opacity-80 active:scale-95"
        >
          <Image src={vsgLogo} alt="VSG Logo" width={40} height={40} />
          <span className="text-xl font-bold">
            <span className="text-(--color-primary)">VSG</span>{" "}
            <span className="text-(--color-secondary)">Tech</span>
          </span>
        </Link>

        {/* Right — Desktop Links */}
        <ul className="hidden md:flex items-center gap-8">
          <li>
            <Link
              href="/pilots"
              className="
                text-(--color-secondary) font-medium cursor-pointer
                transition-colors duration-200
                hover:text-(--color-primary)
              "
            >
              Pilots
            </Link>
          </li>
          <li>
            <Link
              href="/proof"
              className="
                text-(--color-secondary) font-medium cursor-pointer
                transition-colors duration-200
                hover:text-(--color-primary)
              "
            >
              Proof
            </Link>
          </li>
          <li>
            <Link
              href="/partners"
              className="
                text-(--color-secondary) font-medium cursor-pointer
                transition-colors duration-200
                hover:text-(--color-primary)
              "
            >
              Partners
            </Link>
          </li>
        </ul>
        <ul className="hidden md:flex items-center gap-8">
          <li>
            <Link
              href="/pilots"
              className="
                text-(--color-primary) font-medium cursor-pointer
                transition-colors duration-200
                hover:text-(--color-secondary)
              "
            >
              View Pilot Menu
            </Link>
          </li>
          <li>
            <Link
              href="/contact"
              className="px-4 py-3 rounded-lg bg-(--color-primary)/80 text-white font-semibold
              shadow-[0_0_10px_rgba(34,211,238,0.5)]
              cursor-pointer
              overflow-hidden
              transition-all duration-200
              hover:brightness-100 hover:shadow-[0_0_40px_rgba(34,211,238,0.6)]
              active:scale-95"
            >
              Book a Call
            </Link>
          </li>
        </ul>

        {/* Hamburger — Mobile */}
        <button
          onClick={() => setIsOpen((prev) => !prev)}
          aria-label="Toggle menu"
          aria-expanded={isOpen}
          className="md:hidden flex flex-col justify-center items-center w-8 h-8 gap-1.25 cursor-pointer"
        >
          <span
            className={`block h-0.5 w-5 rounded bg-(--color-secondary) transition-all duration-300 ${
              isOpen ? "translate-y-1.75 rotate-45" : ""
            }`}
          />
          <span
            className={`block h-0.5 w-5 rounded bg-(--color-secondary) transition-all duration-300 ${
              isOpen ? "opacity-0" : ""
            }`}
          />
          <span
            className={`block h-0.5 w-5 rounded bg-(--color-secondary) transition-all duration-300 ${
              isOpen ? "-translate-y-1.75 -rotate-45" : ""
            }`}
          />
        </button>
      </nav>

      {/* Mobile Menu */}
      <div
        className={`
          md:hidden mx-auto max-w-5xl mt-2 rounded-[10px] overflow-hidden
          bg-white/5 backdrop-blur-xl border border-white/10
          transition-all duration-300 ease-in-out
          ${isOpen ? "max-h-60 opacity-100" : "max-h-0 opacity-0 border-transparent"}
        `}
      >
        <ul className="flex flex-col gap-1 px-6 py-4">
          <li>
            <Link
              href="/pilots"
              onClick={() => setIsOpen(false)}
              className="
                block py-2 text-(--color-secondary) font-medium
                transition-colors duration-200
                hover:text-(--color-primary) active:opacity-70
              "
            >
              Pilots
            </Link>
          </li>
          <li>
            <Link
              href="/proof"
              onClick={() => setIsOpen(false)}
              className="
                block py-2 text-(--color-secondary) font-medium
                transition-colors duration-200
                hover:text-(--color-primary) active:opacity-70
              "
            >
              Proof
            </Link>
          </li>
          <li>
            <Link
              href="/partners"
              onClick={() => setIsOpen(false)}
              className="
                block py-2 text-(--color-secondary) font-medium
                transition-colors duration-200
                hover:text-(--color-primary) active:opacity-70
              "
            >
              Partners
            </Link>
          </li>
          <li>
            <Link
              href="/pilots"
              onClick={() => setIsOpen(false)}
              className="
                block py-2 text-(--color-secondary) font-medium
                transition-colors duration-200
                hover:text-(--color-primary) active:opacity-70
              "
            >
              View Pilot Menu
            </Link>
          </li>
          <li>
            <Link
              href="/contact"
              onClick={() => setIsOpen(false)}
              className="
                block py-2 text-(--color-primary) font-medium
                transition-colors duration-200
                hover:text-(--color-primary) active:opacity-70
              "
            >
              Book a Call
            </Link>
          </li>
        </ul>
      </div>
    </header>
  );
};

export default Navbar;
