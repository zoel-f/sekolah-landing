"use client";

import { SectionHeading } from "./section-heading";
import { testimoni } from "@/lib/data";
import { Quote } from "lucide-react";

export function TestimoniSection() {
  return (
    <section
      id="testimoni"
      className="section-padding relative bg-[#0c0c0c]"
      aria-labelledby="testimoni-heading"
    >
      <div className="mx-auto max-w-7xl container-padding">
        <SectionHeading
          eyebrow="Testimoni"
          title="Apa Kata Alumni Kami"
          description="Cerita dari alumni yang telah sukses setelah lulus dari sekolah kami. Mereka adalah bukti kualitas pendidikan kami."
        />

        <div className="mt-14 grid md:grid-cols-3 gap-5">
          {testimoni.map((item) => (
            <figure
              key={item.nama}
              className="group relative rounded-2xl border border-[#1F2937] bg-[#111111] p-6 transition-all hover:border-emerald-500/40 hover:shadow-[0_0_25px_rgba(16,185,129,0.1)]"
            >
              <Quote
                className="absolute top-5 right-5 h-8 w-8 text-emerald-500/20 group-hover:text-emerald-500/40 transition-colors"
                aria-hidden="true"
              />
              <blockquote className="text-sm text-zinc-300 leading-relaxed">
                &ldquo;{item.quotes}&rdquo;
              </blockquote>
              <figcaption className="mt-6 flex items-center gap-3">
                <div className="h-11 w-11 overflow-hidden rounded-full border border-emerald-500/30 bg-[#0A0A0A]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={item.avatar}
                    alt={`Foto ${item.nama}`}
                    width={44}
                    height={44}
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div>
                  <div className="text-sm font-semibold text-white">
                    {item.nama}
                  </div>
                  <div className="text-xs text-zinc-500">Alumni {item.tahun}</div>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
