"use client";

import { useEffect, useRef } from "react";

export default function PixelCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const media = window.matchMedia("(hover: hover) and (pointer: fine)");
    const cursor = cursorRef.current;
    if (!media.matches || !cursor) return;

    const hide = () => {
      cursor.style.opacity = "0";
      document.body.classList.remove("pixel-cursor-active");
    };

    const onPointerMove = (event: PointerEvent) => {
      if (event.pointerType === "touch") return;

      const target = event.target;
      const isTextEntry =
        target instanceof Element &&
        target.closest("input, textarea, select, [contenteditable='true']");

      if (isTextEntry) {
        hide();
        return;
      }

      cursor.style.transform = `translate3d(${event.clientX - 2.5}px, ${event.clientY - 2.5}px, 0)`;
      cursor.style.opacity = "1";
      document.body.classList.add("pixel-cursor-active");
    };

    const onPointerOut = (event: PointerEvent) => {
      if (!event.relatedTarget) hide();
    };

    document.addEventListener("pointermove", onPointerMove);
    window.addEventListener("pointerout", onPointerOut);
    window.addEventListener("blur", hide);

    return () => {
      document.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerout", onPointerOut);
      window.removeEventListener("blur", hide);
      document.body.classList.remove("pixel-cursor-active");
    };
  }, []);

  return <div ref={cursorRef} className="pixel-cursor" aria-hidden="true" />;
}
