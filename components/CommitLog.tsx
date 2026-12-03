"use client";

import { useState } from "react";
import type { TimelineItem } from "@/data/experience";

/** A stable fake commit hash, so each role looks like a commit in `git log`. */
function hash(s: string) {
  let h = 5381;
  for (let i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) >>> 0;
  return h.toString(16).padStart(8, "0").slice(0, 7);
}

/** Experience told as `git log`: newest commit first, toggle between --oneline and the full log. */
export default function CommitLog({ items }: { items: TimelineItem[] }) {
  const [full, setFull] = useState(true);

  return (
    <div>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3 font-mono text-xs">
        <p className="text-accent">
          <span aria-hidden>$ </span>git log{full ? "" : " --oneline"}
          <span
            aria-hidden
            className="caret ml-0.5 inline-block h-3 w-1.5 translate-y-0.5 bg-current"
          />
        </p>
        <div
          role="group"
          aria-label="Log format"
          className="border-line flex rounded-full border p-0.5"
        >
          {[
            { label: "full", on: full, set: true },
            { label: "--oneline", on: !full, set: false },
          ].map((o) => (
            <button
              key={o.label}
              type="button"
              aria-pressed={o.on}
              onClick={() => setFull(o.set)}
              className={`rounded-full px-3 py-1 transition-colors ${
                o.on ? "bg-accent text-accent-fg" : "text-muted hover:text-fg"
              }`}
            >
              {o.label}
            </button>
          ))}
        </div>
      </div>

      <ol className="border-line relative ml-2 border-l-2">
        {items.map((item, i) => (
          <li
            key={item.title + item.org}
            className="group relative pb-9 pl-8 last:pb-0 sm:pl-10"
          >
            {/* the graph node */}
            <span
              aria-hidden
              className={`absolute top-1.5 -left-[9px] h-4 w-4 rounded-full border-2 transition-transform group-hover:scale-125 ${
                i === 0 ? "border-accent bg-accent" : "border-accent bg-bg"
              }`}
            />
            {i === 0 && (
              <span
                aria-hidden
                className="bg-accent/30 absolute top-1.5 -left-[9px] h-4 w-4 animate-ping rounded-full motion-reduce:hidden"
              />
            )}

            <p className="text-muted flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs">
              <span className="text-accent">{hash(item.title + item.org)}</span>
              {i === 0 && (
                <span className="border-accent text-accent rounded-full border px-2 py-0.5">
                  HEAD → main
                </span>
              )}
              {item.period && <span>{item.period}</span>}
            </p>

            <h4
              className={`display mt-2 ${full ? "text-2xl sm:text-4xl" : "text-xl sm:text-2xl"}`}
              style={{ lineHeight: 1.1 }}
            >
              {item.title}
            </h4>
            <p className="text-muted mt-1 text-sm">
              <span aria-hidden className="text-accent font-mono">
                @{" "}
              </span>
              {item.org}
            </p>

            {full && item.points && (
              <ul className="mt-4 max-w-3xl space-y-2 text-sm leading-relaxed">
                {item.points.map((p) => (
                  <li key={p} className="bg-accent/5 flex gap-3 rounded-md px-3 py-1.5">
                    <span aria-hidden className="text-accent font-mono">
                      +
                    </span>
                    {p}
                  </li>
                ))}
              </ul>
            )}
          </li>
        ))}
      </ol>
    </div>
  );
}
