"use client";

import { SectionHeading } from "./section-heading";
import { stats } from "@/lib/data";
import { Award, BookOpen, Globe2, Sparkles } from "lucide-react";

const features = [
  {
    icon: Award,
    title: "Akreditasi A",
    description: "Terakreditasi A dari BAN-S/M dengan standar nasional pendidikan tertinggi.",
  },
  {
    icon: BookOpen,
    title: "Kurikulum Modern",
    description: "Mengadopsi Kurikulum Merdeka dengan sentuhan Cambridge untuk pelajaran bahasa.",
  },
  {
    icon: Globe2,
    title: "Standar Global",
    description: "Mempersiapkan siswa untuk bersaing di kancah internasional dengan program bilingual.",
  },
  {
    icon: Sparkles,
    title: "25+ Ekstrakurikuler",
    description: "Beragam pilihan kegiatan pengembangan diri untuk mengasah bakat dan minat siswa.",
  },
];

export function TentangSection() {
  return (
    <section
      id="tentang"
      className="section-padding relative"
      aria-labelledby="tentang-heading"
    >
      <div className="mx-auto max-w-7xl container-padding">
        <SectionHeading
          eyebrow="Tentang Sekolah"
          title="Membangun Masa Depan, Satu Generasi Sekaligus"
          description="Berdiri sejak 1995, kami berkomitmen memberikan pendidikan terbaik yang memadukan kecerdasan akademik, karakter, dan keterampilan abad ke-21."
        />

        <div className="mt-16 grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left: paragraphs + stats */}
          <div className="space-y-5 text-zinc-300 leading-relaxed">
            <p>
              <strong className="text-white">Sekolah Unggul Nusantara</strong>{" "}
              adalah institusi pendidikan menengah atas yang berlokasi di jantung
              kota, berdiri sejak tahun 1995. Kami memiliki visi menjadi sekolah
              unggulan yang menghasilkan lulusan berkarakter, kompeten, dan
              berwawasan global.
            </p>
            <p>
              Dengan motto <em className="text-emerald-300">&ldquo;Disiplin, Kreatif, Berprestasi&rdquo;</em>,
              kami mengintegrasikan kurikulum nasional dengan program-program
              internasional seperti Cambridge English dan pertukaran pelajar.
            </p>
            <p>
              Fasilitas kami dirancang untuk mendukung proses belajar mengajar
              yang optimal: laboratorium modern, perpustakaan digital, lapangan
              olahraga standar nasional, dan ruang kreatif yang inspiratif.
            </p>
            <p>
              Lebih dari sekadar akademis, kami membentuk karakter siswa
              melalui program kepemimpinan, kegiatan sosial, dan pengembangan
              soft skills yang berkelanjutan.
            </p>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-6">
              {stats.map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-xl border border-[#1F2937] bg-[#111111] p-4 text-center"
                >
                  <div className="text-2xl font-bold text-emerald-400">
                    {stat.value}
                  </div>
                  <div className="mt-1 text-xs text-zinc-400">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: feature grid */}
          <div className="grid sm:grid-cols-2 gap-4">
            {features.map((feature) => {
              const Icon = feature.icon;
              return (
                <div
                  key={feature.title}
                  className="group rounded-2xl border border-[#1F2937] bg-[#111111] p-6 transition-all hover:border-emerald-500/40 hover:shadow-[0_0_30px_rgba(16,185,129,0.1)] hover:-translate-y-1"
                >
                  <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-500/10 border border-emerald-500/20 group-hover:bg-emerald-500/20 transition-colors">
                    <Icon className="h-5 w-5 text-emerald-400" aria-hidden="true" />
                  </div>
                  <h3 className="mt-4 text-base font-semibold text-white">
                    {feature.title}
                  </h3>
                  <p className="mt-2 text-sm text-zinc-400 leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
