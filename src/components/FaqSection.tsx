import { ChevronDown } from "lucide-react";
import { FREELANCE_FAQS } from "@/lib/seo";

export default function FaqSection() {
  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="relative scroll-mt-20 border-t border-white/[0.06] px-6 py-20 sm:px-8 lg:py-24"
    >
      <div className="relative z-10 mx-auto max-w-6xl">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div data-reveal="up" className="max-w-md">
            <p className="flex items-center gap-2 font-mono text-xs text-[#38bdf8]">
              <span
                className="inline-block h-1.5 w-1.5 bg-[#38bdf8]"
                aria-hidden="true"
              />
              <span>04 / Freelance &amp; FAQ</span>
            </p>
            <h2
              id="faq-heading"
              className="mt-3 font-display text-3xl font-bold tracking-tight text-[#f1f5f9] sm:text-4xl"
            >
              Working together.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#94a3b8]">
              Quick answers on freelance availability, stack, shipped work, and how to
              start a project.
            </p>
          </div>

          <div data-stagger-group className="space-y-3">
            {FREELANCE_FAQS.map((faq, idx) => (
              <details
                key={faq.question}
                data-stagger-item
                open={idx === 0}
                className="voxel-panel group rounded-sm"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 font-display text-lg font-semibold text-[#f1f5f9] transition-colors hover:text-[#4ade80] [&::-webkit-details-marker]:hidden">
                  <span>{faq.question}</span>
                  <ChevronDown
                    className="h-4 w-4 shrink-0 text-[#7c8ca3] transition-transform duration-200 group-open:rotate-180 group-open:text-[#22c55e]"
                    aria-hidden="true"
                  />
                </summary>
                <p className="border-t border-white/[0.07] px-5 pb-5 pt-3.5 text-sm leading-relaxed text-[#94a3b8]">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
