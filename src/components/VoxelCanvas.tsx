"use client";

import { useEffect, useRef } from "react";

interface VoxelParticle {
  x: number;
  y: number;
  vy: number;
  vx: number;
  size: number;
  alpha: number;
  depth: number;
  color: "emerald" | "diamond" | "redstone" | "slate";
  hollow: boolean;
}

interface PixelWave {
  x: number;
  y: number;
  radius: number;
  maxRadius: number;
  speed: number;
  leadColor: [number, number, number];
  trailColor: [number, number, number];
}

const PARTICLE_COUNT = 42;
const MAX_RIPPLES = 3;
const GRID_SIZE = 64;
const ACTIVE_CELL_SIZE = GRID_SIZE * 0.75;
const GLOW_W = 192;
const GLOW_H = 108;

const WAVE_PALETTES: Array<{
  lead: [number, number, number];
  trail: [number, number, number];
}> = [
  { lead: [34, 197, 94], trail: [56, 189, 248] },   // Emerald -> Diamond
  { lead: [56, 189, 248], trail: [34, 197, 94] },   // Diamond -> Emerald
  { lead: [239, 68, 68], trail: [56, 189, 248] },   // Redstone -> Diamond
];

export default function VoxelCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: false });
    if (!ctx) return;

    const glowCanvas = document.createElement("canvas");
    glowCanvas.width = GLOW_W;
    glowCanvas.height = GLOW_H;
    const gCtx = glowCanvas.getContext("2d");
    if (!gCtx) return;

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let reduceMotion = motionQuery.matches;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 1.5);

    const pointer = {
      x: width * 0.65,
      y: height * 0.35,
      targetX: width * 0.65,
      targetY: height * 0.35,
      active: false,
    };
    let gridPointerX = pointer.x;
    let gridPointerY = pointer.y;

    let scrollY = window.scrollY;
    let smoothScrollY = scrollY;
    let rafId = 0;
    let isHidden = document.hidden;
    let lastTime = performance.now();

    const particles: VoxelParticle[] = [];
    const waves: PixelWave[] = [];
    let waveColorIdx = 0;

    function initParticles() {
      particles.length = 0;
      for (let i = 0; i < PARTICLE_COUNT; i++) {
        const r = Math.random();
        const color: VoxelParticle["color"] =
          r > 0.78 ? "emerald" : r > 0.56 ? "diamond" : r > 0.48 ? "redstone" : "slate";
        const depth = Math.random() > 0.45 ? 0.4 : 0.85;
        particles.push({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.14 * depth,
          vy: -(0.14 + Math.random() * 0.24) * depth,
          size: depth > 0.6 ? 4 + Math.floor(Math.random() * 5) : 3 + Math.floor(Math.random() * 3),
          alpha: depth > 0.6 ? 0.3 + Math.random() * 0.28 : 0.14 + Math.random() * 0.18,
          depth,
          color,
          hollow: Math.random() > 0.45,
        });
      }
    }

    function resize() {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas!.width = Math.round(width * dpr);
      canvas!.height = Math.round(height * dpr);
      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (particles.length === 0) initParticles();
    }

    function drawAmbientGlow(timeSec: number) {
      gCtx!.fillStyle = "#0b0d12";
      gCtx!.fillRect(0, 0, GLOW_W, GLOW_H);

      const nx = pointer.x / Math.max(width, 1);
      const ny = pointer.y / Math.max(height, 1);

      // Emerald biome ambient wash
      const eX = (0.2 + nx * 0.4 + Math.sin(timeSec * 0.16) * 0.05) * GLOW_W;
      const eY = (0.22 + ny * 0.28 + Math.cos(timeSec * 0.12) * 0.05) * GLOW_H;
      const g1 = gCtx!.createRadialGradient(eX, eY, 0, eX, eY, GLOW_W * 0.46);
      g1.addColorStop(0, "rgba(34, 197, 94, 0.12)");
      g1.addColorStop(0.5, "rgba(21, 128, 61, 0.045)");
      g1.addColorStop(1, "rgba(11, 13, 18, 0)");
      gCtx!.fillStyle = g1;
      gCtx!.fillRect(0, 0, GLOW_W, GLOW_H);

      // Diamond-cyan ambient wash
      const dX = (0.78 - nx * 0.2 + Math.cos(timeSec * 0.14) * 0.06) * GLOW_W;
      const dY = (0.48 + (0.5 - ny) * 0.18 + Math.sin(timeSec * 0.15) * 0.05) * GLOW_H;
      const g2 = gCtx!.createRadialGradient(dX, dY, 0, dX, dY, GLOW_W * 0.48);
      g2.addColorStop(0, "rgba(56, 189, 248, 0.11)");
      g2.addColorStop(0.5, "rgba(14, 116, 144, 0.04)");
      g2.addColorStop(1, "rgba(11, 13, 18, 0)");
      gCtx!.fillStyle = g2;
      gCtx!.fillRect(0, 0, GLOW_W, GLOW_H);

      // Subtle redstone deep-cave warmth near lower edge
      const rX = (0.52 + Math.sin(timeSec * 0.11) * 0.09) * GLOW_W;
      const rY = 0.92 * GLOW_H;
      const g3 = gCtx!.createRadialGradient(rX, rY, 0, rX, rY, GLOW_W * 0.34);
      g3.addColorStop(0, "rgba(239, 68, 68, 0.065)");
      g3.addColorStop(1, "rgba(11, 13, 18, 0)");
      gCtx!.fillStyle = g3;
      gCtx!.fillRect(0, 0, GLOW_W, GLOW_H);

      ctx!.imageSmoothingEnabled = true;
      ctx!.drawImage(glowCanvas, 0, 0, width, height);
    }

    function drawInteractiveGrid() {
      if (!pointer.active) return;
      const scrollOffset = ((smoothScrollY * 0.25) % GRID_SIZE + GRID_SIZE) % GRID_SIZE;
      const cellX = Math.floor(gridPointerX / GRID_SIZE) * GRID_SIZE;
      const cellY = Math.floor((gridPointerY + scrollOffset) / GRID_SIZE) * GRID_SIZE - scrollOffset;
      const activeInset = (GRID_SIZE - ACTIVE_CELL_SIZE) / 2;

      // Active block selection outline (Minecraft block highlight feel)
      ctx!.strokeStyle = "rgba(34, 197, 94, 0.32)";
      ctx!.fillStyle = "rgba(34, 197, 94, 0.045)";
      ctx!.lineWidth = 1;
      ctx!.fillRect(
        cellX + activeInset + 0.5,
        cellY + activeInset + 0.5,
        ACTIVE_CELL_SIZE - 1,
        ACTIVE_CELL_SIZE - 1
      );
      ctx!.strokeRect(
        cellX + activeInset + 0.5,
        cellY + activeInset + 0.5,
        ACTIVE_CELL_SIZE - 1,
        ACTIVE_CELL_SIZE - 1
      );

      // Subtle neighboring cross cells
      ctx!.strokeStyle = "rgba(56, 189, 248, 0.12)";
      ctx!.fillStyle = "rgba(56, 189, 248, 0.02)";
      const neighbors = [
        [cellX - GRID_SIZE, cellY],
        [cellX + GRID_SIZE, cellY],
        [cellX, cellY - GRID_SIZE],
        [cellX, cellY + GRID_SIZE],
      ];
      for (const [nx, ny] of neighbors) {
        ctx!.fillRect(nx + 0.5, ny + 0.5, GRID_SIZE - 1, GRID_SIZE - 1);
        ctx!.strokeRect(nx + 0.5, ny + 0.5, GRID_SIZE - 1, GRID_SIZE - 1);
      }
    }

    function renderFrame(now: number, staticOnly = false) {
      const dt = Math.min((now - lastTime) / 16.667, 2.5);
      lastTime = now;

      if (!staticOnly) {
        pointer.x += (pointer.targetX - pointer.x) * 0.08;
        pointer.y += (pointer.targetY - pointer.y) * 0.08;
        const gridEase = 1 - Math.pow(0.8, dt);
        gridPointerX += (pointer.targetX - gridPointerX) * gridEase;
        gridPointerY += (pointer.targetY - gridPointerY) * gridEase;
        smoothScrollY += (scrollY - smoothScrollY) * 0.1;
      }

      drawAmbientGlow(staticOnly ? 1.8 : now * 0.001);
      if (!staticOnly) drawInteractiveGrid();

      const parallaxBase = smoothScrollY * 0.16;

      // Floating voxel squares
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        if (!staticOnly) {
          p.x += p.vx * dt;
          p.y += p.vy * dt;
          if (p.y < -20) {
            p.y = height + 16;
            p.x = Math.random() * width;
          }
          if (p.x < -20) p.x = width + 16;
          else if (p.x > width + 20) p.x = -16;
        }

        const sy = ((p.y - parallaxBase * p.depth) % height + height) % height;
        const rgba =
          p.color === "emerald"
            ? `rgba(34, 197, 94, ${p.alpha.toFixed(3)})`
            : p.color === "diamond"
            ? `rgba(56, 189, 248, ${p.alpha.toFixed(3)})`
            : p.color === "redstone"
            ? `rgba(239, 68, 68, ${(p.alpha * 0.88).toFixed(3)})`
            : `rgba(148, 163, 184, ${(p.alpha * 0.7).toFixed(3)})`;

        if (p.hollow) {
          ctx!.strokeStyle = rgba;
          ctx!.lineWidth = 1;
          ctx!.strokeRect(Math.round(p.x) + 0.5, Math.round(sy) + 0.5, p.size, p.size);
        } else {
          ctx!.fillStyle = rgba;
          ctx!.fillRect(Math.round(p.x), Math.round(sy), p.size, p.size);
        }
      }

      // Propagating fluid pixel waves across the deepslate grid
      if (!staticOnly && waves.length > 0) {
        const scrollOffset = ((smoothScrollY * 0.25) % GRID_SIZE + GRID_SIZE) % GRID_SIZE;
        const bandWidth = GRID_SIZE * 1.45;
        const trailOffset = GRID_SIZE * 1.1;

        for (let w = waves.length - 1; w >= 0; w--) {
          const wave = waves[w];
          wave.radius += wave.speed * dt;
          // Gentle fluid deceleration as the wave broadens
          wave.speed = Math.max(4.6, wave.speed * Math.pow(0.988, dt));

          const progress = wave.radius / wave.maxRadius;
          if (progress >= 1) {
            waves.splice(w, 1);
            continue;
          }

          const fade = Math.pow(1 - progress, 1.35);
          const outerReach = wave.radius + bandWidth;
          const minCol = Math.max(0, Math.floor((wave.x - outerReach) / GRID_SIZE));
          const maxCol = Math.min(Math.ceil(width / GRID_SIZE), Math.ceil((wave.x + outerReach) / GRID_SIZE));
          const minRow = Math.max(-1, Math.floor((wave.y + scrollOffset - outerReach) / GRID_SIZE));
          const maxRow = Math.min(Math.ceil((height + scrollOffset) / GRID_SIZE), Math.ceil((wave.y + scrollOffset + outerReach) / GRID_SIZE));

          ctx!.lineWidth = 1;
          for (let row = minRow; row <= maxRow; row++) {
            const cy = row * GRID_SIZE - scrollOffset;
            const centerY = cy + GRID_SIZE * 0.5;
            const dy = centerY - wave.y;

            for (let col = minCol; col <= maxCol; col++) {
              const cx = col * GRID_SIZE;
              const centerX = cx + GRID_SIZE * 0.5;
              const dx = centerX - wave.x;
              const dist = Math.hypot(dx, dy);

              const leadDelta = Math.abs(dist - wave.radius);
              const trailDelta = Math.abs(dist - (wave.radius - trailOffset));

              if (leadDelta < bandWidth) {
                const crest = 1 - leadDelta / bandWidth;
                const intensity = crest * crest * fade;
                if (intensity > 0.025) {
                  const inset = Math.round((1 - crest) * 11);
                  const size = GRID_SIZE - inset * 2;
                  const [lr, lg, lb] = wave.leadColor;
                  ctx!.fillStyle = `rgba(${lr}, ${lg}, ${lb}, ${(intensity * 0.22).toFixed(3)})`;
                  ctx!.strokeStyle = `rgba(${lr}, ${lg}, ${lb}, ${(intensity * 0.62).toFixed(3)})`;
                  ctx!.fillRect(cx + inset + 0.5, cy + inset + 0.5, size - 1, size - 1);
                  ctx!.strokeRect(cx + inset + 0.5, cy + inset + 0.5, size - 1, size - 1);
                }
              } else if (wave.radius > trailOffset && trailDelta < bandWidth * 0.78) {
                const crest = 1 - trailDelta / (bandWidth * 0.78);
                const intensity = crest * crest * fade * 0.68;
                if (intensity > 0.02) {
                  const inset = Math.round(6 + (1 - crest) * 12);
                  const size = GRID_SIZE - inset * 2;
                  const [tr, tg, tb] = wave.trailColor;
                  ctx!.fillStyle = `rgba(${tr}, ${tg}, ${tb}, ${(intensity * 0.16).toFixed(3)})`;
                  ctx!.strokeStyle = `rgba(${tr}, ${tg}, ${tb}, ${(intensity * 0.42).toFixed(3)})`;
                  ctx!.fillRect(cx + inset + 0.5, cy + inset + 0.5, size - 1, size - 1);
                  ctx!.strokeRect(cx + inset + 0.5, cy + inset + 0.5, size - 1, size - 1);
                }
              }
            }
          }
        }
      }
    }

    function loop(now: number) {
      if (isHidden || reduceMotion) {
        rafId = 0;
        return;
      }
      renderFrame(now, false);
      rafId = requestAnimationFrame(loop);
    }

    function start() {
      if (reduceMotion) {
        renderFrame(performance.now(), true);
        return;
      }
      if (!rafId && !isHidden) {
        lastTime = performance.now();
        rafId = requestAnimationFrame(loop);
      }
    }

    function stop() {
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
    }

    function onPointerMove(e: PointerEvent) {
      if (e.pointerType === "touch") return;
      pointer.targetX = e.clientX;
      pointer.targetY = e.clientY;
      pointer.active = true;
    }

    function onPointerDown(e: PointerEvent) {
      if (reduceMotion || isHidden) return;
      if (waves.length >= MAX_RIPPLES) waves.shift();

      const ox = e.clientX;
      const oy = e.clientY;
      // Expand far enough to wash smoothly past the farthest corner of the viewport
      const farX = Math.max(ox, width - ox);
      const farY = Math.max(oy, height - oy);
      const maxRadius = Math.hypot(farX, farY) + GRID_SIZE * 1.5;

      const palette = WAVE_PALETTES[waveColorIdx % WAVE_PALETTES.length];
      waveColorIdx += 1;

      waves.push({
        x: ox,
        y: oy,
        radius: 8,
        maxRadius,
        speed: 13.5,
        leadColor: palette.lead,
        trailColor: palette.trail,
      });
    }

    function onPointerLeave() {
      pointer.active = false;
    }

    function onScroll() {
      scrollY = window.scrollY;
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

    resize();
    start();

    window.addEventListener("resize", resize, { passive: true });
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerdown", onPointerDown, { passive: true });
    document.addEventListener("pointerleave", onPointerLeave, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    document.addEventListener("visibilitychange", onVisibilityChange);
    motionQuery.addEventListener("change", onMotionChange);

    return () => {
      stop();
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("pointerleave", onPointerLeave);
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("visibilitychange", onVisibilityChange);
      motionQuery.removeEventListener("change", onMotionChange);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 h-full w-full"
    />
  );
}
