"use client";

import { useEffect, useState } from "react";
import { ChevronDown, List } from "lucide-react";

export interface TocItem {
  id: string;
  index: string;
  heading: string;
}

interface TableOfContentsProps {
  items: TocItem[];
  variant: "desktop" | "mobile";
}

export default function TableOfContents({ items, variant }: TableOfContentsProps) {
  const [activeId, setActiveId] = useState<string>(items[0]?.id ?? "");
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    if (items.length === 0) return;

    const elements = items
      .map((item) => document.getElementById(item.id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);

        if (visible.length > 0) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: "-96px 0px -65% 0px",
        threshold: 0,
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [items]);

  if (items.length === 0) return null;

  if (variant === "mobile") {
    return (
      <div className="voxel-panel mb-8 rounded-sm lg:hidden">
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          className="flex w-full items-center justify-between px-4 py-3 text-left"
        >
          <span className="flex items-center gap-2 font-mono text-xs text-[#cbd5e1]">
            <List className="h-3.5 w-3.5 text-[#38bdf8]" aria-hidden="true" />
            <span>On this page</span>
          </span>
          <ChevronDown
            className={`h-4 w-4 text-[#7c8ca3] transition-transform duration-200 ${
              mobileOpen ? "rotate-180" : ""
            }`}
            aria-hidden="true"
          />
        </button>

        {mobileOpen && (
          <nav
            aria-label="Table of contents"
            className="border-t border-white/[0.08] px-4 py-3"
          >
            <ol className="space-y-2">
              {items.map((item) => {
                const isActive = activeId === item.id;
                return (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      onClick={() => setMobileOpen(false)}
                      className={`flex items-start gap-2.5 text-sm transition-colors duration-150 ${
                        isActive
                          ? "text-[#4ade80]"
                          : "text-[#94a3b8] hover:text-[#f1f5f9]"
                      }`}
                    >
                      <span className="mt-0.5 font-mono text-[11px] text-[#7c8ca3]">
                        {item.index}
                      </span>
                      <span className="leading-snug">{item.heading}</span>
                    </a>
                  </li>
                );
              })}
            </ol>
          </nav>
        )}
      </div>
    );
  }

  return (
    <aside className="hidden lg:block" aria-label="Article table of contents">
      <div className="sticky top-24">
        <div className="voxel-panel rounded-sm p-5">
          <span
            aria-hidden="true"
            className="voxel-corner left-0 top-0 border-l-2 border-t-2 border-[#38bdf8]"
          />
          <span
            aria-hidden="true"
            className="voxel-corner bottom-0 right-0 border-b-2 border-r-2 border-[#22c55e]"
          />

          <p className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-[#7c8ca3]">
            <List className="h-3.5 w-3.5 text-[#38bdf8]" aria-hidden="true" />
            <span>On this page</span>
          </p>

          <nav aria-label="Table of contents" className="mt-4">
            <ol className="space-y-1 border-l border-white/[0.08]">
              {items.map((item) => {
                const isActive = activeId === item.id;
                return (
                  <li key={item.id} className="-ml-px">
                    <a
                      href={`#${item.id}`}
                      className={`flex items-start gap-2 border-l-2 py-1.5 pl-3 text-[13px] leading-snug transition-colors duration-150 ${
                        isActive
                          ? "border-[#22c55e] text-[#f1f5f9]"
                          : "border-transparent text-[#94a3b8] hover:border-white/[0.25] hover:text-[#e2e8f0]"
                      }`}
                    >
                      <span
                        className={`mt-0.5 shrink-0 font-mono text-[10px] ${
                          isActive ? "text-[#4ade80]" : "text-[#64748b]"
                        }`}
                      >
                        {item.index}
                      </span>
                      <span>{item.heading}</span>
                    </a>
                  </li>
                );
              })}
            </ol>
          </nav>
        </div>
      </div>
    </aside>
  );
}
