"use client";

import { SectionHeading } from "./section-heading";
import { kegiatan } from "@/lib/data";

export function KegiatanSection() {
  return (
    <section
      id="kegiatan"
      className="section-padding relative bg-[#0c0c0c]"
      aria-labelledby="kegiatan-heading"
    >
      <div className="mx-auto max-w-7xl container-padding">
        <SectionHeading
          eyebrow="Kegiatan"
          title="Beragam Kegiatan untuk Pengembangan Holistik"
          description="Tidak hanya akademis, kami juga mendorong siswa untuk aktif dalam berbagai kegiatan yang membangun karakter dan soft skills."
        />

        <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {kegiatan.map((item) => {
            const Icon = item.icon;
            return (
              <article
                key={item.title}
                className="group relative overflow-hidden rounded-2xl border border-[#1F2937] bg-[#111111] p-6 transition-all hover:border-emerald-500/40 hover:shadow-[0_0_30px_rgba(16,185,129,0.1)] hover:-translate-y-1"
              >
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${item.color} opacity-0 group-hover:opacity-100 transition-opacity`}
                  aria-hidden="true"
                />
                <div className="relative">
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-500/10 border border-emerald-500/20 group-hover:bg-emerald-500/20 transition-colors">
                    <Icon className="h-6 w-6 text-emerald-400" aria-hidden="true" />
                  </div>
                  <h3 className="mt-5 text-lg font-semibold text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm text-zinc-400 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
