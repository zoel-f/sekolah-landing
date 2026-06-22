"use client";

import { SectionHeading } from "./section-heading";
import { kurikulum } from "@/lib/data";
import { Check } from "lucide-react";

export function KurikulumSection() {
  return (
    <section
      id="kurikulum"
      className="section-padding relative bg-[#0c0c0c]"
      aria-labelledby="kurikulum-heading"
    >
      <div className="mx-auto max-w-7xl container-padding">
        <SectionHeading
          eyebrow="Kurikulum"
          title="Kurikulum Terpadu untuk Pembelajaran Mendalam"
          description="Menggabungkan kurikulum nasional dengan muatan lokal dan pengembangan diri untuk pendidikan yang komprehensif."
        />

        <div className="mt-14 grid lg:grid-cols-3 gap-6">
          {kurikulum.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="group rounded-2xl border border-[#1F2937] bg-[#111111] p-6 transition-all hover:border-emerald-500/40 hover:shadow-[0_0_30px_rgba(16,185,129,0.1)] flex flex-col"
              >
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-500/10 border border-emerald-500/20 group-hover:bg-emerald-500/20 transition-colors">
                  <Icon className="h-6 w-6 text-emerald-400" aria-hidden="true" />
                </div>
                <h3 className="mt-5 text-lg font-semibold text-white">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm text-zinc-400 leading-relaxed">
                  {item.description}
                </p>
                <ul className="mt-5 space-y-2.5 flex-1">
                  {item.details.map((detail) => (
                    <li
                      key={detail}
                      className="flex items-start gap-2.5 text-sm text-zinc-300"
                    >
                      <Check
                        className="h-4 w-4 text-emerald-400 flex-shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{detail}</span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
