"use client";

import { Children, useEffect, useRef } from "react";

/**
 * Sections stack like a deck of cards: as the next section rises, the one under it holds still,
 * shrinks a little and fades, and the new one slides over it with rounded top corners.
 * Each layer sticks once its bottom reaches the bottom of the screen, so tall sections still
 * scroll fully before being covered. Disabled for reduced motion (plain page flow).
 */
export default function ScrollStack({ children }: { children: React.ReactNode }) {
  const items = Children.toArray(children);
  const wraps = useRef<(HTMLDivElement | null)[]>([]);
  const inners = useRef<(HTMLDivElement | null)[]>([]);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const wrapEls = wraps.current;
    const innerEls = inners.current;
    wrapEls.forEach((w, i) => {
      if (w) {
        w.style.position = "sticky";
        w.style.zIndex = String(i + 1);
      }
    });

    const size = () => {
      const vh = window.innerHeight;
      wrapEls.forEach((w, i) => {
        const inner = innerEls[i];
        if (!w || !inner) return;
        const h = inner.offsetHeight;
        w.style.top = `${Math.min(0, vh - h)}px`;
        // shrink around the part of the section that is actually on screen
        inner.style.transformOrigin = `50% ${Math.max(h - vh / 2, h / 2)}px`;
      });
    };

    let raf = 0;
    const paint = () => {
      raf = 0;
      const vh = window.innerHeight;
      innerEls.forEach((inner, i) => {
        const next = wrapEls[i + 1];
        if (!inner || !next) return;
        const p = Math.min(1, Math.max(0, 1 - next.getBoundingClientRect().top / vh));
        inner.style.transform = p > 0 ? `scale(${1 - 0.06 * p})` : "";
        inner.style.opacity = String(1 - 0.55 * p);
      });
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(paint);
    };
    const onResize = () => {
      size();
      onScroll();
    };

    size();
    paint();
    const ro = new ResizeObserver(onResize);
    innerEls.forEach((el) => el && ro.observe(el));
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);
    return () => {
      ro.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      if (raf) cancelAnimationFrame(raf);
      wrapEls.forEach((w, i) => {
        if (w) {
          w.style.top = "";
          w.style.position = "";
          w.style.zIndex = "";
        }
        const inner = innerEls[i];
        if (inner) {
          inner.style.transform = "";
          inner.style.opacity = "";
          inner.style.transformOrigin = "";
        }
      });
    };
  }, []);

  return (
    <>
      {items.map((child, i) => (
        <div
          key={i}
          ref={(el) => {
            wraps.current[i] = el;
          }}
          className={`bg-bg ${
            i > 0
              ? "border-line rounded-t-[1.75rem] border-t shadow-[0_-24px_40px_-24px_rgba(0,0,0,0.3)] sm:rounded-t-[2.5rem]"
              : ""
          }`}
        >
          <div
            ref={(el) => {
              inners.current[i] = el;
            }}
            className="will-change-transform"
          >
            {child}
          </div>
        </div>
      ))}
    </>
  );
}
