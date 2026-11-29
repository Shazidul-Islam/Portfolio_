"use client";

import { flipView, useView } from "@/lib/hooks";

/** Pill switch: "page" (cream editorial) <-> "source" (dark code view). */
export default function ViewToggle() {
  const view = useView();
  const isSource = view === "source";

  return (
    <button
      type="button"
      role="switch"
      aria-checked={isSource}
      aria-label="View source"
      onClick={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        flipView({ x: r.left + r.width / 2, y: r.top + r.height / 2 });
      }}
      className="group relative inline-flex h-9 items-center rounded-full border border-line bg-surface p-0.5 font-mono text-xs transition-colors hover:border-accent"
    >
      <span
        aria-hidden
        className={`absolute top-0.5 bottom-0.5 w-[calc(50%-2px)] rounded-full bg-accent transition-all duration-300 ${
          isSource ? "left-[calc(50%)]" : "left-0.5"
        }`}
      />
      <span
        className={`relative z-10 px-3 transition-colors ${isSource ? "text-muted" : "text-accent-fg"}`}
      >
        page
      </span>
      <span
        className={`relative z-10 px-3 transition-colors ${isSource ? "text-accent-fg" : "text-muted"}`}
      >
        {"</>"}
      </span>
    </button>
  );
}
