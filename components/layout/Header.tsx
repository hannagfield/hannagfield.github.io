"use client";

import Link from "next/link";
import { useState, useRef } from "react";

const workLinks = [
  { href: "/work/painting", label: "Painting" },
  { href: "/work/paper-making", label: "Paper Making" },
  { href: "/work/printmaking", label: "Printmaking" },
];

const navLinks = [
  { href: "/teaching", label: "Teaching" },
  { href: "/shop", label: "Shop" },
  { href: "/writing", label: "Writing" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export default function Header() {
  const [workOpen, setWorkOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  return (
    <header className="sticky top-0 z-50 bg-cream border-b border-sand">
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo / name */}
        <Link
          href="/"
          className="font-display text-xl tracking-wide text-bark hover:text-terracotta transition-colors"
        >
          Hanna-Mae Greenfield
        </Link>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-8 text-sm tracking-wide">
          {/* Work dropdown */}
          <div
            className="relative py-4 -my-4 px-2 -mx-2"
            onMouseEnter={() => {
              if (closeTimer.current) clearTimeout(closeTimer.current);
              setWorkOpen(true);
            }}
            onMouseLeave={() => {
              closeTimer.current = setTimeout(() => setWorkOpen(false), 200);
            }}
          >
            <button
              className="flex items-center gap-1 text-bark hover:text-terracotta transition-colors"
              aria-expanded={workOpen}
            >
              Work
              <svg
                className={`w-3 h-3 transition-transform ${workOpen ? "rotate-180" : ""}`}
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M19 9l-7 7-7-7"
                />
              </svg>
            </button>

            {workOpen && (
              <div className="absolute top-full left-0 mt-1 bg-cream border border-sand shadow-sm py-2 min-w-[160px]">
                {workLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="block px-4 py-2 text-bark hover:text-terracotta hover:bg-sand transition-colors"
                    onClick={() => setWorkOpen(false)}
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
            )}
          </div>

          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-bark hover:text-terracotta transition-colors"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Mobile hamburger */}
        <button
          className="md:hidden text-bark"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          {mobileOpen ? (
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          ) : (
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
            </svg>
          )}
        </button>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="md:hidden border-t border-sand bg-cream px-6 py-4 flex flex-col gap-4 text-sm tracking-wide">
          <p className="text-warm-gray uppercase text-xs tracking-widest">Work</p>
          {workLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="pl-3 text-bark hover:text-terracotta transition-colors"
              onClick={() => setMobileOpen(false)}
            >
              {link.label}
            </Link>
          ))}
          <hr className="border-sand" />
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-bark hover:text-terracotta transition-colors"
              onClick={() => setMobileOpen(false)}
            >
              {link.label}
            </Link>
          ))}
        </div>
      )}
    </header>
  );
}
