"use client";

import { useEffect, useState, useCallback, useRef } from "react";

const TOTAL_SEGMENTS = 16;
const FRAME_COUNT = 5;
const LOAD_DURATION_MS = 480;
const HOLD_AT_COMPLETE_MS = 90;
const EXIT_DURATION_MS = 620;
const SPLASH_SEEN_KEY = "dws_splash_seen";

export default function BlogSplashIntro() {
  const [phase, setPhase] = useState<"loading" | "exiting" | "done">("loading");
  const [progress, setProgress] = useState(0);
  const exitedRef = useRef(false);

  const triggerExit = useCallback(() => {
    if (exitedRef.current) return;
    exitedRef.current = true;
    setProgress(100);
    setPhase("exiting");
    document.body.style.overflow = "";
    window.setTimeout(() => {
      setPhase("done");
    }, EXIT_DURATION_MS);
  }, []);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) {
      setPhase("done");
      return;
    }

    try {
      window.sessionStorage.setItem(SPLASH_SEEN_KEY, "1");
    } catch {
      // Ignore storage errors (private mode / restricted context)
    }

    document.body.style.overflow = "hidden";
    const start = performance.now();
    let rafId = 0;

    function tick(now: number) {
      if (exitedRef.current) return;
      const elapsed = now - start;
      const raw = Math.min(elapsed / LOAD_DURATION_MS, 1);
      const eased = 1 - Math.pow(1 - raw, 2.2);
      const next = Math.min(100, Math.round(eased * 100));
      setProgress(next);

      if (raw < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        window.setTimeout(triggerExit, HOLD_AT_COMPLETE_MS);
      }
    }

    rafId = requestAnimationFrame(tick);

    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") triggerExit();
    }
    window.addEventListener("keydown", onKeyDown);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [triggerExit]);

  if (phase === "done") return null;

  const filledSegments = Math.round((progress / 100) * TOTAL_SEGMENTS);
  const isExiting = phase === "exiting";

  return (
    <div
      role="status"
      aria-live="polite"
      aria-label="Loading notes"
      onClick={triggerExit}
      className="fixed inset-0 z-50 overflow-hidden"
    >
      {/* 5 fast staggered vertical deepslate shutter frames */}
      <div className="pointer-events-none absolute inset-0 grid grid-cols-5">
        {Array.from({ length: FRAME_COUNT }).map((_, i) => (
          <div
            key={i}
            style={{
              transform: isExiting
                ? "translate3d(0, -100%, 0)"
                : "translate3d(0, 0, 0)",
              transitionDuration: "460ms",
              transitionDelay: isExiting ? `${i * 32}ms` : "0ms",
            }}
            className="splash-panel relative h-full border-r border-white/[0.04] bg-[#090b10] last:border-r-0"
          >
            <div
              className="absolute inset-x-0 bottom-0 h-[2px]"
              style={{
                background:
                  i % 3 === 0
                    ? "rgba(34, 197, 94, 0.7)"
                    : i % 3 === 1
                    ? "rgba(56, 189, 248, 0.7)"
                    : "rgba(239, 68, 68, 0.55)",
              }}
            />
          </div>
        ))}
      </div>

      {/* Compact HUD */}
      <div
        style={{
          opacity: isExiting ? 0 : 1,
          transform: isExiting
            ? "translate3d(0, -20px, 0)"
            : "translate3d(0, 0, 0)",
          transition:
            "opacity 200ms cubic-bezier(0.23, 1, 0.32, 1), transform 260ms cubic-bezier(0.23, 1, 0.32, 1)",
        }}
        className="relative z-10 flex h-full w-full flex-col items-center justify-center px-6"
      >
        <div className="w-full max-w-md">
          <div className="mb-4 flex items-center gap-2 font-mono text-xs text-[#7c8ca3]">
            <span className="inline-block h-2 w-2 bg-[#22c55e]" aria-hidden="true" />
            <span className="inline-block h-2 w-2 bg-[#38bdf8]" aria-hidden="true" />
            <span className="inline-block h-2 w-2 bg-[#ef4444]" aria-hidden="true" />
            <span className="ml-2">
              {progress < 100 ? "loading notes..." : "ready."}
            </span>
          </div>

          <h2 className="font-display text-3xl font-bold leading-tight tracking-tight text-[#f1f5f9] sm:text-4xl">
            Field <span className="text-[#38bdf8]">Notes</span>
            <span
              aria-hidden="true"
              className="caret-blink ml-1.5 inline-block h-[0.78em] w-[0.36em] bg-[#22c55e] align-middle"
            />
          </h2>

          <div className="mt-6">
            <div className="mb-2 flex items-baseline justify-between font-mono text-[11px]">
              <span className="text-[#94a3b8]">opening blog</span>
              <span className="tabular-nums text-xs font-semibold text-[#38bdf8]">
                {String(progress).padStart(2, "0")}%
              </span>
            </div>

            <div
              className="grid gap-1 border border-white/[0.12] bg-[#0e121a] p-1"
              style={{
                gridTemplateColumns: `repeat(${TOTAL_SEGMENTS}, minmax(0, 1fr))`,
              }}
            >
              {Array.from({ length: TOTAL_SEGMENTS }).map((_, i) => {
                const active = i < filledSegments;
                const isDiamond = i >= TOTAL_SEGMENTS * 0.6;
                return (
                  <span
                    key={i}
                    className="h-2.5 transition-colors duration-75"
                    style={{
                      backgroundColor: active
                        ? isDiamond
                          ? "#38bdf8"
                          : "#22c55e"
                        : "rgba(255, 255, 255, 0.05)",
                    }}
                  />
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
