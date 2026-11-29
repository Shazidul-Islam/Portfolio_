"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";

// three.js is fetched only after the page has settled, and never for visitors
// without WebGL or who prefer reduced motion (the character is pure decoration).
const MascotScene = dynamic(() => import("./MascotScene"), { ssr: false });

const lines = [
  "Hi, I'm Dipon 👋",
  "Learning Node.js + PostgreSQL",
  "Open to internships!",
  "Poke the tabs below ↓",
];

/** A small 3D cartoon that peeks over the top edge of the API console. */
export default function Mascot() {
  const ref = useRef<HTMLDivElement>(null);
  const hideTimer = useRef<number | undefined>(undefined);
  const greeted = useRef(false);
  const [enabled, setEnabled] = useState(false);
  const [active, setActive] = useState(false);
  const [signal, setSignal] = useState(0);
  const [line, setLine] = useState(0);
  const [bubble, setBubble] = useState(false);

  const say = () => {
    setBubble(true);
    setSignal((s) => s + 1);
    window.clearTimeout(hideTimer.current);
    hideTimer.current = window.setTimeout(() => setBubble(false), 4200);
  };

  // Decide whether to show it at all, then give the page a moment to settle first.
  useEffect(() => {
    const canWebGL = (() => {
      try {
        const c = document.createElement("canvas");
        return !!(c.getContext("webgl2") || c.getContext("webgl"));
      } catch {
        return false;
      }
    })();
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!canWebGL || reduce) return;
    const id = window.setTimeout(() => setEnabled(true), 600);
    return () => window.clearTimeout(id);
  }, []);

  // Render only while visible; wave hello the first time it appears.
  useEffect(() => {
    const el = ref.current;
    if (!enabled || !el) return;
    const io = new IntersectionObserver(([entry]) => {
      setActive(entry.isIntersecting);
      if (entry.isIntersecting && !greeted.current) {
        greeted.current = true;
        say();
      }
    });
    io.observe(el);
    return () => {
      io.disconnect();
      window.clearTimeout(hideTimer.current);
    };
  }, [enabled]);

  return (
    <div
      ref={ref}
      role="img"
      aria-label="A small animated 3D cartoon of Dipon. Click it and it waves."
      className="absolute -top-[160px] right-4 z-0 h-[190px] w-[190px] sm:right-8"
    >
      {enabled && (
        <MascotScene
          active={active}
          signal={signal}
          onPoke={() => {
            setLine((l) => (bubble ? (l + 1) % lines.length : l));
            say();
          }}
        />
      )}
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
    </div>
  );
}
