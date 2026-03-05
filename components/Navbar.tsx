import React from "react";
import Link from "next/link";
import Image from "next/image";
import vsgLogo from "../public/vsg_logo.png";

const Navbar = () => {
  return (
    <header>
      <nav className="container rounded-md mx-auto mt-5 px-4 py-4 bg-neutral-800/30 flex items-center justify-between sticky top-0 z-10 backdrop-blur-lg">
        {/* Left side - Home link with logo */}
        <Link href="/" className="flex items-center">
          <Image src={vsgLogo} alt="VSG Logo" width={60} height={60} />

          <span className="text-xl font-semibold">Home</span>
        </Link>

        {/* Right side - Contact and Services links */}
        <div className="flex items-center gap-6">
          <Link href="/services" className="">
            Services
          </Link>
          <Link href="/contact" className="">
            Contact
          </Link>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
