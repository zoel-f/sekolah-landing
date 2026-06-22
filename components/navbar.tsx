"use client";

import { useState, useEffect } from "react";
import { Menu, X, GraduationCap } from "lucide-react";
import { cn } from "@/lib/utils";

const navLinks = [
  { href: "#tentang", label: "Tentang" },
  { href: "#kegiatan", label: "Kegiatan" },
  { href: "#fasilitas", label: "Fasilitas" },
  { href: "#kurikulum", label: "Kurikulum" },
  { href: "#guru", label: "Guru" },
  { href: "#testimoni", label: "Testimoni" },
  { href: "#faq", label: "FAQ" },
];

interface NavbarProps {
  onDaftarClick: () => void;
}

export function Navbar({ onDaftarClick }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-40 transition-all duration-300",
        scrolled
          ? "bg-[#0A0A0A]/80 backdrop-blur-xl border-b border-[#1F2937]"
          : "bg-transparent"
      )}
    >
      <nav
        className="mx-auto max-w-7xl container-padding flex h-16 items-center justify-between"
        aria-label="Main navigation"
      >
        <a
          href="#"
          className="flex items-center gap-2 text-white hover:text-emerald-400 transition-colors"
          aria-label="Sekolah Unggul Nusantara home"
        >
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-emerald-500/10 border border-emerald-500/30">
            <GraduationCap className="h-5 w-5 text-emerald-400" aria-hidden="true" />
          </div>
          <span className="text-base font-bold tracking-tight">
            Nusantara<span className="text-emerald-400">.</span>
          </span>
        </a>

        <ul className="hidden lg:flex items-center gap-1">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="px-3 py-2 text-sm font-medium text-zinc-300 hover:text-white transition-colors rounded-lg hover:bg-white/5"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onDaftarClick}
            className="hidden sm:inline-flex items-center justify-center rounded-full bg-emerald-500 px-5 py-2 text-sm font-semibold text-black transition-all hover:bg-emerald-400 hover:shadow-[0_0_20px_rgba(16,185,129,0.3)] active:scale-95"
            aria-label="Buka form pendaftaran"
          >
            Daftar
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            className="lg:hidden inline-flex items-center justify-center rounded-lg p-2 text-white hover:bg-white/5 transition-colors"
            aria-label={mobileOpen ? "Tutup menu" : "Buka menu"}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </nav>

      {mobileOpen && (
        <div className="lg:hidden border-t border-[#1F2937] bg-[#0A0A0A]/95 backdrop-blur-xl">
          <ul className="container-padding py-4 space-y-1">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="block px-3 py-2.5 text-sm font-medium text-zinc-300 hover:text-white hover:bg-white/5 rounded-lg transition-colors"
                >
                  {link.label}
                </a>
              </li>
            ))}
            <li className="pt-2">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onDaftarClick();
                }}
                className="w-full rounded-full bg-emerald-500 px-5 py-2.5 text-sm font-semibold text-black transition-all hover:bg-emerald-400 active:scale-95"
              >
                Daftar Sekarang
              </button>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
