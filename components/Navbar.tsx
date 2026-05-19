"use client";

import { useState } from "react";
import Image from "next/image";

const WA_NUMBER = "5492345404999";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const links = [
    { href: "#nosotros", label: "Nosotros" },
    { href: "#servicios", label: "Servicios" },
    { href: "#galeria", label: "Galería" },
    { href: "#contacto", label: "Contacto" },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-black/95 backdrop-blur-md border-b border-white/5">
      {/* Mobile bottom gradient accent */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-red-600 via-white/10 to-green-500 md:hidden pointer-events-none" />

      <div className="w-full px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between py-3">
          <a href="#">
            <Image
              src="/images/logo-rana-transparent.png"
              alt="La Rana Racing"
              width={160}
              height={56}
              className="object-contain"
              priority
            />
          </a>

          {/* Desktop */}
          <div className="hidden md:flex items-center gap-8">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="text-gray-300 hover:text-white transition-colors text-sm font-semibold uppercase tracking-widest"
                style={{ fontFamily: "var(--font-rajdhani)" }}
              >
                {l.label}
              </a>
            ))}
            <a
              href={`https://wa.me/${WA_NUMBER}`}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-red-600 hover:bg-red-500 text-white font-bold px-5 py-2 text-sm uppercase tracking-widest transition-all hover:shadow-lg hover:shadow-red-600/30"
              style={{ fontFamily: "var(--font-orbitron)" }}
            >
              Contactar
            </a>
          </div>

          {/* Mobile toggle */}
          <button
            className="md:hidden text-white p-2"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Menu"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {menuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile menu */}
        {menuOpen && (
          <div className="md:hidden bg-black/98 backdrop-blur-md border-t border-white/10 pb-4">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="block px-4 py-3 text-gray-300 hover:text-white font-semibold uppercase tracking-widest text-sm border-b border-white/5"
                onClick={() => setMenuOpen(false)}
              >
                {l.label}
              </a>
            ))}
            <a
              href={`https://wa.me/${WA_NUMBER}`}
              target="_blank"
              rel="noopener noreferrer"
              className="block mx-4 mt-4 bg-red-600 hover:bg-red-500 text-white font-bold px-5 py-3 text-sm uppercase tracking-widest text-center"
              style={{ fontFamily: "var(--font-orbitron)" }}
            >
              Contactar
            </a>
          </div>
        )}
      </div>
    </nav>
  );
}
