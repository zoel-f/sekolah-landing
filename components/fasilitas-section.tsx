"use client";

import { SectionHeading } from "./section-heading";
import { fasilitas } from "@/lib/data";

export function FasilitasSection() {
  return (
    <section
      id="fasilitas"
      className="section-padding relative"
      aria-labelledby="fasilitas-heading"
    >
      <div className="mx-auto max-w-7xl container-padding">
        <SectionHeading
          eyebrow="Fasilitas"
          title="Fasilitas Modern untuk Mendukung Proses Belajar"
          description="Kami menyediakan fasilitas terbaik yang dirancang untuk menciptakan pengalaman belajar yang nyaman, aman, dan inspiratif."
        />

        <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {fasilitas.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="group rounded-2xl border border-[#1F2937] bg-[#111111] p-5 transition-all hover:border-emerald-500/40 hover:shadow-[0_0_25px_rgba(16,185,129,0.1)] hover:-translate-y-1"
              >
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-500/10 border border-emerald-500/20 group-hover:bg-emerald-500/20 transition-colors">
                  <Icon className="h-5 w-5 text-emerald-400" aria-hidden="true" />
                </div>
                <h3 className="mt-4 text-base font-semibold text-white">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm text-zinc-400 leading-relaxed">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
