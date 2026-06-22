"use client";

import { GraduationCap, MapPin, Phone, Mail, Instagram, Facebook, Youtube } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-[#1F2937] bg-[#0c0c0c]" aria-labelledby="footer-heading">
      <h2 id="footer-heading" className="sr-only">Footer</h2>
      <div className="mx-auto max-w-7xl container-padding py-12 sm:py-16">
        <div className="grid md:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="md:col-span-2">
            <a href="#" className="flex items-center gap-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-emerald-500/10 border border-emerald-500/30">
                <GraduationCap className="h-5 w-5 text-emerald-400" aria-hidden="true" />
              </div>
              <span className="text-base font-bold tracking-tight">
                Nusantara<span className="text-emerald-400">.</span>
              </span>
            </a>
            <p className="mt-4 max-w-md text-sm text-zinc-400 leading-relaxed">
              Sekolah Unggul Nusantara — membentuk generasi unggul, berkarakter,
              dan berwawasan global sejak 1995. Akreditasi A.
            </p>
            <div className="mt-6 flex items-center gap-3">
              {[
                { Icon: Instagram, label: "Instagram" },
                { Icon: Facebook, label: "Facebook" },
                { Icon: Youtube, label: "YouTube" },
              ].map(({ Icon, label }) => (
                <a
                  key={label}
                  href="#"
                  aria-label={label}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#1F2937] bg-[#111111] text-zinc-400 hover:text-emerald-400 hover:border-emerald-500/40 transition-colors"
                >
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-sm font-semibold text-white">Kontak</h3>
            <ul className="mt-4 space-y-3 text-sm text-zinc-400">
              <li className="flex items-start gap-2">
                <MapPin className="h-4 w-4 text-emerald-400 flex-shrink-0 mt-0.5" aria-hidden="true" />
                <span>Jl. Pendidikan No. 123, Jakarta Pusat 10110</span>
              </li>
              <li className="flex items-start gap-2">
                <Phone className="h-4 w-4 text-emerald-400 flex-shrink-0 mt-0.5" aria-hidden="true" />
                <a href="tel:+6221500123" className="hover:text-emerald-400 transition-colors">
                  (021) 500-123
                </a>
              </li>
              <li className="flex items-start gap-2">
                <Mail className="h-4 w-4 text-emerald-400 flex-shrink-0 mt-0.5" aria-hidden="true" />
                <a href="mailto:info@sekolah-nusantara.sch.id" className="hover:text-emerald-400 transition-colors">
                  info@sekolah-nusantara.sch.id
                </a>
              </li>
            </ul>
          </div>

          {/* Quick links */}
          <div>
            <h3 className="text-sm font-semibold text-white">Tautan Cepat</h3>
            <ul className="mt-4 space-y-3 text-sm text-zinc-400">
              <li>
                <a href="#tentang" className="hover:text-emerald-400 transition-colors">
                  Tentang Sekolah
                </a>
              </li>
              <li>
                <a href="#kurikulum" className="hover:text-emerald-400 transition-colors">
                  Kurikulum
                </a>
              </li>
              <li>
                <a href="#fasilitas" className="hover:text-emerald-400 transition-colors">
                  Fasilitas
                </a>
              </li>
              <li>
                <a href="#faq" className="hover:text-emerald-400 transition-colors">
                  FAQ
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-[#1F2937] flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-zinc-500">
            © 2026 Sekolah Unggul Nusantara. All rights reserved.
          </p>
          <p className="text-xs text-zinc-500">
            Made with <span className="text-emerald-400">♥</span> for better education
          </p>
        </div>
      </div>
    </footer>
  );
}
