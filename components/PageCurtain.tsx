"use client";

import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { projects } from "@/data/projects";

type Phase = "idle" | "cover" | "reveal";

const BASE = (process.env.NEXT_PUBLIC_BASE_PATH ?? "").replace(/\/+$/, "");
const EASE = "cubic-bezier(0.76, 0, 0.24, 1)";

const labelFor = (path: string) => {
  if (path === "/" || path === "") return "Home";
  const slug = path.match(/^\/projects\/([^/]+)/)?.[1];
  return projects.find((p) => p.slug === slug)?.title ?? "Next page";
};

/**
 * A curtain wipe between pages: two panels rise over the screen, the new page loads
 * underneath, then they lift away. Only for same-site links that change the page
 * (hash links and same-page jumps scroll as usual), never for reduced motion.
 */
export default function PageCurtain() {
  const router = useRouter();
  const pathname = usePathname();
  const [phase, setPhase] = useState<Phase>("idle");
  const [label, setLabel] = useState("");
  const [target, setTarget] = useState("");
  const phaseRef = useRef<Phase>("idle");
  const timers = useRef<number[]>([]);

  const set = (p: Phase) => {
    phaseRef.current = p;
    setPhase(p);
  };
  const later = (fn: () => void, ms: number) => {
    timers.current.push(window.setTimeout(fn, ms));
  };

  useEffect(() => {
    const list = timers.current;
    const onClick = (e: MouseEvent) => {
      if (
        e.defaultPrevented ||
        e.button !== 0 ||
        e.metaKey ||
        e.ctrlKey ||
        e.shiftKey ||
        e.altKey
      )
        return;
      if (phaseRef.current !== "idle") return;
      const a = (e.target as Element | null)?.closest?.("a");
      if (!a || (a.target && a.target !== "_self") || a.hasAttribute("download")) return;
      const url = new URL(a.href, window.location.href);
      if (url.origin !== window.location.origin) return;
      if (url.pathname === window.location.pathname) return; // same page: normal scroll
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      e.preventDefault();
      e.stopPropagation();
      const path =
        BASE && url.pathname.startsWith(BASE)
          ? url.pathname.slice(BASE.length) || "/"
          : url.pathname;
      setLabel(labelFor(path));
      setTarget(path);
      set("cover");
      later(() => router.push(path + url.search + url.hash), 650);
      // if the page never changes, don't leave the curtain stuck
      later(() => {
        if (phaseRef.current === "cover") set("reveal");
      }, 3500);
    };
    document.addEventListener("click", onClick, true);
    return () => {
      document.removeEventListener("click", onClick, true);
      list.forEach(clearTimeout);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // The new page is in: lift the curtain.
  useEffect(() => {
    if (phaseRef.current !== "cover") return;
    later(() => set("reveal"), 250);
  }, [pathname]);

  useEffect(() => {
    if (phase !== "reveal") return;
    const id = window.setTimeout(() => set("idle"), 1000);
    return () => window.clearTimeout(id);
  }, [phase]);

  const y = phase === "cover" ? "0%" : phase === "reveal" ? "-100%" : "100%";
  const anim = phase === "idle" ? "none" : `transform 0.62s ${EASE}`;

  return (
    <div
      aria-hidden
      className={`fixed inset-0 z-[110] overflow-hidden ${phase === "idle" ? "pointer-events-none" : ""}`}
      style={{ visibility: phase === "idle" ? "hidden" : "visible" }}
    >
      {/* leading accent panel */}
      <div
        className="bg-accent absolute inset-0"
        style={{
          transform: `translateY(${y})`,
          transition: anim,
          transitionDelay: phase === "reveal" ? "0.1s" : "0s",
        }}
      />
      {/* main panel with the destination */}
      <div
        className="bg-fg text-bg absolute inset-0 flex flex-col items-center justify-center px-6 text-center"
        style={{
          transform: `translateY(${y})`,
          transition: anim,
          transitionDelay: phase === "cover" ? "0.1s" : "0s",
        }}
      >
        <p className="font-mono text-xs opacity-60">
          GET {target}
          <span className="caret ml-1 inline-block h-3 w-1.5 translate-y-0.5 bg-current" />
        </p>
        <p className="display mt-4 text-5xl sm:text-7xl" style={{ lineHeight: 1 }}>
          {label}
        </p>
      </div>
    </div>
  );
}
