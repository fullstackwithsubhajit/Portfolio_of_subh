import { STACK_GROUPS } from "@/data/portfolio";

const ACCENT_STYLES = {
  diamond: {
    dot: "bg-[#38bdf8]",
    tagHover: "hover:border-[#38bdf8]/45 hover:text-[#f1f5f9]",
    border: "border-[#38bdf8]",
    indexText: "text-[#38bdf8]",
  },
  emerald: {
    dot: "bg-[#22c55e]",
    tagHover: "hover:border-[#22c55e]/45 hover:text-[#f1f5f9]",
    border: "border-[#22c55e]",
    indexText: "text-[#22c55e]",
  },
  redstone: {
    dot: "bg-[#ef4444]",
    tagHover: "hover:border-[#ef4444]/45 hover:text-[#f1f5f9]",
    border: "border-[#ef4444]",
    indexText: "text-[#f87171]",
  },
};

export default function StackSection() {
  return (
    <section
      id="stack"
      className="relative scroll-mt-20 border-t border-white/[0.06] px-6 py-24 sm:px-8 lg:py-28"
    >
      <div className="relative z-10 mx-auto max-w-6xl">
        <div data-reveal="up" className="max-w-xl">
          <p className="flex items-center gap-2 font-mono text-xs text-[#38bdf8]">
            <span className="inline-block h-1.5 w-1.5 bg-[#38bdf8]" aria-hidden="true" />
            <span>02 / Inventory &amp; stack</span>
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#f1f5f9] sm:text-5xl">
            Tools I craft and ship with.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#94a3b8]">
            Frontend interfaces in Next.js, backends with Node.js &amp; Express.js, MongoDB &amp;
            Firebase databases, Clerk auth, and C++ fundamentals.
          </p>
        </div>

        <div data-stagger-group className="mt-12 grid gap-5 md:grid-cols-3">
          {STACK_GROUPS.map((group) => {
            const accent = ACCENT_STYLES[group.accent];
            return (
              <article
                key={group.index}
                data-stagger-item
                className="voxel-panel group flex flex-col rounded-sm p-6 transition-colors duration-200 hover:border-white/[0.18]"
              >
                <span
                  aria-hidden="true"
                  className={`voxel-corner left-0 top-0 border-l-2 border-t-2 ${accent.border}`}
                />
                <span
                  aria-hidden="true"
                  className={`voxel-corner bottom-0 right-0 border-b-2 border-r-2 ${accent.border}`}
                />

                <div className="flex items-center justify-between">
                  <span className={`font-mono text-xs ${accent.indexText}`}>
                    {group.index}
                  </span>
                  <span className={`h-2 w-2 ${accent.dot}`} aria-hidden="true" />
                </div>

                <h3 className="mt-3 font-display text-2xl font-semibold text-[#f1f5f9]">
                  {group.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#94a3b8]">
                  {group.description}
                </p>

                <ul className="mt-6 flex flex-wrap gap-2 border-t border-white/[0.08] pt-5">
                  {group.items.map((skill) => (
                    <li
                      key={skill}
                      className={`rounded-sm border border-white/[0.1] bg-[#0b0d12]/80 px-2.5 py-1 font-mono text-xs text-[#cbd5e1] transition-colors duration-150 ${accent.tagHover}`}
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
