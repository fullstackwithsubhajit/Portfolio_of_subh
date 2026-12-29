"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Github, Menu, X } from "lucide-react";
import { NAV_LINKS, PROFILE } from "@/data/portfolio";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const isHome = pathname === "/";

  function resolveHref(href: string) {
    if (href.startsWith("#") && !isHome) {
      return `/${href}`;
    }
    return href;
  }

  function isActiveRoute(href: string) {
    if (href === "/blog") {
      return pathname === "/blog" || pathname.startsWith("/blog/");
    }
    return false;
  }

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 24);
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(false);
    }
    if (open) window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-colors duration-200 ${
        scrolled
          ? "border-b border-white/[0.09] bg-[#0b0d12]/85 backdrop-blur-md"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <nav
        aria-label="Primary navigation"
        className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6 sm:px-8"
      >
        {isHome ? (
          <a
            href="#top"
            className="group flex items-center gap-3 font-display text-2xl font-bold tracking-wide text-[#f1f5f9]"
          >
            <span>DevWithSubh</span>
          </a>
        ) : (
          <Link
            href="/"
            className="group flex items-center gap-3 font-display text-2xl font-bold tracking-wide text-[#f1f5f9]"
          >
            <span>DevWithSubh</span>
          </Link>
        )}

        <div className="hidden items-center gap-7 md:flex">
          {NAV_LINKS.map((link) => {
            const href = resolveHref(link.href);
            const active = isActiveRoute(link.href);
            const className = active
              ? "nav-link inline-flex items-center gap-1.5 font-mono text-xs text-[#4ade80]"
              : "nav-link font-mono text-xs text-[#94a3b8]";

            if (href.startsWith("/")) {
              return (
                <Link
                  key={link.href}
                  href={href}
                  aria-current={active ? "page" : undefined}
                  className={className}
                >
                  {active && (
                    <span
                      className="inline-block h-1.5 w-1.5 bg-[#22c55e]"
                      aria-hidden="true"
                    />
                  )}
                  <span>{link.label}</span>
                </Link>
              );
            }

            return (
              <a key={link.href} href={href} className={className}>
                {link.label}
              </a>
            );
          })}
          <a
            href={PROFILE.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Subhajit Paramanik on GitHub"
            className="btn-voxel-secondary inline-flex items-center gap-2 rounded-sm border border-white/[0.12] bg-white/[0.03] px-3 py-1.5 font-mono text-xs text-[#e2e8f0]"
          >
            <Github className="h-3.5 w-3.5 text-[#38bdf8]" aria-hidden="true" />
            <span>GitHub</span>
          </a>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? "Close menu" : "Open menu"}
          className="inline-flex h-10 w-10 items-center justify-center rounded-sm border border-white/[0.12] bg-white/[0.03] text-[#f1f5f9] md:hidden"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {open && (
        <div
          id="mobile-nav"
          className="border-t border-white/[0.09] bg-[#0b0d12]/95 px-6 pb-6 pt-4 backdrop-blur-md md:hidden"
        >
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => {
              const href = resolveHref(link.href);
              const active = isActiveRoute(link.href);
              const className = active
                ? "flex items-center gap-2 rounded-sm bg-white/[0.04] px-3 py-2.5 font-mono text-sm text-[#4ade80]"
                : "rounded-sm px-3 py-2.5 font-mono text-sm text-[#cbd5e1] transition-colors duration-150 hover:bg-white/[0.05] hover:text-[#22c55e]";

              if (href.startsWith("/")) {
                return (
                  <Link
                    key={link.href}
                    href={href}
                    aria-current={active ? "page" : undefined}
                    onClick={() => setOpen(false)}
                    className={className}
                  >
                    {active && (
                      <span
                        className="inline-block h-1.5 w-1.5 bg-[#22c55e]"
                        aria-hidden="true"
                      />
                    )}
                    <span>{link.label}</span>
                  </Link>
                );
              }

              return (
                <a
                  key={link.href}
                  href={href}
                  onClick={() => setOpen(false)}
                  className={className}
                >
                  {link.label}
                </a>
              );
            })}
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setOpen(false)}
              className="mt-2 inline-flex items-center gap-2 rounded-sm border border-white/[0.12] bg-white/[0.03] px-3 py-2.5 font-mono text-xs text-[#f1f5f9]"
            >
              <Github className="h-4 w-4 text-[#38bdf8]" aria-hidden="true" />
              <span>{PROFILE.githubHandle}</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
