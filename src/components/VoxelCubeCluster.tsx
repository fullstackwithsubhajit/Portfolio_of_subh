"use client";

import { useEffect, useRef, useState } from "react";

type Mode = "emerald" | "diamond" | "redstone";

const MODES: Record<
  Mode,
  { label: string; edge: string; face: string; core: string; dot: string; text: string }
> = {
  emerald: {
    label: "EMERALD",
    edge: "rgba(34, 197, 94, 0.72)",
    face: "rgba(34, 197, 94, 0.045)",
    core: "rgba(34, 197, 94, 0.34)",
    dot: "#22c55e",
    text: "text-[#22c55e]",
  },
  diamond: {
    label: "DIAMOND",
    edge: "rgba(56, 189, 248, 0.75)",
    face: "rgba(56, 189, 248, 0.05)",
    core: "rgba(56, 189, 248, 0.34)",
    dot: "#38bdf8",
    text: "text-[#38bdf8]",
  },
  redstone: {
    label: "REDSTONE",
    edge: "rgba(239, 68, 68, 0.72)",
    face: "rgba(239, 68, 68, 0.045)",
    core: "rgba(239, 68, 68, 0.34)",
    dot: "#ef4444",
    text: "text-[#ef4444]",
  },
};

const ORDER: Mode[] = ["emerald", "diamond", "redstone"];

function WireframeCube({
  size,
  edgeColor,
  faceColor,
  grid = false,
  solid = false,
  className = "",
}: {
  size: number;
  edgeColor: string;
  faceColor: string;
  grid?: boolean;
  solid?: boolean;
  className?: string;
}) {
  const half = size / 2;
  const faces = [
    `translateZ(${half}px)`,
    `rotateY(180deg) translateZ(${half}px)`,
    `rotateY(90deg) translateZ(${half}px)`,
    `rotateY(-90deg) translateZ(${half}px)`,
    `rotateX(90deg) translateZ(${half}px)`,
    `rotateX(-90deg) translateZ(${half}px)`,
  ];

  return (
    <div
      style={{ width: size, height: size }}
      className={`voxel-cube ${className}`}
    >
      {faces.map((transform, idx) => (
        <div
          key={idx}
          style={{
            transform,
            border: `1px solid ${edgeColor}`,
            backgroundColor: faceColor,
            backgroundImage: grid
              ? `linear-gradient(to right, ${edgeColor}26 1px, transparent 1px), linear-gradient(to bottom, ${edgeColor}26 1px, transparent 1px)`
              : solid
              ? `linear-gradient(135deg, rgba(255,255,255,0.14) 0%, transparent 55%)`
              : undefined,
            backgroundSize: grid ? `${size / 4}px ${size / 4}px` : undefined,
          }}
          className="voxel-face"
        />
      ))}
    </div>
  );
}

