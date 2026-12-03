"use client";

import { useEffect, useRef } from "react";

const INTERACTIVE = "a, button, summary, input, textarea, select, [role='button'], label";

/**
 * A soft ring that trails the pointer and swells over anything clickable.
 * Added on top of the normal cursor (which stays), only for fine pointers
 * and never for reduced motion.
 */
export default function CursorRing() {
  const ring = useRef<HTMLDivElement>(null);
  const dot = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const r = ring.current;
    const d = dot.current;
    if (!fine || reduce || !r || !d) return;

    let x = -100;
    let y = -100;
    let rx = -100;
    let ry = -100;
    let scale = 1;
    let target = 1;
    let raf = 0;
    let shown = false;

    const onMove = (e: PointerEvent) => {
      x = e.clientX;
      y = e.clientY;
      if (!shown) {
        shown = true;
        rx = x;
        ry = y;
        r.style.opacity = "1";
        d.style.opacity = "1";
      }
      const el = e.target as Element | null;
      target = el?.closest?.(INTERACTIVE) ? 1.9 : 1;
    };
    const onLeave = () => {
      shown = false;
      r.style.opacity = "0";
      d.style.opacity = "0";
    };
    const onDown = () => (target = 0.7);
    const onUp = () => (target = 1);

    const tick = () => {
      rx += (x - rx) * 0.18;
      ry += (y - ry) * 0.18;
      scale += (target - scale) * 0.2;
      r.style.transform = `translate3d(${rx - 18}px, ${ry - 18}px, 0) scale(${scale})`;
      d.style.transform = `translate3d(${x - 3}px, ${y - 3}px, 0)`;
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerdown", onDown);
    window.addEventListener("pointerup", onUp);
    document.documentElement.addEventListener("pointerleave", onLeave);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      document.documentElement.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    <>
      <div
        ref={ring}
        aria-hidden
        className="border-accent pointer-events-none fixed top-0 left-0 z-[90] h-9 w-9 rounded-full border opacity-0 transition-opacity duration-300 max-md:hidden print:hidden"
      />
      <div
        ref={dot}
        aria-hidden
        className="bg-accent pointer-events-none fixed top-0 left-0 z-[90] h-1.5 w-1.5 rounded-full opacity-0 transition-opacity duration-300 max-md:hidden print:hidden"
      />
    </>
  );
}
