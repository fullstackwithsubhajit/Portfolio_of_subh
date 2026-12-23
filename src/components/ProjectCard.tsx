"use client";

import { useRef, type PointerEvent as ReactPointerEvent } from "react";
import { ArrowUpRight } from "lucide-react";
import type { ProjectItem } from "@/data/portfolio";

interface ProjectCardProps {
  project: ProjectItem;
  className?: string;
}

const ACCENT_MAP = {
  emerald: {
    spotlight: "rgba(34, 197, 94, 0.14)",
    dot: "bg-[#22c55e]",
    corner: "border-[#22c55e]",
    link: "text-[#4ade80]",
    hoverBorder: "hover:border-[#22c55e]/45",
  },
  diamond: {
    spotlight: "rgba(56, 189, 248, 0.14)",
    dot: "bg-[#38bdf8]",
    corner: "border-[#38bdf8]",
    link: "text-[#38bdf8]",
    hoverBorder: "hover:border-[#38bdf8]/45",
  },
  redstone: {
    spotlight: "rgba(239, 68, 68, 0.14)",
    dot: "bg-[#ef4444]",
    corner: "border-[#ef4444]",
    link: "text-[#f87171]",
    hoverBorder: "hover:border-[#ef4444]/45",
  },
};

export default function ProjectCard({ project, className = "" }: ProjectCardProps) {
  const cardRef = useRef<HTMLElement | null>(null);
  const glowRef = useRef<HTMLDivElement | null>(null);
  const canHoverRef = useRef<boolean | null>(null);
  const accent = ACCENT_MAP[project.accent];

  function allowTilt() {
    if (canHoverRef.current === null && typeof window !== "undefined") {
      canHoverRef.current =
        window.matchMedia("(hover: hover) and (pointer: fine)").matches &&
        window.matchMedia("(prefers-reduced-motion: no-preference)").matches;
    }
    return Boolean(canHoverRef.current);
  }

  function handlePointerMove(e: ReactPointerEvent<HTMLElement>) {
    if (!allowTilt() || e.pointerType === "touch") return;
    const card = cardRef.current;
    const glow = glowRef.current;
    if (!card || !glow) return;

    const rect = card.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;

    const rotateY = (px - 0.5) * 6;
    const rotateX = (0.5 - py) * 6;

    // Direct style writes only — zero React state re-renders
    card.style.transform = `perspective(1000px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translate3d(0, -3px, 0)`;

    const gx = e.clientX - rect.left - 180;
    const gy = e.clientY - rect.top - 180;
    glow.style.transform = `translate3d(${gx.toFixed(1)}px, ${gy.toFixed(1)}px, 0)`;
    glow.style.opacity = "1";
  }

  function handlePointerLeave() {
    const card = cardRef.current;
    const glow = glowRef.current;
    if (card) {
      card.style.transform =
        "perspective(1000px) rotateX(0deg) rotateY(0deg) translate3d(0, 0, 0)";
    }
    if (glow) {
      glow.style.opacity = "0";
    }
  }

  return (
    <article
      ref={cardRef}
      data-stagger-item
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className={`voxel-panel project-card-surface group relative flex h-full flex-col overflow-hidden rounded-sm p-6 sm:p-8 ${accent.hoverBorder} ${className}`}
    >
      {/* Crisp voxel corner brackets */}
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

      {/* Pointer-tracking voxel energy wash (compositor transform + opacity only) */}
      <div
        ref={glowRef}
        aria-hidden="true"
        style={{
          background: `radial-gradient(circle, ${accent.spotlight} 0%, transparent 66%)`,
          opacity: 0,
          transition: "opacity 220ms ease",
        }}
        className="pointer-events-none absolute left-0 top-0 h-[360px] w-[360px]"
      />

      <div className="relative z-10 flex h-full flex-col">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="flex items-center gap-2 font-mono text-xs text-[#7c8ca3]">
              <span className={`inline-block h-1.5 w-1.5 ${accent.dot}`} aria-hidden="true" />
              <span>
                {project.index} · {project.category}
              </span>
            </p>
            <h3 className="mt-2 font-display text-2xl font-bold tracking-tight text-[#f1f5f9] sm:text-3xl">
              {project.title}
            </h3>
          </div>

          {project.href && (
            <a
              href={project.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Open ${project.title}`}
              className="btn-voxel-secondary inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-sm border border-white/[0.12] bg-[#0b0d12]/80 text-[#e2e8f0]"
            >
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          )}
        </div>

        <p className="mt-4 text-sm leading-relaxed text-[#94a3b8] sm:text-[15px]">
          {project.summary}
        </p>

        <ul className="mt-5 space-y-2 text-sm text-[#cbd5e1]">
          {project.details.map((line) => (
            <li key={line} className="flex items-start gap-2.5">
              <span
                aria-hidden="true"
                className={`mt-2 h-1.5 w-1.5 shrink-0 ${accent.dot}`}
              />
              <span className="leading-relaxed">{line}</span>
            </li>
          ))}
        </ul>

        <div className="mt-auto pt-6">
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.08] pt-5">
            <ul className="flex flex-wrap gap-1.5">
              {project.stack.map((tech) => (
                <li
                  key={tech}
                  className="rounded-sm border border-white/[0.09] bg-[#0b0d12]/85 px-2 py-0.5 font-mono text-[11px] text-[#cbd5e1]"
                >
                  {tech}
                </li>
              ))}
            </ul>

            {project.href && project.hrefLabel && (
              <a
                href={project.href}
                target="_blank"
                rel="noopener noreferrer"
                className={`font-mono text-xs hover:underline ${accent.link}`}
              >
                {project.hrefLabel}
              </a>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}
