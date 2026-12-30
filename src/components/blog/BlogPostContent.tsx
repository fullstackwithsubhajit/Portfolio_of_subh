import { AlertTriangle, Info, Lightbulb, ShieldAlert } from "lucide-react";
import type {
  BlogAccent,
  BlogBlock,
  BlogPost,
  InlineSegment,
} from "@/data/posts";
import CodeBlock from "./CodeBlock";

const ACCENT_MAP: Record<
  BlogAccent,
  {
    dot: string;
    text: string;
    corner: string;
    badge: string;
    borderHover: string;
  }
> = {
  emerald: {
    dot: "bg-[#22c55e]",
    text: "text-[#4ade80]",
    corner: "border-[#22c55e]",
    badge: "border-[#22c55e]/25 bg-[#22c55e]/10 text-[#4ade80]",
    borderHover: "hover:border-[#22c55e]/35",
  },
  diamond: {
    dot: "bg-[#38bdf8]",
    text: "text-[#38bdf8]",
    corner: "border-[#38bdf8]",
    badge: "border-[#38bdf8]/25 bg-[#38bdf8]/10 text-[#7dd3fc]",
    borderHover: "hover:border-[#38bdf8]/35",
  },
  redstone: {
    dot: "bg-[#ef4444]",
    text: "text-[#f87171]",
    corner: "border-[#ef4444]",
    badge: "border-[#ef4444]/25 bg-[#ef4444]/10 text-[#fca5a5]",
    borderHover: "hover:border-[#ef4444]/35",
  },
};

function isSafeHref(href: string): boolean {
  return (
    href.startsWith("https://") ||
    href.startsWith("http://") ||
    href.startsWith("/") ||
    href.startsWith("#")
  );
}

function renderInline(segments: InlineSegment[]) {
  return segments.map((seg, idx) => {
    switch (seg.type) {
      case "code":
        return (
          <code
            key={idx}
            className="rounded-sm border border-white/[0.1] bg-[#080a0f]/90 px-1.5 py-0.5 font-mono text-[0.86em] text-[#7dd3fc]"
          >
            {seg.value}
          </code>
        );
      case "strong":
        return (
          <strong key={idx} className="font-semibold text-[#f1f5f9]">
            {seg.value}
          </strong>
        );
      case "em":
        return (
          <em key={idx} className="italic text-[#e2e8f0]">
            {seg.value}
          </em>
        );
      case "link":
        if (seg.href && isSafeHref(seg.href)) {
          const isExternal =
            seg.href.startsWith("https://") || seg.href.startsWith("http://");
          return (
            <a
              key={idx}
              href={seg.href}
              target={isExternal ? "_blank" : undefined}
              rel={isExternal ? "noopener noreferrer" : undefined}
              className="text-[#38bdf8] underline decoration-[#38bdf8]/40 underline-offset-4 transition-colors hover:text-[#7dd3fc]"
            >
              {seg.value}
            </a>
          );
        }
        return <span key={idx}>{seg.value}</span>;
      case "text":
      default:
        return <span key={idx}>{seg.value}</span>;
    }
  });
}

