"use client";

import { ArrowRight } from "lucide-react";

interface CTASectionProps {
  onDaftarClick: () => void;
}

export function CTASection({ onDaftarClick }: CTASectionProps) {
  return (
    <section className="section-padding relative" aria-labelledby="cta-heading">
      <div className="mx-auto max-w-7xl container-padding">
        <div className="relative overflow-hidden rounded-3xl border border-emerald-500/20 bg-gradient-to-br from-emerald-500/10 via-[#0c0c0c] to-[#0c0c0c] p-8 sm:p-12 lg:p-16">
          <div
            className="absolute -top-20 -right-20 w-72 h-72 bg-emerald-500/20 rounded-full blur-3xl"
            aria-hidden="true"
          />
          <div
            className="absolute -bottom-20 -left-20 w-72 h-72 bg-emerald-600/10 rounded-full blur-3xl"
            aria-hidden="true"
          />
          <div className="relative mx-auto max-w-2xl text-center">
            <h2
              id="cta-heading"
              className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white text-balance"
            >
              Siap Bergabung dengan{" "}
              <span className="gradient-text">Sekolah Unggul Nusantara?</span>
            </h2>
            <p className="mt-4 text-base sm:text-lg text-zinc-300 leading-relaxed text-balance">
              Jangan lewatkan kesempatan menjadi bagian dari komunitas
              pembelajar yang inspiratif. Kuota terbatas untuk tahun ajaran ini.
            </p>
            <div className="mt-8">
              <button
                type="button"
                onClick={onDaftarClick}
                className="group inline-flex items-center justify-center gap-2 rounded-full bg-emerald-500 px-7 py-3.5 text-sm font-semibold text-black transition-all hover:bg-emerald-400 hover:shadow-[0_0_40px_rgba(16,185,129,0.4)] active:scale-95"
              >
                Daftar Sekarang
                <ArrowRight
                  className="h-4 w-4 transition-transform group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
