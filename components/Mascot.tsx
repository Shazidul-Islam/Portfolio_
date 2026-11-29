"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { withBase } from "@/data/site";

const lines = [
  "Hi, I'm Dipon 👋",
  "Learning Node.js + PostgreSQL",
  "Open to internships!",
  "Poke the tabs below ↓",
];

/** My cartoon self, peeking over the API console. Tilts toward the cursor, bobs, answers a click. */
export default function Mascot() {
  const wrap = useRef<HTMLDivElement>(null);
  const body = useRef<HTMLDivElement>(null);
  const hideTimer = useRef<number | undefined>(undefined);
  const [line, setLine] = useState(0);
  const [bubble, setBubble] = useState(false);
  const [hop, setHop] = useState(0);

  const say = () => {
    setBubble(true);
    setHop((h) => h + 1);
    window.clearTimeout(hideTimer.current);
    hideTimer.current = window.setTimeout(() => setBubble(false), 4200);
  };

  // Greet once, shortly after the page settles.
  useEffect(() => {
    const id = window.setTimeout(say, 900);
    return () => {
      window.clearTimeout(id);
      window.clearTimeout(hideTimer.current);
    };
  }, []);

  // Turn a few degrees toward the cursor (skipped for reduced motion).
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const onMove = (e: PointerEvent) => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const el = body.current;
        if (!el) return;
        const x = (e.clientX / window.innerWidth) * 2 - 1;
        const y = (e.clientY / window.innerHeight) * 2 - 1;
        el.style.transform = `perspective(700px) rotateY(${x * 14}deg) rotateX(${-y * 7}deg)`;
      });
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div
      ref={wrap}
      className="absolute right-4 bottom-full z-0 -mb-12 w-[150px] sm:right-8 sm:w-[165px]"
    >
      <p
        aria-hidden
        className={`border-line bg-surface absolute top-6 right-full w-max max-w-[10.5rem] rounded-xl rounded-br-none border px-3 py-2 font-mono text-xs shadow-sm transition-all duration-300 ${
          bubble
            ? "translate-y-0 opacity-100"
            : "pointer-events-none translate-y-1 opacity-0"
        }`}
      >
        {lines[line]}
      </p>
      <button
        type="button"
        aria-label="Dipon's cartoon. Click it to hear a line."
        onClick={() => {
          setLine((l) => (bubble ? (l + 1) % lines.length : l));
          say();
        }}
        className="mascot-float block w-full cursor-pointer"
      >
        {/* key restarts the hop animation on every poke */}
        <div key={hop} className={hop > 0 ? "mascot-hop" : ""}>
          <div
            ref={body}
            className="transition-transform duration-200 ease-out will-change-transform"
          >
            <Image
              src={withBase("/images/mascot.webp")}
              alt=""
              width={324}
              height={486}
              priority
              draggable={false}
              className="h-auto w-full drop-shadow-[0_10px_14px_rgba(0,0,0,0.25)] select-none"
            />
          </div>
        </div>
      </button>
    </div>
  );
}
