"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X, Phone } from "lucide-react";

const links = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/gallery", label: "Gallery" },
  { href: "/reviews", label: "Reviews" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-charcoal/95 backdrop-blur-sm border-b border-gold/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <Link href="/" className="flex flex-col">
            <span className="text-gold font-bold text-lg md:text-xl tracking-wide">
              Ink & Aesthetics
            </span>
            <span className="text-gold-light/70 text-xs tracking-widest uppercase">
              by Arti
            </span>
          </Link>

          {/* Desktop links */}
          <div className="hidden md:flex items-center gap-8">
            {links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className="text-white/80 hover:text-gold transition-colors text-sm tracking-wide uppercase"
              >
                {l.label}
              </Link>
            ))}
          </div>

          {/* CTA + mobile toggle */}
          <div className="flex items-center gap-3">
            <a
              href="tel:+17753971479"
              className="hidden sm:flex items-center gap-2 text-gold hover:text-gold-light transition-colors"
            >
              <Phone size={16} />
              <span className="text-sm">(775) 397-1479</span>
            </a>
            <Link
              href="/booking"
              className="hidden md:inline-block bg-gold hover:bg-gold-dark text-charcoal font-semibold px-5 py-2 rounded-full text-sm transition-colors"
            >
              Book Now
            </Link>
            <button
              onClick={() => setOpen(!open)}
              className="md:hidden text-white p-2"
              aria-label="Toggle menu"
            >
              {open ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden bg-charcoal border-t border-gold/20">
          <div className="px-4 py-4 space-y-3">
            {links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="block text-white/80 hover:text-gold transition-colors text-sm tracking-wide uppercase py-2"
              >
                {l.label}
              </Link>
            ))}
            <Link
              href="/booking"
              onClick={() => setOpen(false)}
              className="block text-center bg-gold hover:bg-gold-dark text-charcoal font-semibold px-5 py-3 rounded-full text-sm transition-colors mt-4"
            >
              Book Now
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
