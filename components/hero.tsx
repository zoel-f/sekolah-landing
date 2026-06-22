"use client";

import { ArrowRight, Sparkles, ChevronDown } from "lucide-react";

interface HeroProps {
  onDaftarClick: () => void;
}

export function Hero({ onDaftarClick }: HeroProps) {
  return (
    <section
      className="relative overflow-hidden pt-32 pb-20 sm:pt-40 sm:pb-28"
      aria-label="Hero"
    >
      {/* Background grid + gradient */}
      <div className="absolute inset-0 bg-grid mask-fade-b opacity-50" aria-hidden="true" />
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-emerald-500/10 rounded-full blur-3xl"
        aria-hidden="true"
      />
      <div
        className="absolute top-1/4 right-0 w-[400px] h-[400px] bg-emerald-600/5 rounded-full blur-3xl"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl container-padding">
        <div className="mx-auto max-w-4xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/5 px-3 py-1.5 text-xs font-medium text-emerald-300 animate-fade-in">
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            Pendaftaran Siswa Baru 2026/2027 Telah Dibuka
          </div>

          <h1 className="mt-6 text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold tracking-tight text-balance leading-[1.05] animate-fade-in-up">
            Membentuk Generasi{" "}
            <span className="gradient-text">Unggul</span>,
            <br className="hidden sm:block" />
            Berkarakter, dan{" "}
            <span className="gradient-text">Berwawasan Global</span>
          </h1>

          <p
            className="mt-6 mx-auto max-w-2xl text-base sm:text-lg text-zinc-400 leading-relaxed text-balance animate-fade-in-up"
            style={{ animationDelay: "0.1s" }}
          >
            Pendidikan berkualitas dengan fasilitas modern dan guru berpengalaman.
            Wujudkan potensi terbaikmu di lingkungan belajar yang inspiratif.
          </p>

          <div
            className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-3 animate-fade-in-up"
            style={{ animationDelay: "0.2s" }}
          >
            <button
              type="button"
              onClick={onDaftarClick}
              className="group w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-emerald-500 px-7 py-3.5 text-sm font-semibold text-black transition-all hover:bg-emerald-400 hover:shadow-[0_0_40px_rgba(16,185,129,0.4)] active:scale-95"
            >
              Daftar Sekarang
              <ArrowRight
                className="h-4 w-4 transition-transform group-hover:translate-x-1"
                aria-hidden="true"
              />
            </button>

            <a
              href="#tentang"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full border border-white/10 bg-white/5 px-7 py-3.5 text-sm font-semibold text-white transition-all hover:border-white/20 hover:bg-white/10 active:scale-95"
            >
              Pelajari Lebih Lanjut
            </a>
          </div>

          {/* Stats inline */}
          <div
            className="mt-16 grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6 animate-fade-in-up"
            style={{ animationDelay: "0.3s" }}
          >
            {[
              { value: "1500+", label: "Siswa Aktif" },
              { value: "75+", label: "Guru & Staff" },
              { value: "25+", label: "Ekstrakurikuler" },
              { value: "A", label: "Akreditasi" },
            ].map((stat) => (
              <div
                key={stat.label}
                className="rounded-2xl border border-[#1F2937] bg-[#111111]/60 backdrop-blur-sm p-4 sm:p-5"
              >
                <div className="text-2xl sm:text-3xl font-bold text-white">
                  {stat.value}
                </div>
                <div className="mt-1 text-xs sm:text-sm text-zinc-400">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Scroll indicator */}
        <div
          className="mt-12 flex justify-center animate-fade-in"
          style={{ animationDelay: "0.5s" }}
        >
          <a
            href="#tentang"
            className="inline-flex flex-col items-center gap-1 text-xs text-zinc-500 hover:text-emerald-400 transition-colors"
            aria-label="Scroll ke bawah"
          >
            <span>Scroll</span>
            <ChevronDown className="h-4 w-4 animate-bounce" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
