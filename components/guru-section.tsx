"use client";

import { SectionHeading } from "./section-heading";
import { guru } from "@/lib/data";

export function GuruSection() {
  return (
    <section
      id="guru"
      className="section-padding relative"
      aria-labelledby="guru-heading"
    >
      <div className="mx-auto max-w-7xl container-padding">
        <SectionHeading
          eyebrow="Guru & Staff"
          title="Tenaga Pendidik Profesional & Berpengalaman"
          description="Guru-guru kami adalah lulusan universitas terkemuka dengan pengalaman mengajar rata-rata 10+ tahun dan terus mengembangkan diri."
        />

        <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {guru.map((item) => (
            <article
              key={item.nama}
              className="group rounded-2xl border border-[#1F2937] bg-[#111111] p-6 transition-all hover:border-emerald-500/40 hover:shadow-[0_0_25px_rgba(16,185,129,0.1)] hover:-translate-y-1"
            >
              <div className="flex items-center gap-4">
                <div className="relative h-16 w-16 flex-shrink-0 overflow-hidden rounded-full border-2 border-emerald-500/30 bg-[#0A0A0A]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={item.avatar}
                    alt={`Foto ${item.nama}`}
                    width={64}
                    height={64}
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="min-w-0 flex-1">
                  <h3 className="text-base font-semibold text-white truncate">
                    {item.nama}
                  </h3>
                  <p className="text-sm text-emerald-400">{item.jabatan}</p>
                </div>
              </div>
              <p className="mt-4 text-sm text-zinc-400 leading-relaxed">
                {item.bio}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
