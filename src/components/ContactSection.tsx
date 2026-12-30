"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Check, Copy, Github, Mail, MapPin, Phone } from "lucide-react";
import { PROFILE } from "@/data/portfolio";

export default function ContactSection() {
  const [copied, setCopied] = useState(false);

  async function handleCopyEmail() {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  }

  return (
    <footer
      id="contact"
      className="relative scroll-mt-20 border-t border-white/[0.09] px-6 pb-12 pt-24 sm:px-8 lg:pt-28"
    >
      <div className="relative z-10 mx-auto max-w-6xl">
        <div className="grid gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:items-end">
          <div data-reveal="up" className="max-w-xl">
            <p className="flex items-center gap-2 font-mono text-xs text-[#38bdf8]">
              <span className="inline-block h-1.5 w-1.5 bg-[#38bdf8]" aria-hidden="true" />
              <span>05 / Contact</span>
            </p>
            <h2 className="mt-3 font-display text-4xl font-bold tracking-tight text-[#f1f5f9] sm:text-5xl">
              Let&apos;s build something fast and reliable.
            </h2>
            <p className="mt-5 text-base leading-relaxed text-[#94a3b8]">
              Open to freelance Next.js builds, Node.js/Express backends with MongoDB or Firebase,
              Clerk auth integrations, and student engineering collaborations.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href={`mailto:${PROFILE.email}`}
                className="btn-voxel-primary inline-flex items-center gap-2 rounded-sm bg-[#22c55e] px-5 py-3 font-mono text-sm font-semibold text-[#06120a]"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span>{PROFILE.email}</span>
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                aria-label={copied ? "Email copied" : "Copy email address"}
                className="btn-voxel-secondary inline-flex items-center gap-2 rounded-sm border border-white/[0.14] bg-[#10141c]/80 px-4 py-3 font-mono text-sm font-medium text-[#e2e8f0]"
              >
                {copied ? (
                  <>
                    <Check className="h-4 w-4 text-[#22c55e]" aria-hidden="true" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4 text-[#94a3b8]" aria-hidden="true" />
                    <span>Copy email</span>
                  </>
                )}
              </button>
            </div>
          </div>

          <div className="voxel-panel group rounded-sm p-6 sm:p-7">
            <span aria-hidden="true" className="voxel-corner left-0 top-0 border-l-2 border-t-2 border-[#38bdf8]" />
            <span aria-hidden="true" className="voxel-corner bottom-0 right-0 border-b-2 border-r-2 border-[#22c55e]" />

            <ul className="space-y-4 text-sm">
              <li>
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="nav-link flex items-center gap-3 text-[#cbd5e1]"
                >
                  <Github className="h-4 w-4 shrink-0 text-[#38bdf8]" aria-hidden="true" />
                  <span className="truncate font-mono text-xs sm:text-sm">
                    {PROFILE.githubHandle}
                  </span>
                </a>
              </li>
              <li>
                <a
                  href={PROFILE.x}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="nav-link flex items-center gap-3 text-[#cbd5e1]"
                >
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-[#38bdf8]" aria-hidden="true" />
                  <span className="font-mono text-xs sm:text-sm">x.com / {PROFILE.xHandle}</span>
                </a>
              </li>
              <li>
                <a
                  href={`tel:${PROFILE.phone.replace(/\s+/g, "")}`}
                  className="nav-link flex items-center gap-3 text-[#cbd5e1]"
                >
                  <Phone className="h-4 w-4 shrink-0 text-[#22c55e]" aria-hidden="true" />
                  <span className="font-mono text-xs sm:text-sm">{PROFILE.phone}</span>
                </a>
              </li>
              <li className="flex items-center gap-3 text-[#94a3b8]">
                <MapPin className="h-4 w-4 shrink-0 text-[#ef4444]" aria-hidden="true" />
                <span>{PROFILE.location}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-16 flex flex-col items-start justify-between gap-3 border-t border-white/[0.08] pt-6 font-mono text-xs text-[#7c8ca3] sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} {PROFILE.name} · DevWithSubh
          </p>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <Link href="/blog" className="nav-link text-[#94a3b8]">
              Blog
            </Link>
            <a href="/resume.pdf" target="_blank" rel="noopener noreferrer" className="nav-link text-[#94a3b8]">
              Resume
            </a>
            <a href="/sitemap.xml" className="nav-link text-[#94a3b8]">
              Sitemap
            </a>
            <a href="/llms.txt" className="nav-link text-[#94a3b8]">
              llms.txt
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
