"use client";

import { useEffect, useState, useCallback, useRef } from "react";

const TOTAL_SEGMENTS = 20;
const FRAME_COUNT = 5;
const FULL_LOAD_DURATION_MS = 2600;
const FULL_HOLD_AT_COMPLETE_MS = 450;
const FULL_EXIT_DURATION_MS = 1050;

const FAST_LOAD_DURATION_MS = 420;
const FAST_HOLD_AT_COMPLETE_MS = 80;
const FAST_EXIT_DURATION_MS = 600;

const SPLASH_SEEN_KEY = "dws_splash_seen";

export default function SplashIntro() {
  const [phase, setPhase] = useState<"loading" | "exiting" | "done">("loading");
  const [progress, setProgress] = useState(0);
  const [fastMode, setFastMode] = useState(false);
  const exitedRef = useRef(false);
  const exitDurationRef = useRef(FULL_EXIT_DURATION_MS);

  const triggerExit = useCallback(() => {
    if (exitedRef.current) return;
    exitedRef.current = true;
    setProgress(100);
    setPhase("exiting");
    document.body.style.overflow = "";
    window.setTimeout(() => {
      setPhase("done");
    }, exitDurationRef.current);
  }, []);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
      setPhase("done");
      return;
    }

    let seen = false;
    try {
      seen = window.sessionStorage.getItem(SPLASH_SEEN_KEY) === "1";
      window.sessionStorage.setItem(SPLASH_SEEN_KEY, "1");
    } catch {
      seen = false;
    }

    const loadDuration = seen ? FAST_LOAD_DURATION_MS : FULL_LOAD_DURATION_MS;
    const holdDuration = seen ? FAST_HOLD_AT_COMPLETE_MS : FULL_HOLD_AT_COMPLETE_MS;
    exitDurationRef.current = seen ? FAST_EXIT_DURATION_MS : FULL_EXIT_DURATION_MS;
    if (seen) setFastMode(true);

    document.body.style.overflow = "hidden";
    const start = performance.now();
    let rafId = 0;

    function tick(now: number) {
      if (exitedRef.current) return;
      const elapsed = now - start;
      const raw = Math.min(elapsed / loadDuration, 1);
      // Slight stepped ease-out curve so 0 -> 100 feels punchy and intentional
      const eased = 1 - Math.pow(1 - raw, 2.35);
      const next = Math.min(100, Math.round(eased * 100));
      setProgress(next);

      if (raw < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        window.setTimeout(triggerExit, holdDuration);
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
      aria-label="Loading portfolio"
      onClick={fastMode ? triggerExit : undefined}
      className="fixed inset-0 z-50 overflow-hidden"
    >
      {/* 5 staggered vertical deepslate shutter frames that lift UP on reveal */}
      <div className="pointer-events-none absolute inset-0 grid grid-cols-5">
        {Array.from({ length: FRAME_COUNT }).map((_, i) => (
          <div
            key={i}
            style={{
              transform: isExiting ? "translate3d(0, -100%, 0)" : "translate3d(0, 0, 0)",
              transitionDuration: fastMode ? "440ms" : "720ms",
              transitionDelay: isExiting ? `${i * (fastMode ? 30 : 58)}ms` : "0ms",
            }}
            className="splash-panel relative h-full border-r border-white/[0.04] bg-[#090b10] last:border-r-0"
          >
            {/* Bottom glowing voxel edge visible as each frame lifts */}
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

      {/* Centered Greeting + 0 -> 100% Voxel Progress HUD */}
      <div
        style={{
          opacity: isExiting ? 0 : 1,
          transform: isExiting ? "translate3d(0, -28px, 0)" : "translate3d(0, 0, 0)",
          transition:
            "opacity 260ms cubic-bezier(0.23, 1, 0.32, 1), transform 340ms cubic-bezier(0.23, 1, 0.32, 1)",
        }}
        className="relative z-10 flex h-full w-full flex-col items-center justify-center px-6"
      >
        <div className="w-full max-w-lg">
          {/* Tiny pixel status dots */}
          <div className="mb-5 flex items-center justify-between font-mono text-xs text-[#7c8ca3]">
            <div className="flex items-center gap-2">
              <span className="inline-block h-2 w-2 bg-[#22c55e]" aria-hidden="true" />
              <span className="inline-block h-2 w-2 bg-[#38bdf8]" aria-hidden="true" />
              <span className="inline-block h-2 w-2 bg-[#ef4444]" aria-hidden="true" />
              <span className="ml-2">
                {progress < 40
                  ? "loading chunks..."
                  : progress < 82
                  ? "spawning voxels..."
                  : progress < 100
                  ? "syncing world..."
                  : "ready."}
              </span>
            </div>
            <button
              type="button"
              onClick={triggerExit}
              className="rounded-sm border border-white/[0.12] px-2 py-0.5 text-[11px] text-[#94a3b8] transition-colors duration-150 hover:border-[#22c55e]/60 hover:text-[#f1f5f9]"
            >
              Skip
            </button>
          </div>

          {/* Primary Greeting */}
          <h2 className="font-display text-3xl font-bold leading-tight tracking-tight text-[#f1f5f9] sm:text-5xl">
            Welcome to my <span className="text-[#22c55e]">profile</span>
            <span
              aria-hidden="true"
              className="caret-blink ml-1.5 inline-block h-[0.78em] w-[0.38em] bg-[#38bdf8] align-middle"
            />
          </h2>

          {/* Segmented Minecraft-inspired progress bar */}
          <div className="mt-8">
            <div className="mb-2 flex items-baseline justify-between font-mono text-xs">
              <span className="text-[#94a3b8]">initializing portfolio</span>
              <span className="tabular-nums text-sm font-semibold text-[#38bdf8]">
                {String(progress).padStart(2, "0")}%
              </span>
            </div>

            <div
              className="grid gap-1 border border-white/[0.12] bg-[#0e121a] p-1.5"
              style={{ gridTemplateColumns: `repeat(${TOTAL_SEGMENTS}, minmax(0, 1fr))` }}
            >
              {Array.from({ length: TOTAL_SEGMENTS }).map((_, i) => {
                const active = i < filledSegments;
                const isDiamond = i >= TOTAL_SEGMENTS * 0.65;
                return (
                  <span
                    key={i}
                    className="h-3.5 transition-colors duration-100"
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
