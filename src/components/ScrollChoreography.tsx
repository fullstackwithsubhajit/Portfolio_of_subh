"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export default function ScrollChoreography() {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      // Multi-layer vertical parallax (compositor transform Y only)
      const parallaxEls = gsap.utils.toArray<HTMLElement>("[data-parallax-speed]");
      parallaxEls.forEach((el) => {
        const speed = Number(el.dataset.parallaxSpeed ?? "0");
        if (!Number.isFinite(speed) || speed === 0) return;

        gsap.to(el, {
          y: () => speed * 240,
          ease: "none",
          scrollTrigger: {
            trigger: el.closest("section") ?? el,
            start: "top bottom",
            end: "bottom top",
            scrub: 0.55,
            invalidateOnRefresh: true,
          },
        });
      });

      // Floating CSS-3D wireframe voxel cubes rotate smoothly on scroll
      const spinCubes = gsap.utils.toArray<HTMLElement>("[data-voxel-spin]");
      spinCubes.forEach((cube, i) => {
        const dir = i % 2 === 0 ? 1 : -1;
        gsap.to(cube, {
          rotationX: 22 + dir * 190,
          rotationY: -28 + dir * 270,
          ease: "none",
          scrollTrigger: {
            trigger: cube.closest("section") ?? cube,
            start: "top bottom",
            end: "bottom top",
            scrub: 0.6,
          },
        });
      });

      // Section lead reveals
      const reveals = gsap.utils.toArray<HTMLElement>("[data-reveal='up']");
      reveals.forEach((el) => {
        gsap.from(el, {
          opacity: 0,
          y: 22,
          duration: 0.62,
          ease: "power3.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: el,
            start: "top 86%",
            once: true,
          },
        });
      });

      // Non-uniform shrinking stagger offsets for voxel card groups
      const groups = gsap.utils.toArray<HTMLElement>("[data-stagger-group]");
      groups.forEach((group) => {
        const items = Array.from(
          group.querySelectorAll<HTMLElement>("[data-stagger-item]")
        );
        if (items.length === 0) return;

        const offsets = [0, 0.08, 0.135, 0.18, 0.215];
        items.forEach((item, idx) => {
          const delay = offsets[idx] ?? 0.215 + (idx - 4) * 0.03;
          gsap.from(item, {
            opacity: 0,
            y: idx === 0 ? 22 : 16,
            duration: 0.58,
            delay,
            ease: "power3.out",
            clearProps: "transform,opacity",
            scrollTrigger: {
              trigger: group,
              start: "top 85%",
              once: true,
            },
          });
        });
      });
    });

    return () => {
      mm.revert();
    };
  }, []);

  return null;
}
