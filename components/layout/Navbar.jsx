'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Menu, X } from 'lucide-react';

export default function Navbar({ activeSection = 'inicio' }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-[#0A0D12]/90 backdrop-blur-md border-b border-[#1F2A3D]/70 transition-all">
      <div className="max-w-6xl mx-auto px-6 h-[72px] flex items-center justify-between">
        {/* Logo */}
        <Link
          href="/#inicio"
          className="flex items-center gap-2 group transition-transform"
          aria-label="Roberto Munizaga - Inicio"
        >
          <div className="w-10 h-10 rounded-xl bg-[#0E1624] border border-[#1F2A3D] flex items-center justify-center p-1.5 group-hover:border-[#2EE6FF]/60 group-hover:shadow-[0_0_15px_rgba(46,230,255,0.25)] transition-all">
            <img
              src="/logo.svg"
              alt="Roberto Munizaga Logo"
              className="w-full h-full object-contain filter drop-shadow-[0_0_6px_rgba(255,255,255,0.2)] group-hover:drop-shadow-[0_0_10px_rgba(46,230,255,0.6)] transition-all"
            />
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          <Link
            href="/#inicio"
            className="text-sm font-medium transition-colors hover:text-white py-1 text-[#CBD5E1]"
          >
            Inicio
          </Link>
          <Link
            href="/#acerca"
            className="text-sm font-medium transition-colors hover:text-white py-1 text-[#CBD5E1]"
          >
            Acerca de
          </Link>
          <Link
            href="/#servicios"
            className="text-sm font-medium transition-colors hover:text-white py-1 text-[#CBD5E1]"
          >
            Servicios
          </Link>
          <Link
            href="/#proyectos"
            className="text-sm font-medium transition-colors hover:text-white py-1 text-[#CBD5E1]"
          >
            Proyectos
          </Link>
          <Link
            href="/#contacto"
            className="ml-3 border border-[#2EE6FF] text-[#2EE6FF] hover:bg-[#2EE6FF] hover:text-[#06080C] text-xs font-bold tracking-wider uppercase px-5 py-2 rounded-full transition-all duration-200 hover:shadow-[0_0_20px_rgba(46,230,255,0.35)]"
          >
            CONTACTO
          </Link>
        </nav>

        {/* Mobile menu trigger */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden text-white p-2"
          aria-label="Menú principal"
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile drop menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#0C111A] border-b border-[#1F2A3D] px-6 py-5 flex flex-col gap-4">
          <Link
            href="/#inicio"
            onClick={() => setMobileMenuOpen(false)}
            className="text-white font-medium py-1"
          >
            Inicio
          </Link>
          <Link
            href="/#acerca"
            onClick={() => setMobileMenuOpen(false)}
            className="text-[#CBD5E1] hover:text-white font-medium py-1"
          >
            Acerca de
          </Link>
          <Link
            href="/#servicios"
            onClick={() => setMobileMenuOpen(false)}
            className="text-[#CBD5E1] hover:text-white font-medium py-1"
          >
            Servicios
          </Link>
          <Link
            href="/#proyectos"
            onClick={() => setMobileMenuOpen(false)}
            className="text-[#CBD5E1] hover:text-white font-medium py-1"
          >
            Proyectos
          </Link>
          <Link
            href="/#contacto"
            onClick={() => setMobileMenuOpen(false)}
            className="inline-block text-center border border-[#2EE6FF] text-[#2EE6FF] text-xs font-bold tracking-wider uppercase py-2.5 rounded-full"
          >
            CONTACTO
          </Link>
        </div>
      )}
    </header>
  );
}
