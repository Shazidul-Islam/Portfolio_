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

    // Hash links: a layer that is stuck reports its *stuck* position, so the browser's own
    // anchor jump would stay put. Work out where the section sits in the normal flow instead.
    const onAnchor = (e: MouseEvent) => {
      if (
        e.defaultPrevented ||
        e.button !== 0 ||
        e.metaKey ||
        e.ctrlKey ||
        e.shiftKey ||
        e.altKey
      )
        return;
      const a = (e.target as Element | null)?.closest?.("a");
      if (!a || (a.target && a.target !== "_self")) return;
      const url = new URL(a.href, window.location.href);
      if (
        url.origin !== window.location.origin ||
        url.pathname !== window.location.pathname
      )
        return;
      if (!url.hash) return;
      const el = document.getElementById(decodeURIComponent(url.hash.slice(1)));
      const idx = wrapEls.findIndex((w) => w && el && w.contains(el));
      if (!el || idx < 0) return;

      e.preventDefault(); // Next's <Link> sees this and leaves the jump to us
      const go = () => {
        let top =
          (wrapEls[0]?.parentElement?.getBoundingClientRect().top ?? 0) + window.scrollY;
        for (let i = 0; i < idx; i++) top += wrapEls[i]?.offsetHeight ?? 0;
        let offset = 0;
        for (
          let n: HTMLElement | null = el;
          n && n !== wrapEls[idx];
          n = n.offsetParent as HTMLElement | null
        )
          offset += n.offsetTop;
        window.scrollTo({ top: top + offset - 80, behavior: "smooth" });
      };
      // the mobile menu sits in the header and shifts the page as it closes: measure after it has
      if (document.getElementById("mobile-menu")) window.setTimeout(go, 340);
      else go();
      history.pushState(null, "", url.hash);
    };

    size();
    paint();
    const ro = new ResizeObserver(onResize);
    innerEls.forEach((el) => el && ro.observe(el));
    document.addEventListener("click", onAnchor, true);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);
    return () => {
      ro.disconnect();
      document.removeEventListener("click", onAnchor, true);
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