export default function VoxelCubeCluster() {
  const [modeIndex, setModeIndex] = useState(0);
  const [pulsing, setPulsing] = useState(false);

  const stageRef = useRef<HTMLDivElement | null>(null);
  const outerRef = useRef<HTMLDivElement | null>(null);
  const midRef = useRef<HTMLDivElement | null>(null);
  const innerRef = useRef<HTMLDivElement | null>(null);
  const shardsRef = useRef<HTMLDivElement | null>(null);

  const mode = ORDER[modeIndex];
  const palette = MODES[mode];

  function handleCycle() {
    setModeIndex((idx) => (idx + 1) % ORDER.length);
    setPulsing(true);
    window.setTimeout(() => setPulsing(false), 320);
  }

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let reduceMotion = motionQuery.matches;
    let isVisible = true;
    let isHidden = document.hidden;
    let rafId = 0;

    const rx = 24;
    const ry = -32;
    let mouseX = 0;
    let mouseY = 0;
    let targetMX = 0;
    let targetMY = 0;
    let scrollY = window.scrollY;
    let smoothScroll = scrollY;
    let spin = 0;

    function applyTransforms() {
      const sFactor = Math.min(smoothScroll / 900, 1.8);
      if (outerRef.current) {
        outerRef.current.style.transform = `rotateX(${(rx + mouseY * 18 + sFactor * 42).toFixed(2)}deg) rotateY(${(ry + spin + mouseX * 26 + sFactor * 115).toFixed(2)}deg)`;
      }
      if (midRef.current) {
        midRef.current.style.transform = `rotateX(${(-rx * 0.8 - spin * 0.7 - sFactor * 55).toFixed(2)}deg) rotateY(${(-spin * 1.25 - mouseX * 22 + sFactor * 70).toFixed(2)}deg)`;
      }
      if (innerRef.current) {
        innerRef.current.style.transform = `rotateX(${(spin * 1.5 + mouseY * 28).toFixed(2)}deg) rotateY(${(spin * 1.9 + sFactor * 180).toFixed(2)}deg)`;
      }
      if (shardsRef.current) {
        shardsRef.current.style.transform = `rotateY(${(spin * 0.8 + sFactor * 95).toFixed(2)}deg) rotateZ(${(Math.sin(spin * 0.03) * 6).toFixed(2)}deg)`;
      }
    }

    function loop() {
      if (!isVisible || isHidden || reduceMotion) {
        rafId = 0;
        return;
      }
      spin += 0.24;
      mouseX += (targetMX - mouseX) * 0.07;
      mouseY += (targetMY - mouseY) * 0.07;
      smoothScroll += (scrollY - smoothScroll) * 0.08;
      applyTransforms();
      rafId = requestAnimationFrame(loop);
    }

    function start() {
      if (reduceMotion) {
        applyTransforms();
        return;
      }
      if (!rafId && isVisible && !isHidden) {
        rafId = requestAnimationFrame(loop);
      }
    }

    function stop() {
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
    }

    const observer = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
        if (isVisible) start();
        else stop();
      },
      { threshold: 0.05 }
    );
    observer.observe(stage);

    function onPointerMove(e: PointerEvent) {
      if (e.pointerType === "touch") return;
      targetMX = (e.clientX / Math.max(window.innerWidth, 1) - 0.5) * 2;
      targetMY = (e.clientY / Math.max(window.innerHeight, 1) - 0.5) * -2;
    }

    function onScroll() {
      scrollY = window.scrollY;
      if (reduceMotion) {
        smoothScroll = scrollY;
        applyTransforms();
      }
    }

    function onVisibilityChange() {
      isHidden = document.hidden;
      if (isHidden) stop();
      else start();
    }

    function onMotionChange(e: MediaQueryListEvent) {
      reduceMotion = e.matches;
      stop();
      start();
    }

    applyTransforms();
    start();

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    document.addEventListener("visibilitychange", onVisibilityChange);
    motionQuery.addEventListener("change", onMotionChange);

    return () => {
      stop();
      observer.disconnect();
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("visibilitychange", onVisibilityChange);
      motionQuery.removeEventListener("change", onMotionChange);
    };
  }, []);

  return (
    <div ref={stageRef} className="flex flex-col items-center">
      <button
        type="button"
        onClick={handleCycle}
        aria-label={`Interactive 3D voxel core — click to switch ore resonance (current: ${palette.label})`}
        className="group voxel-scene relative flex h-[300px] w-[300px] cursor-pointer items-center justify-center rounded-sm sm:h-[360px] sm:w-[360px]"
      >
        {/* Subtle static pedestal frame corners */}
        <span
          aria-hidden="true"
          className="voxel-corner left-2 top-2 border-l-2 border-t-2"
          style={{ borderColor: palette.dot }}
        />
        <span
          aria-hidden="true"
          className="voxel-corner right-2 top-2 border-r-2 border-t-2"
          style={{ borderColor: palette.dot }}
        />
        <span
          aria-hidden="true"
          className="voxel-corner bottom-2 left-2 border-b-2 border-l-2"
          style={{ borderColor: palette.dot }}
        />
        <span
          aria-hidden="true"
          className="voxel-corner bottom-2 right-2 border-b-2 border-r-2"
          style={{ borderColor: palette.dot }}
        />

        {/* Subtle ambient back-glow inside the voxel stage */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute h-44 w-44 rounded-full opacity-35 transition-colors duration-300"
          style={{
            background: `radial-gradient(circle, ${palette.core} 0%, transparent 72%)`,
          }}
        />

        {/* Outer wireframe cube */}
        <div
          ref={outerRef}
          style={{
            transformStyle: "preserve-3d",
            transition: pulsing ? "scale 280ms cubic-bezier(0.23, 1, 0.32, 1)" : "scale 360ms cubic-bezier(0.23, 1, 0.32, 1)",
            scale: pulsing ? "1.11" : "1",
          }}
          className="flex items-center justify-center"
        >
          <WireframeCube
            size={188}
            edgeColor={palette.edge}
            faceColor={palette.face}
            grid
          />
        </div>

        {/* Mid counter-rotating wireframe cube */}
        <div
          ref={midRef}
          style={{ transformStyle: "preserve-3d" }}
          className="pointer-events-none absolute flex items-center justify-center"
        >
          <WireframeCube
            size={112}
            edgeColor={mode === "diamond" ? "rgba(34, 197, 94, 0.75)" : "rgba(56, 189, 248, 0.75)"}
            faceColor="rgba(16, 20, 28, 0.28)"
          />
        </div>

        {/* Inner glowing voxel core */}
        <div
          ref={innerRef}
          style={{ transformStyle: "preserve-3d" }}
          className="pointer-events-none absolute flex items-center justify-center"
        >
          <WireframeCube
            size={48}
            edgeColor={palette.dot}
            faceColor={palette.core}
            solid
          />
        </div>

        {/* Orbiting micro-voxel shards */}
        <div
          ref={shardsRef}
          style={{ transformStyle: "preserve-3d" }}
          className="pointer-events-none absolute h-[220px] w-[220px]"
        >
          <div
            style={{
              transform: "translate3d(-12px, 12px, 118px)",
              transformStyle: "preserve-3d",
            }}
            className="absolute left-0 top-0"
          >
            <WireframeCube size={18} edgeColor="#22c55e" faceColor="rgba(34,197,94,0.22)" solid />
          </div>
          <div
            style={{
              transform: "translate3d(14px, 4px, -96px)",
              transformStyle: "preserve-3d",
            }}
            className="absolute bottom-8 right-0"
          >
            <WireframeCube size={16} edgeColor="#38bdf8" faceColor="rgba(56,189,248,0.22)" solid />
          </div>
          <div
            style={{
              transform: "translate3d(-16px, -6px, 64px)",
              transformStyle: "preserve-3d",
            }}
            className="absolute bottom-2 left-6"
          >
            <WireframeCube size={12} edgeColor="#ef4444" faceColor="rgba(239,68,68,0.28)" solid />
          </div>
        </div>
      </button>

      {/* Interactive cube resonance caption */}
      <div className="mt-2 flex items-center gap-3 font-mono text-[11px] text-[#7c8ca3]">
        <span className="inline-flex items-center gap-1.5">
          <span
            className="inline-block h-2 w-2"
            style={{ backgroundColor: palette.dot }}
            aria-hidden="true"
          />
          <span className={palette.text}>{palette.label}</span>
        </span>
        <span aria-hidden="true">·</span>
        <span>click cube to switch</span>
      </div>
    </div>
  );
}
