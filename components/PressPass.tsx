"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import { site, withBase } from "@/data/site";

// three.js is only downloaded when this section gets close to the screen.
const BadgeScene = dynamic(() => import("./BadgeScene"), { ssr: false });

function Facts({ className = "" }: { className?: string }) {
  return (
    <dl className={`divide-line divide-y font-mono text-xs ${className}`}>
      {site.facts.map((f) => (
        <div key={f.label} className="flex justify-between gap-4 py-2">
          <dt className="text-muted">{f.label}</dt>
          <dd className="text-right">{f.value}</dd>
        </div>
      ))}
    </dl>
  );
}

/** The flat card: shown first, and kept for visitors without WebGL or with reduced motion. */
function StaticCard() {
  return (
    <figure className="border-fg bg-surface mx-auto max-w-sm rotate-[1.2deg] overflow-hidden rounded-2xl border-2 shadow-[8px_8px_0_var(--fg)] transition-transform hover:rotate-0 lg:max-w-none">
      <div className="border-fg flex items-center justify-between border-b-2 px-4 py-2 font-mono text-[11px] tracking-widest uppercase">
        <span>
          <span className="page-only">Press pass</span>
          <span className="source-only">dev.pass</span>
        </span>
        <span className="text-accent">No. {new Date().getFullYear()}</span>
      </div>

      {site.photo ? (
        <Image
          src={withBase(site.photo)}
          alt={`Portrait of ${site.name}`}
          width={690}
          height={862}
          className="aspect-[4/3.4] w-full object-cover object-[50%_28%]"
        />
      ) : (
        <div
          role="img"
          aria-label={`Photo placeholder with the initials ${site.initials}`}
          className="bg-bg relative flex aspect-[4/3] items-center justify-center overflow-hidden"
          style={{
            backgroundImage:
              "repeating-linear-gradient(135deg, transparent 0 14px, color-mix(in srgb, var(--accent) 22%, transparent) 14px 15px)",
          }}
        >
          <span
            className="display text-[9rem] sm:text-[11rem]"
            style={{ lineHeight: 0.8 }}
          >
            {site.initials[0]}
            <em>{site.initials[1]}</em>
          </span>
        </div>
      )}

      <figcaption className="border-fg border-t-2 px-4 py-4">
        <p className="display text-3xl" style={{ lineHeight: 1 }}>
          {site.name}
        </p>
        <Facts className="mt-4" />
      </figcaption>
    </figure>
  );
}

export default function PressPass() {
  const ref = useRef<HTMLDivElement>(null);
  const [mode, setMode] = useState<"static" | "3d">("static");
  const [active, setActive] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const canWebGL = (() => {
      try {
        const c = document.createElement("canvas");
        return !!(c.getContext("webgl2") || c.getContext("webgl"));
      } catch {
        return false;
      }
    })();
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const io = new IntersectionObserver(
      ([entry]) => {
        setActive(entry.isIntersecting);
        if (entry.isIntersecting && canWebGL && !reduceMotion) setMode("3d");
      },
      { rootMargin: "200px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={ref}>
      {mode === "3d" ? (
        <>
          <div
            role="img"
            aria-label={`Interactive 3D ID badge for ${site.name}. Drag it to make it swing.`}
            className="h-[540px] w-full sm:h-[600px]"
          >
            <BadgeScene active={active} />
          </div>
          <p aria-hidden className="text-muted mt-1 text-center font-mono text-xs">
            ↑ grab the badge and fling it
          </p>
          <Facts className="mx-auto mt-4 max-w-sm" />
        </>
      ) : (
        <StaticCard />
      )}
    </div>
  );
}
