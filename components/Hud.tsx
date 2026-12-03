"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

const sections = ["about", "projects", "achievements", "skills", "experience", "contact"];

/** Scroll progress bar plus a small readout: Dhaka time, section counter and scroll %. */
export default function Hud() {
  const pathname = usePathname();
  const bar = useRef<HTMLDivElement>(null);
  const [state, setState] = useState({ idx: 0, pct: 0 });
  const [time, setTime] = useState("");

  useEffect(() => {
    const tick = () =>
      setTime(
        new Intl.DateTimeFormat("en-GB", {
          hour: "2-digit",
          minute: "2-digit",
          hour12: false,
          timeZone: "Asia/Dhaka",
        }).format(new Date()),
      );
    tick();
    const id = window.setInterval(tick, 20000);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const p = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      if (bar.current) bar.current.style.transform = `scaleX(${p})`;

      let idx = 0;
      if (pathname === "/") {
        sections.forEach((id, i) => {
          const el = document.getElementById(id);
          if (el && el.getBoundingClientRect().top < window.innerHeight * 0.45)
            idx = i + 1;
        });
      }
      const pct = Math.round(p * 100);
      setState((s) => (s.idx === idx && s.pct === pct ? s : { idx, pct }));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [pathname]);

  const name = state.idx === 0 ? "top" : sections[state.idx - 1];

  return (
    <>
      <div
        aria-hidden
        className="pointer-events-none fixed top-0 right-0 left-0 z-[70] h-0.5 print:hidden"
      >
        <div
          ref={bar}
          className="bg-accent h-full origin-left"
          style={{ transform: "scaleX(0)" }}
        />
      </div>
      {pathname === "/" && (
        <p
          aria-hidden
          className="text-muted border-line bg-surface/85 pointer-events-none fixed bottom-4 left-5 z-40 hidden rounded-full border px-3 py-1 font-mono text-[11px] tracking-wide backdrop-blur sm:block lg:left-14 print:hidden"
        >
          DHK {time || "--:--"} · {String(state.idx).padStart(2, "0")}/
          {String(sections.length).padStart(2, "0")} {name} ·{" "}
          {String(state.pct).padStart(2, "0")}%
        </p>
      )}
    </>
  );
}
