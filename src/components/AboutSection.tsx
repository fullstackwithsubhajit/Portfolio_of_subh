"use client";

import { useState } from "react";
import { Download, Eye, FileText } from "lucide-react";
import { EDUCATION, PROFILE } from "@/data/portfolio";
import FloatingVoxelCube from "./FloatingVoxelCube";
import ResumeModal from "./ResumeModal";

export default function AboutSection() {
  const [resumeOpen, setResumeOpen] = useState(false);

  return (
    <section
      id="about"
      className="relative scroll-mt-20 border-t border-white/[0.06] px-6 py-24 sm:px-8 lg:py-32"
    >
      {/* Floating low-poly wireframe voxel cube rotating on scroll */}
      <div
        data-parallax-speed="-0.12"
        className="pointer-events-none absolute -left-8 top-20 hidden opacity-70 lg:block"
      >
        <FloatingVoxelCube size={96} color="emerald" />
      </div>

      <div className="relative z-10 mx-auto max-w-6xl">
        <div className="grid gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:items-start lg:gap-16">
          <div data-reveal="up" className="max-w-xl">
            <p className="flex items-center gap-2 font-mono text-xs text-[#22c55e]">
              <span className="inline-block h-1.5 w-1.5 bg-[#22c55e]" aria-hidden="true" />
              <span>01 / About</span>
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#f1f5f9] sm:text-5xl">
              Built block by block, from UI to database.
            </h2>
            <p className="mt-6 text-base leading-relaxed text-[#94a3b8]">
              I am pursuing a B.Tech in Computer Science Engineering &amp; Technology at Netaji
              Subhash Engineering College in Kolkata. I focus on pairing sharp Next.js interfaces
              with practical Node.js, Express.js, MongoDB, Firebase, and Clerk authentication
              stacks — backed by strong fundamentals in C++.
            </p>
            <p className="mt-4 text-base leading-relaxed text-[#94a3b8]">
              From delivering a live client boutique site (Aakriti Boutiques) and building LarpCheck
              to prototyping a compact IoT desk companion (Luna), I prioritize fast load times,
              readable architecture, and interactive interfaces that feel alive without dragging
              down CPU performance.
            </p>
          </div>

          <div
            data-parallax-speed="0.06"
            className="voxel-panel group rounded-sm p-6 sm:p-8"
          >
            <span aria-hidden="true" className="voxel-corner left-0 top-0 border-l-2 border-t-2 border-[#22c55e]" />
            <span aria-hidden="true" className="voxel-corner right-0 top-0 border-r-2 border-t-2 border-[#38bdf8]" />
            <span aria-hidden="true" className="voxel-corner bottom-0 left-0 border-b-2 border-l-2 border-[#38bdf8]" />
            <span aria-hidden="true" className="voxel-corner bottom-0 right-0 border-b-2 border-r-2 border-[#22c55e]" />

            <div className="flex items-center justify-between border-b border-white/[0.09] pb-4">
              <h3 className="font-display text-xl font-semibold text-[#f1f5f9]">
                Education
              </h3>
              <span className="font-mono text-xs text-[#7c8ca3]">
                {PROFILE.location}
              </span>
            </div>

            <div className="mt-6 space-y-6">
              {EDUCATION.map((item, idx) => (
                <div
                  key={item.institution}
                  className={
                    idx > 0 ? "border-t border-white/[0.07] pt-6" : undefined
                  }
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h4 className="font-display text-lg font-semibold text-[#f1f5f9]">
                      {item.institution}
                    </h4>
                    <span className="rounded-sm border border-[#22c55e]/35 bg-[#22c55e]/10 px-2 py-0.5 font-mono text-[11px] text-[#4ade80]">
                      {item.status}
                    </span>
                  </div>
                  <p className="mt-1.5 text-sm text-[#94a3b8]">{item.degree}</p>
                  <p className="mt-1 font-mono text-xs text-[#7c8ca3]">
                    {item.location}
                  </p>
                </div>
              ))}
            </div>

            {/* Interactive Resume / CV Slot — View inline or download */}
            <div className="mt-8 border-t border-white/[0.09] pt-6">
              <div className="flex flex-col gap-4 rounded-sm border border-white/[0.1] bg-[#0b0d12]/80 p-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex min-w-0 items-center gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-sm border border-[#22c55e]/40 bg-[#22c55e]/10 text-[#22c55e]">
                    <FileText className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <p className="font-display text-base font-semibold text-[#f1f5f9]">
                      Resume
                    </p>
                    <p className="font-mono text-[11px] text-[#7c8ca3]">
                      View inline or save PDF · 79 KB
                    </p>
                  </div>
                </div>

                <div className="flex shrink-0 flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setResumeOpen(true)}
                    className="btn-voxel-secondary inline-flex h-9 items-center gap-1.5 rounded-sm border border-white/[0.14] bg-white/[0.03] px-3 font-mono text-xs text-[#e2e8f0]"
                  >
                    <Eye className="h-3.5 w-3.5 text-[#38bdf8]" aria-hidden="true" />
                    <span>View</span>
                  </button>
                  <a
                    href="/resume.pdf"
                    download="Subhajit-Paramanik-Resume.pdf"
                    className="btn-voxel-primary inline-flex h-9 items-center gap-1.5 rounded-sm bg-[#22c55e] px-3.5 font-mono text-xs font-semibold text-[#06120a]"
                  >
                    <Download className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Download CV</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />
    </section>
  );
}
