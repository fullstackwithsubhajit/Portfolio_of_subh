import Link from "next/link";
import { Github } from "lucide-react";
import { PROFILE } from "@/data/portfolio";

export default function BlogFooter() {
  return (
    <footer className="relative z-10 mt-20 border-t border-white/[0.09] px-6 pb-10 pt-10 sm:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
          <div>
            <Link
              href="/"
              className="font-display text-xl font-bold tracking-wide text-[#f1f5f9] transition-colors hover:text-[#4ade80]"
            >
              DevWithSubh
            </Link>
            <p className="mt-1 font-mono text-xs text-[#7c8ca3]">
              Engineering notes, web security cheat sheets &amp; build logs.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-5 font-mono text-xs text-[#94a3b8]">
            <Link href="/" className="nav-link">
              Portfolio
            </Link>
            <Link href="/blog" className="nav-link">
              All notes
            </Link>
            <Link href="/#contact" className="nav-link">
              Contact
            </Link>
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              className="nav-link inline-flex items-center gap-1.5 text-[#cbd5e1]"
            >
              <Github className="h-3.5 w-3.5 text-[#38bdf8]" aria-hidden="true" />
              <span>GitHub</span>
            </a>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-2 border-t border-white/[0.07] pt-5 font-mono text-xs text-[#7c8ca3] sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} {PROFILE.name} · DevWithSubh
          </p>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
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