function CalloutBlock({
  block,
}: {
  block: Extract<BlogBlock, { type: "callout" }>;
}) {
  const styles = {
    danger: {
      wrapper: "border-[#ef4444]/30 bg-[#ef4444]/[0.06]",
      corner: "border-[#ef4444]",
      title: "text-[#fca5a5]",
      bullet: "bg-[#ef4444]",
      Icon: ShieldAlert,
    },
    warning: {
      wrapper: "border-amber-400/30 bg-amber-400/[0.06]",
      corner: "border-amber-400",
      title: "text-amber-300",
      bullet: "bg-amber-400",
      Icon: AlertTriangle,
    },
    tip: {
      wrapper: "border-[#22c55e]/30 bg-[#22c55e]/[0.06]",
      corner: "border-[#22c55e]",
      title: "text-[#4ade80]",
      bullet: "bg-[#22c55e]",
      Icon: Lightbulb,
    },
    info: {
      wrapper: "border-[#38bdf8]/30 bg-[#38bdf8]/[0.06]",
      corner: "border-[#38bdf8]",
      title: "text-[#7dd3fc]",
      bullet: "bg-[#38bdf8]",
      Icon: Info,
    },
  }[block.variant];

  const Icon = styles.Icon;

  return (
    <div
      className={`relative my-6 rounded-sm border p-5 backdrop-blur-sm sm:p-6 ${styles.wrapper}`}
    >
      <span
        aria-hidden="true"
        className={`voxel-corner left-0 top-0 border-l-2 border-t-2 ${styles.corner}`}
      />
      <span
        aria-hidden="true"
        className={`voxel-corner bottom-0 right-0 border-b-2 border-r-2 ${styles.corner}`}
      />

      <div className={`flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider ${styles.title}`}>
        <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
        <span>{block.title}</span>
      </div>

      {block.segments && (
        <p className="mt-3 text-sm leading-relaxed text-[#cbd5e1] sm:text-[15px]">
          {renderInline(block.segments)}
        </p>
      )}

      {block.items && (
        <ul className="mt-4 space-y-3.5 text-sm leading-relaxed text-[#cbd5e1] sm:text-[15px]">
          {block.items.map((item, idx) => (
            <li key={idx} className="flex items-start gap-3">
              <span
                aria-hidden="true"
                className={`mt-2 h-1.5 w-1.5 shrink-0 ${styles.bullet}`}
              />
              <span>
                <strong className="font-semibold text-[#f1f5f9]">
                  {item.lead}
                </strong>
                {renderInline(item.body)}
              </span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

function renderBlock(block: BlogBlock, key: string) {
  switch (block.type) {
    case "subheading": {
      const subAccent = ACCENT_MAP[block.accent ?? "diamond"];
      return (
        <h3
          key={key}
          className="mt-8 mb-3 flex items-center gap-2.5 font-display text-xl font-bold tracking-tight text-[#f1f5f9] sm:text-2xl"
        >
          <span
            aria-hidden="true"
            className={`inline-block h-1.5 w-1.5 shrink-0 ${subAccent.dot}`}
          />
          <span>{block.text}</span>
        </h3>
      );
    }

    case "paragraph":
      return (
        <p
          key={key}
          className="my-4 text-[15px] leading-[1.75] text-[#cbd5e1] sm:text-base"
        >
          {renderInline(block.segments)}
        </p>
      );

    case "list":
      return (
        <ul
          key={key}
          className="my-4 space-y-2.5 pl-1 text-[15px] leading-relaxed text-[#cbd5e1]"
        >
          {block.items.map((item, idx) => (
            <li key={idx} className="flex items-start gap-3">
              <span
                aria-hidden="true"
                className="mt-2.5 h-1.5 w-1.5 shrink-0 bg-[#38bdf8]"
              />
              <span>{renderInline(item)}</span>
            </li>
          ))}
        </ul>
      );

    case "risk-list":
      return (
        <div key={key} className="my-6 space-y-4">
          {block.items.map((risk) => {
            const accent = ACCENT_MAP[risk.accent];
            return (
              <div
                key={risk.number}
                className={`voxel-panel group relative rounded-sm p-5 transition-colors duration-200 sm:p-6 ${accent.borderHover}`}
              >
                <span
                  aria-hidden="true"
                  className={`voxel-corner left-0 top-0 border-l-2 border-t-2 ${accent.corner}`}
                />
                <span
                  aria-hidden="true"
                  className={`voxel-corner bottom-0 right-0 border-b-2 border-r-2 ${accent.corner}`}
                />

                <div className="flex flex-wrap items-start justify-between gap-2.5">
                  <h3 className="flex items-baseline gap-2.5 font-display text-xl font-bold tracking-tight text-[#f1f5f9] sm:text-2xl">
                    <span className={`font-mono text-xs ${accent.text}`}>
                      {risk.number}
                    </span>
                    <span>{risk.title}</span>
                  </h3>

                  <span
                    className={`rounded-sm border px-2 py-0.5 font-mono text-[11px] ${accent.badge}`}
                  >
                    {risk.headerBadge}
                  </span>
                </div>

                <p className="mt-3 text-sm leading-[1.7] text-[#cbd5e1] sm:text-[15px]">
                  {renderInline(risk.summary)}
                </p>

                {risk.bullets && (
                  <ul className="mt-3.5 space-y-2 border-t border-white/[0.07] pt-3.5 text-sm leading-relaxed text-[#cbd5e1]">
                    {risk.bullets.map((bullet, idx) => (
                      <li key={idx} className="flex items-start gap-2.5">
                        <span
                          aria-hidden="true"
                          className={`mt-2 h-1.5 w-1.5 shrink-0 ${accent.dot}`}
                        />
                        <span>{renderInline(bullet)}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            );
          })}
        </div>
      );

    case "callout":
      return <CalloutBlock key={key} block={block} />;

    case "code":
      return (
        <CodeBlock
          key={key}
          code={block.code}
          language={block.language}
          filename={block.filename}
          label={block.label}
          tone={block.tone}
        />
      );
  }
}

export default function BlogPostContent({ post }: { post: BlogPost }) {
  return (
    <div className="min-w-0">
      {/* Intro */}
      <div className="space-y-4">
        {post.intro.map((para, idx) => (
          <p
            key={idx}
            className="text-base leading-[1.8] text-[#cbd5e1] sm:text-[17px]"
          >
            {renderInline(para)}
          </p>
        ))}
      </div>

      {/* Sections */}
      <div className="mt-10 space-y-12">
        {post.sections.map((section) => {
          const accent = ACCENT_MAP[section.accent ?? post.accent];
          return (
            <section
              key={section.id}
              id={section.id}
              className="scroll-mt-24 border-t border-white/[0.08] pt-9"
            >
              <p className={`flex items-center gap-2 font-mono text-xs ${accent.text}`}>
                <span
                  className={`inline-block h-1.5 w-1.5 ${accent.dot}`}
                  aria-hidden="true"
                />
                <span>Section {section.index}</span>
              </p>
              <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-[#f1f5f9] sm:text-3xl">
                {section.heading}
              </h2>

              <div className="mt-4">
                {section.blocks.map((block, blockIdx) =>
                  renderBlock(block, `${section.id}-${blockIdx}`)
                )}
              </div>
            </section>
          );
        })}
      </div>

      {/* Optional Takeaway */}
      {post.takeaway && (
        <div className="voxel-panel mt-12 rounded-sm p-6">
          <span
            aria-hidden="true"
            className="voxel-corner left-0 top-0 border-l-2 border-t-2 border-[#22c55e]"
          />
          <span
            aria-hidden="true"
            className="voxel-corner right-0 top-0 border-r-2 border-t-2 border-[#38bdf8]"
          />
          <p className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-[#4ade80]">
            <span className="inline-block h-1.5 w-1.5 bg-[#22c55e]" aria-hidden="true" />
            <span>{post.takeaway.title}</span>
          </p>
          <p className="mt-3 text-sm leading-relaxed text-[#cbd5e1] sm:text-[15px]">
            {renderInline(post.takeaway.segments)}
          </p>
        </div>
      )}
    </div>
  );
}
