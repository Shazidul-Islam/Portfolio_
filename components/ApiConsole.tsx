"use client";

import { useEffect, useState } from "react";
import { site } from "@/data/site";
import { skills } from "@/data/skills";
import { usePrefersReducedMotion } from "@/lib/hooks";

// Everything the console "returns" is built from the data files, so it never drifts from the rest of the site.
const group = (title: string) =>
  skills.find((g) => g.title === title)?.items.map((s) => s.name) ?? [];

const endpoints = [
  {
    path: "/profile",
    body: {
      name: site.name,
      studying: "BSc in Computer Science & Engineering",
      university: "AIUB",
      cgpa: 3.83,
      deans_list: 3,
      location: site.location,
    },
  },
  {
    path: "/now",
    body: {
      learning: site.learning,
      working_at: "Elorva Perfume",
      looking_for: site.seeking,
      open_to_work: true,
    },
  },
  {
    path: "/stack",
    body: {
      languages: group("Languages"),
      backend: group("Backend"),
      frontend: group("Frontend"),
    },
  },
  {
    path: "/contact",
    body: {
      email: site.email,
      github: site.links.github.replace("https://", ""),
      linkedin: site.links.linkedin.replace("https://www.", "").replace(/\/$/, ""),
    },
  },
];

// Pretty JSON, but short arrays stay on one line so the console stays compact.
const pretty = (o: unknown) =>
  JSON.stringify(o, null, 2).replace(
    /\[\n\s*([^\]]*?)\n\s*\]/g,
    (_, inner: string) => `[${inner.split(/,\n\s*/).join(", ")}]`,
  );

// Wrap JSON tokens in colored spans: keys, strings, numbers/booleans.
function highlight(line: string) {
  const out: React.ReactNode[] = [];
  const re = /("(?:[^"\\]|\\.)*"?)(\s*:)?|(\b\d+(?:\.\d+)?\b|true|false|null)/g;
  let last = 0;
  let m: RegExpExecArray | null;
  let i = 0;
  while ((m = re.exec(line))) {
    if (m.index > last) out.push(line.slice(last, m.index));
    const cls = m[3] ? "text-code-num" : m[2] ? "text-code-key" : "text-code-str";
    out.push(
      <span key={i++} className={cls}>
        {m[1] ?? m[3]}
      </span>,
    );
    if (m[2]) out.push(m[2]);
    last = m.index + m[0].length;
  }
  if (last < line.length) out.push(line.slice(last));
  return out;
}

/** Types its text out once on mount (instantly if the visitor prefers reduced motion). */
function Typed({ text, instant }: { text: string; instant: boolean }) {
  const [n, setN] = useState(instant ? text.length : 0);

  useEffect(() => {
    if (instant) return;
    const id = setInterval(() => {
      setN((c) => {
        if (c >= text.length) {
          clearInterval(id);
          return c;
        }
        return c + 3;
      });
    }, 14);
    return () => clearInterval(id);
  }, [text, instant]);

  const shown = text.slice(0, n);
  const done = n >= text.length;
  return (
    <>
      {shown.split("\n").map((line, i, arr) => (
        <div key={i}>
          {highlight(line)}
          {i === arr.length - 1 && !done && <span className="caret text-accent">▍</span>}
        </div>
      ))}
    </>
  );
}

export default function ApiConsole() {
  const [active, setActive] = useState(0);
  const reduce = usePrefersReducedMotion();
  const maxLines = Math.max(...endpoints.map((e) => pretty(e.body).split("\n").length));
  const text = pretty(endpoints[active].body);

  return (
    <div className="border-line bg-surface overflow-hidden rounded-2xl border shadow-[0_1px_0_var(--line),0_24px_60px_-30px_color-mix(in_srgb,var(--fg)_40%,transparent)]">
      {/* window chrome */}
      <div className="border-line flex items-center gap-2 border-b px-4 py-3">
        <span aria-hidden className="bg-accent h-2.5 w-2.5 rounded-full" />
        <span aria-hidden className="bg-line h-2.5 w-2.5 rounded-full" />
        <span aria-hidden className="bg-line h-2.5 w-2.5 rounded-full" />
        <p className="text-muted ml-2 truncate font-mono text-xs">
          <span className="text-accent">GET</span> /dipon{endpoints[active].path}
        </p>
      </div>

      {/* endpoint tabs */}
      <div
        role="group"
        aria-label="API endpoints"
        className="border-line flex gap-1 overflow-x-auto border-b px-2 py-2"
      >
        {endpoints.map((e, i) => (
          <button
            key={e.path}
            type="button"
            aria-pressed={i === active}
            onClick={() => setActive(i)}
            className={`shrink-0 rounded-md px-3 py-1.5 font-mono text-xs transition-colors ${
              i === active ? "bg-accent text-accent-fg" : "text-muted hover:text-fg"
            }`}
          >
            {e.path}
          </button>
        ))}
      </div>

      {/* response */}
      <div className="px-4 py-4 font-mono text-[13px] leading-relaxed">
        <p className="text-muted mb-3 text-xs">
          <span className="text-accent">200 OK</span> · application/json
        </p>
        <div
          style={{ minHeight: `${maxLines * 1.65}em` }}
          className="break-words whitespace-pre-wrap"
        >
          <Typed key={active} text={text} instant={reduce} />
        </div>
      </div>
    </div>
  );
}
