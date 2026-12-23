"use client";

import { useEffect } from "react";
import { Download, ExternalLink, X } from "lucide-react";

interface ResumeModalProps {
  open: boolean;
  onClose: () => void;
}

export default function ResumeModal({ open, onClose }: ResumeModalProps) {
  useEffect(() => {
    if (!open) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
    }

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
    >
      {/* Backdrop */}
      <div
        onClick={onClose}
        aria-hidden="true"
        className="resume-modal-backdrop absolute inset-0 bg-[#05070b]/85 backdrop-blur-sm"
      />

      {/* Modal Window */}
      <div className="resume-modal-panel relative z-10 flex h-[88vh] w-full max-w-4xl flex-col overflow-hidden rounded-sm border border-white/[0.14] bg-[#0b0d12]">
        {/* Crisp voxel corner accents */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute left-0 top-0 z-20 h-2.5 w-2.5 border-l-2 border-t-2 border-[#22c55e]"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute right-0 top-0 z-20 h-2.5 w-2.5 border-r-2 border-t-2 border-[#38bdf8]"
        />

        {/* Top bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.09] bg-[#10141c] px-4 py-3 sm:px-5">
          <div className="min-w-0">
            <h2
              id="resume-modal-title"
              className="truncate font-display text-lg font-semibold text-[#f1f5f9] sm:text-xl"
            >
              Subhajit Paramanik — Resume
            </h2>
            <p className="font-mono text-[11px] text-[#7c8ca3]">
              PDF preview · 79 KB
            </p>
          </div>

          <div className="flex items-center gap-2">
            <a
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Open resume in a new tab"
              className="btn-voxel-secondary inline-flex h-9 items-center gap-1.5 rounded-sm border border-white/[0.12] bg-white/[0.03] px-3 font-mono text-xs text-[#e2e8f0]"
            >
              <ExternalLink className="h-3.5 w-3.5 text-[#38bdf8]" aria-hidden="true" />
              <span className="hidden sm:inline">Open tab</span>
            </a>
            <a
              href="/resume.pdf"
              download="Subhajit-Paramanik-Resume.pdf"
              className="btn-voxel-primary inline-flex h-9 items-center gap-1.5 rounded-sm bg-[#22c55e] px-3 font-mono text-xs font-semibold text-[#06120a]"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Download CV</span>
            </a>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close resume viewer"
              className="btn-voxel-secondary inline-flex h-9 w-9 items-center justify-center rounded-sm border border-white/[0.12] bg-white/[0.03] text-[#e2e8f0]"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Embedded PDF Viewer */}
        <div className="relative flex-1 bg-[#141821]">
          <iframe
            src="/resume.pdf#view=FitH"
            title="Subhajit Paramanik Resume"
            className="h-full w-full border-0"
          />
        </div>

        {/* Mobile / fallback footer note */}
        <div className="flex items-center justify-between border-t border-white/[0.08] bg-[#0b0d12] px-4 py-2 font-mono text-[11px] text-[#7c8ca3] sm:hidden">
          <span>Preview blank on mobile?</span>
          <a
            href="/resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#38bdf8] hover:underline"
          >
            Open PDF directly
          </a>
        </div>
      </div>
    </div>
  );
}
