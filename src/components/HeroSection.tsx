"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import { ArrowDownRight, ArrowRight, FileText } from "lucide-react";
import { PROFILE } from "@/data/portfolio";
import ResumeModal from "./ResumeModal";

const VoxelCubeCluster = dynamic(() => import("./VoxelCubeCluster"), {
  ssr: false,
  loading: () => (
    <div
      aria-hidden="true"
      className="mx-auto flex h-[300px] w-[300px] items-center justify-center sm:h-[360px] sm:w-[360px]"
    >
      <div className="h-40 w-40 border border-[#22c55e]/35 bg-[#10141c]/60" />
    </div>
  ),
});

export default function HeroSection() {
  const [resumeOpen, setResumeOpen] = useState(false);

  return (
    <section
      id="top"
      className="relative flex min-h-[100svh] items-center px-6 pb-20 pt-28 sm:px-8"
    >
      <div className="relative z-10 mx-auto grid w-full max-w-6xl items-center gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-10">
        <div className="max-w-2xl">
          <p className="hero-decoration mb-4 flex items-center gap-2 font-mono text-xs text-[#22c55e] sm:text-sm">
            <span className="inline-block h-2 w-2 bg-[#22c55e]" aria-hidden="true" />
            <span>
              {PROFILE.role} · {PROFILE.location}
            </span>
          </p>

          <h1 className="hero-lead font-display text-5xl font-bold leading-[1.02] tracking-tight text-[#f1f5f9] sm:text-6xl lg:text-[4.5rem]">
            {PROFILE.name}
          </h1>

          <p className="hero-support-1 mt-6 max-w-xl text-base leading-relaxed text-[#94a3b8] sm:text-lg">
            {PROFILE.bio}
          </p>

          <div className="hero-support-2 mt-9 flex flex-wrap items-center gap-4">
            <a
              href="#projects"
              className="btn-voxel-primary inline-flex items-center gap-2 rounded-sm bg-[#22c55e] px-5 py-3 font-mono text-sm font-semibold text-[#06120a]"
            >
              <span>Explore builds</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href="#contact"
              className="btn-voxel-secondary inline-flex items-center gap-2 rounded-sm border border-white/[0.14] bg-[#10141c]/80 px-5 py-3 font-mono text-sm font-medium text-[#e2e8f0]"
            >
              <span>Get in touch</span>
              <ArrowDownRight className="h-4 w-4 text-[#38bdf8]" aria-hidden="true" />
            </a>
            <button
              type="button"
              onClick={() => setResumeOpen(true)}
              className="nav-link inline-flex items-center gap-1.5 px-2 py-2 font-mono text-xs text-[#94a3b8] hover:text-[#22c55e]"
            >
              <FileText className="h-3.5 w-3.5 text-[#22c55e]" aria-hidden="true" />
              <span>Resume</span>
            </button>
          </div>

          <dl className="hero-decoration mt-12 grid max-w-xl grid-cols-2 gap-6 border-t border-white/[0.09] pt-6 sm:grid-cols-3">
            <div>
              <dt className="font-mono text-xs text-[#7c8ca3]">Focus</dt>
              <dd className="mt-1 text-sm text-[#f1f5f9]">Next.js · Node · C++</dd>
            </div>
            <div>
              <dt className="font-mono text-xs text-[#7c8ca3]">Data &amp; Auth</dt>
              <dd className="mt-1 text-sm text-[#f1f5f9]">Mongo · Firebase · Clerk</dd>
            </div>
            <div className="col-span-2 sm:col-span-1">
              <dt className="font-mono text-xs text-[#7c8ca3]">Featured repo</dt>
              <dd className="mt-1 text-sm text-[#38bdf8]">
                <a
                  href="https://github.com/fullstackwithsubhajit/LarpCheck"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:underline"
                >
                  LarpCheck
                </a>
              </dd>
            </div>
          </dl>
        </div>

        {/* Interactive CSS-3D Wireframe Voxel Cube Cluster */}
        <div
          data-parallax-speed="0.14"
          className="hero-decoration relative flex flex-col items-center"
        >
          <VoxelCubeCluster />
          <p className="mt-1.5 font-mono text-[11px] text-[#7c8ca3]">
            {PROFILE.coordinates}
          </p>
        </div>
      </div>

      {/* Minimal vertical voxel scroll line */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-1.5 md:flex"
      >
        <span className="h-1.5 w-1.5 bg-[#22c55e]/70" />
        <span className="h-8 w-px bg-gradient-to-b from-[#22c55e]/50 via-[#38bdf8]/40 to-transparent" />
      </div>

      <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />
    </section>
  );
}
