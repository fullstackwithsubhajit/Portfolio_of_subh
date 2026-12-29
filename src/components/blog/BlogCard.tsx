import Link from "next/link";
import { ArrowUpRight, Calendar, Clock } from "lucide-react";
import type { BlogAccent, BlogPost } from "@/data/posts";
import { estimateReadingTime } from "@/data/posts";

interface BlogCardProps {
  post: BlogPost;
}

const ACCENT_MAP: Record<
  BlogAccent,
  {
    dot: string;
    corner: string;
    badge: string;
    hoverBorder: string;
    linkText: string;
  }
> = {
  emerald: {
    dot: "bg-[#22c55e]",
    corner: "border-[#22c55e]",
    badge: "border-[#22c55e]/30 bg-[#22c55e]/10 text-[#4ade80]",
    hoverBorder: "hover:border-[#22c55e]/45",
    linkText: "text-[#4ade80]",
  },
  diamond: {
    dot: "bg-[#38bdf8]",
    corner: "border-[#38bdf8]",
    badge: "border-[#38bdf8]/30 bg-[#38bdf8]/10 text-[#38bdf8]",
    hoverBorder: "hover:border-[#38bdf8]/45",
    linkText: "text-[#38bdf8]",
  },
  redstone: {
    dot: "bg-[#ef4444]",
    corner: "border-[#ef4444]",
    badge: "border-[#ef4444]/30 bg-[#ef4444]/10 text-[#f87171]",
    hoverBorder: "hover:border-[#ef4444]/45",
    linkText: "text-[#f87171]",
  },
};

export default function BlogCard({ post }: BlogCardProps) {
  const accent = ACCENT_MAP[post.accent];
  const readTime = estimateReadingTime(post);

  return (
    <article
      data-stagger-item
      className={`voxel-panel group relative flex h-full flex-col rounded-sm p-6 transition-colors duration-200 sm:p-7 ${accent.hoverBorder}`}
    >
      <span
        aria-hidden="true"
        className={`voxel-corner left-0 top-0 border-l-2 border-t-2 ${accent.corner}`}
      />
      <span
        aria-hidden="true"
        className={`voxel-corner right-0 top-0 border-r-2 border-t-2 ${accent.corner}`}
      />
      <span
        aria-hidden="true"
        className={`voxel-corner bottom-0 left-0 border-b-2 border-l-2 ${accent.corner}`}
      />
      <span
        aria-hidden="true"
        className={`voxel-corner bottom-0 right-0 border-b-2 border-r-2 ${accent.corner}`}
      />

      <div className="flex flex-wrap items-center justify-between gap-3">
        <span
          className={`inline-flex items-center gap-1.5 rounded-sm border px-2.5 py-0.5 font-mono text-[11px] font-medium ${accent.badge}`}
        >
          <span className={`h-1.5 w-1.5 ${accent.dot}`} aria-hidden="true" />
          <span>{post.category}</span>
        </span>

        <div className="flex items-center gap-3 font-mono text-[11px] text-[#7c8ca3]">
          <span className="inline-flex items-center gap-1">
            <Calendar className="h-3 w-3" aria-hidden="true" />
            <time dateTime={post.publishedAt}>{post.displayDate}</time>
          </span>
          <span className="inline-flex items-center gap-1">
            <Clock className="h-3 w-3" aria-hidden="true" />
            <span>{readTime} min read</span>
          </span>
        </div>
      </div>

      <h2 className="mt-4 font-display text-2xl font-bold leading-snug tracking-tight text-[#f1f5f9] transition-colors duration-150 group-hover:text-white sm:text-[26px]">
        <Link
          href={`/blog/${post.slug}`}
          className="focus-visible:outline-none after:absolute after:inset-0"
        >
          {post.title}
        </Link>
      </h2>

      <p className="mt-3 text-sm leading-relaxed text-[#94a3b8] sm:text-[15px]">
        {post.summary}
      </p>

      <div className="mt-auto pt-6">
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.08] pt-4">
          <ul className="flex flex-wrap gap-1.5">
            {post.tags.slice(0, 4).map((tag) => (
              <li
                key={tag}
                className="rounded-sm border border-white/[0.09] bg-[#0b0d12]/85 px-2 py-0.5 font-mono text-[11px] text-[#cbd5e1]"
              >
                {tag}
              </li>
            ))}
          </ul>

          <span
            className={`inline-flex items-center gap-1 font-mono text-xs font-medium ${accent.linkText}`}
          >
            <span>Read note</span>
            <ArrowUpRight
              className="h-3.5 w-3.5 transition-transform duration-150 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </span>
        </div>
      </div>
    </article>
  );
}
