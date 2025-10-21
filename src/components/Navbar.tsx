"use client";
import { useState, useEffect } from "react";
import { Menu, X, LogIn } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import clsx from "clsx";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const NavLink = ({ href, label }: { href: string; label: string }) => (
    <Link
      href={href}
      className={clsx(
        "relative text-sm font-semibold tracking-wide transition-all duration-300",
        "after:absolute after:bottom-[-4px] after:left-0 after:h-[2px] after:w-0 after:bg-[#811844] after:transition-all after:duration-300 hover:after:w-full",
        "text-[#811844] hover:text-[#561530]"
      )}
    >
      {label}
    </Link>
  );

  return (
    <header
      className={clsx(
        "fixed top-0 z-50 w-full transition-all duration-300",
        scrolled
          ? "border-b border-[#811844]/20 bg-white/95 shadow-sm backdrop-blur-md"
          : "bg-transparent"
      )}
    >
      <div className="container flex h-16 items-center justify-between">
        {/* ✅ Logo */}
        <Link href="/" className="-ml-2 flex items-center gap-2 md:-ml-4">
          <Image
            src="/images/logo.png"
            alt="Arcon Jobs Logo"
            width={230}
            height={230}
            priority
          />
        </Link>

        {/* ✅ Nav links (desktop) */}
        <nav className="hidden items-center gap-10 md:flex">
          <NavLink href="#services" label="Services" />
          <NavLink href="#about" label="About" />
          <NavLink href="#contact" label="Contact Us" />
        </nav>

        {/* ✅ Right buttons */}
        <div className="hidden items-center gap-3 md:flex">
          {/* login button */}
          <Link
            href="/login"
            className="flex items-center gap-2 rounded-full border border-[#811844]/30 bg-white/60 px-5 py-2 font-medium text-[#811844] shadow-[0_2px_10px_rgba(129,24,68,0.1)] backdrop-blur-md transition-all hover:shadow-[0_4px_15px_rgba(129,24,68,0.25)] hover:bg-[#811844]/10"
          >
            <LogIn size={18} className="text-[#811844]" />
            <span>Login</span>
          </Link>

          {/* get started */}
          <Link
            href="/register"
            className="rounded-full bg-[#811844] px-5 py-2 font-semibold text-white shadow-[0_3px_15px_rgba(129,24,68,0.25)] transition hover:bg-[#561530]"
          >
            Get Started
          </Link>
        </div>

        {/* ✅ Mobile Toggle */}
        <button
          className="text-[#811844] md:hidden"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>

      {/* ✅ Mobile Dropdown */}
      {open && (
        <div className="border-t border-[#811844]/20 bg-white/95 backdrop-blur-sm md:hidden">
          <div className="container flex flex-col gap-5 py-5 text-center">
            <NavLink href="#services" label="Services" />
            <NavLink href="#about" label="About" />
            <NavLink href="#contact" label="Contact Us" />

            <Link
              href="/login"
              className="mx-auto flex w-10/12 items-center justify-center gap-2 rounded-full border border-[#811844]/30 bg-white/60 px-5 py-2 font-medium text-[#811844] shadow-[0_2px_10px_rgba(129,24,68,0.1)] hover:bg-[#811844]/10 transition-all"
            >
              <LogIn size={18} className="text-[#811844]" />
              <span>Login</span>
            </Link>

            <Link
              href="/register"
              className="mx-auto w-10/12 rounded-full bg-[#811844] px-5 py-2 font-semibold text-white shadow-[0_3px_15px_rgba(129,24,68,0.25)] transition hover:bg-[#561530]"
            >
              Get Started
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
