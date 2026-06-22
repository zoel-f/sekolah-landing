"use client";

import { useState, useId } from "react";
import { SectionHeading } from "./section-heading";
import { faqs } from "@/lib/data";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

export function FAQSection() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);
  const baseId = useId();

  return (
    <section
      id="faq"
      className="section-padding relative"
      aria-labelledby="faq-heading"
    >
      <div className="mx-auto max-w-7xl container-padding">
        <SectionHeading
          eyebrow="FAQ"
          title="Pertanyaan yang Sering Diajukan"
          description="Temukan jawaban atas pertanyaan umum tentang pendaftaran, program, dan kehidupan sekolah kami."
        />

        <div className="mt-12 mx-auto max-w-3xl space-y-3">
          {faqs.map((faq, idx) => {
            const isOpen = openIdx === idx;
            const questionId = `${baseId}-q-${idx}`;
            const answerId = `${baseId}-a-${idx}`;
            return (
              <div
                key={faq.question}
                className={cn(
                  "rounded-xl border bg-[#111111] transition-colors",
                  isOpen
                    ? "border-emerald-500/40"
                    : "border-[#1F2937] hover:border-[#2a3540]"
                )}
              >
                <h3>
                  <button
                    type="button"
                    onClick={() => setOpenIdx(isOpen ? null : idx)}
                    className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left"
                    aria-expanded={isOpen}
                    aria-controls={answerId}
                    id={questionId}
                  >
                    <span className="text-sm sm:text-base font-medium text-white">
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={cn(
                        "h-5 w-5 text-zinc-400 flex-shrink-0 transition-transform duration-200",
                        isOpen && "rotate-180 text-emerald-400"
                      )}
                      aria-hidden="true"
                    />
                  </button>
                </h3>
                <div
                  id={answerId}
                  role="region"
                  aria-labelledby={questionId}
                  className={cn(
                    "grid transition-all duration-200",
                    isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                  )}
                >
                  <div className="overflow-hidden">
                    <p className="px-5 pb-4 text-sm text-zinc-400 leading-relaxed">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
