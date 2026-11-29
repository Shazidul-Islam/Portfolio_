"use client";

import { flipView, useView } from "@/lib/hooks";
import DemoFrame from "./DemoFrame";

const facts = [
  ["framework", "Next.js (static export)"],
  ["language", "TypeScript"],
  ["styling", "Tailwind CSS"],
  ["motion", "Framer Motion"],
  ["type", "Instrument Serif + Geist"],
  ["hosting", "Vercel"],
];

/** The portfolio explains itself: flip the whole site between its two views. */
export default function SiteDemo() {
  const view = useView();

  return (
    <DemoFrame
      title="one site, two views"
      note="Your choice is remembered in this browser. No tracking, no backend."
    >
      <button
        type="button"
        onClick={(e) => {
          const r = e.currentTarget.getBoundingClientRect();
          flipView({ x: r.left + r.width / 2, y: r.top + r.height / 2 });
        }}
        className="bg-accent text-accent-fg rounded-full px-5 py-2.5 text-sm font-medium hover:opacity-90"
      >
        Flip to {view === "page" ? "source" : "page"} view
      </button>

      <dl className="mt-4 grid gap-x-6 gap-y-1.5 font-mono text-xs sm:grid-cols-2">
        {facts.map(([k, v]) => (
          <div key={k} className="border-line flex justify-between gap-3 border-b py-1.5">
            <dt className="text-muted">{k}</dt>
            <dd className="text-right">{v}</dd>
          </div>
        ))}
      </dl>
    </DemoFrame>
  );
}
