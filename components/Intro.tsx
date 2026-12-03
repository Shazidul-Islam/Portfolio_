"use client";

import { useEffect, useRef, useState } from "react";

const lines: { t: string; at: number; hot?: boolean }[] = [
  { t: "$ npm run dev", at: 150 },
  { t: "> shazidul-portfolio@1.0.0 dev", at: 650 },
  { t: "✓ 6 sections compiled", at: 1150 },
  { t: "✓ api console online", at: 1600 },
  { t: "✓ ready in 1.4s", at: 2000 },
  { t: "→ hi, I'm Dipon. Scroll down.", at: 2400, hot: true },
];

/**
 * A short "boot sequence" shown once per browser session. The inline script in <head> sets
 * data-intro on <html> (never for reduced motion, deep links or case-study pages), which is
 * what reveals this overlay, so there is no flash and no-JS visitors never see it.
 * Any key, click or tap skips it.
 */
export default function Intro() {
  const [count, setCount] = useState(0);
  const [leaving, setLeaving] = useState(false);
  const [gone, setGone] = useState(false);
  const finished = useRef(false);

  useEffect(() => {
    const root = document.documentElement;
    if (!root.hasAttribute("data-intro")) return;

    const timers: number[] = [];
    const end = () => {
      if (finished.current) return;
      finished.current = true;
      setLeaving(true);
      timers.push(
        window.setTimeout(() => {
          root.removeAttribute("data-intro");
          try {
            sessionStorage.setItem("intro", "1");
          } catch {}
          setGone(true);
          window.dispatchEvent(new Event("intro:done"));
        }, 600),
      );
    };

    lines.forEach((_, i) =>
      timers.push(window.setTimeout(() => setCount(i + 1), lines[i].at)),
    );
    timers.push(window.setTimeout(end, 3300));

    window.addEventListener("keydown", end);
    window.addEventListener("pointerdown", end);
    return () => {
      timers.forEach((t) => window.clearTimeout(t));
      window.removeEventListener("keydown", end);
      window.removeEventListener("pointerdown", end);
    };
  }, []);

  if (gone) return null;

  return (
    <div
      className={`intro bg-[#0b0d10] text-[#e6e8ea] ${leaving ? "intro-leave" : ""}`}
      role="dialog"
      aria-modal="true"
      aria-label="Intro"
    >
      <div className="mx-auto w-full max-w-xl px-6 font-mono text-sm leading-7">
        <div aria-hidden>
          {lines.slice(0, count).map((l) => (
            <p key={l.t} className={l.hot ? "text-[#7ee787]" : "text-[#98a1ab]"}>
              {l.t}
            </p>
          ))}
          <span className="caret inline-block h-4 w-2 translate-y-0.5 bg-[#7ee787]" />
        </div>
        <div className="mt-8 h-px w-full overflow-hidden bg-[#252a31]">
          <div className="intro-bar h-full bg-[#7ee787]" />
        </div>
        <button
          type="button"
          autoFocus
          onClick={() => setLeaving(true)}
          className="mt-4 text-xs text-[#98a1ab] hover:text-[#e6e8ea]"
        >
          Skip intro → <span className="hidden sm:inline">(or press any key)</span>
        </button>
      </div>
    </div>
  );
}
