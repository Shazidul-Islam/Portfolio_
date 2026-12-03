"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import ProjectDemo from "./ProjectDemo";
import SectionHeading from "./SectionHeading";
import TechChips from "./TechChips";
import { GitHubIcon } from "./Icons";
import { projects } from "@/data/projects";

/** Projects as a tiny API collection: pick an endpoint on the left, get the response (and a live demo) on the right. */
const kinds = ["all", ...Array.from(new Set(projects.map((x) => x.kind)))];

/** A stable, believable response time per project. */
const latency = (slug: string) =>
  18 + (Array.from(slug).reduce((a, c) => a + c.charCodeAt(0), 0) % 41);

export default function Projects() {
  const [kind, setKind] = useState("all");
  const [slug, setSlug] = useState(projects[0].slug);
  const [loading, setLoading] = useState(false);
  const timer = useRef<number | undefined>(undefined);
  const listRef = useRef<HTMLUListElement>(null);

  const shown = projects.filter((x) => kind === "all" || x.kind === kind);
  const p = shown.find((x) => x.slug === slug) ?? shown[0];

  useEffect(() => () => window.clearTimeout(timer.current), []);

  /** "Send" a request: a short pending state first, so it feels like asking an API. */
  const send = (next: string) => {
    if (next === slug) return;
    setSlug(next);
    window.clearTimeout(timer.current);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setLoading(true);
    timer.current = window.setTimeout(() => setLoading(false), 420);
  };

  const pickKind = (k: string) => {
    setKind(k);
    const first = projects.find((x) => k === "all" || x.kind === k);
    if (first && !(k === "all" || projects.find((x) => x.slug === slug)?.kind === k))
      send(first.slug);
  };

  // Arrow keys move through the list.
  const onKeys = (e: React.KeyboardEvent) => {
    if (e.key !== "ArrowDown" && e.key !== "ArrowUp") return;
    e.preventDefault();
    const i = shown.findIndex((x) => x.slug === p.slug);
    const next =
      shown[(i + (e.key === "ArrowDown" ? 1 : -1) + shown.length) % shown.length];
    send(next.slug);
    listRef.current
      ?.querySelector<HTMLButtonElement>(`[data-slug="${next.slug}"]`)
      ?.focus();
  };

  return (
    <section
      id="projects"
      className="mx-auto max-w-[1760px] px-5 py-20 sm:px-8 lg:px-14 2xl:px-20"
    >
      <SectionHeading
        index="02"
        label="projects"
        title="Pick a request, get a project"
        intro="Each one comes with something you can click, because a list of tech tells you less than a demo."
      />

      {/* the "request" bar: filter by kind, shown as a query string */}
      <div className="border-line bg-surface mb-6 flex flex-wrap items-center gap-x-4 gap-y-3 rounded-xl border px-4 py-3">
        <p className="text-muted font-mono text-xs">
          <span className="text-accent">GET</span> /projects
          {kind !== "all" && (
            <span className="text-code-str">?kind={kind.replace(/ /g, "-")}</span>
          )}
          <span className="ml-3">
            → {shown.length} {shown.length === 1 ? "result" : "results"}
          </span>
        </p>
        <div
          role="group"
          aria-label="Filter projects by kind"
          className="flex flex-wrap gap-2"
        >
          {kinds.map((k) => (
            <button
              key={k}
              type="button"
              aria-pressed={kind === k}
              onClick={() => pickKind(k)}
              className={`rounded-full border px-3 py-1 font-mono text-xs transition-colors ${
                kind === k
                  ? "border-accent bg-accent text-accent-fg"
                  : "border-line text-muted hover:border-accent hover:text-fg"
              }`}
            >
              {k}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* endpoint list */}
        <nav aria-label="Projects" className="min-w-0 lg:col-span-4">
          <ul
            ref={listRef}
            onKeyDown={onKeys}
            className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-2 lg:mx-0 lg:flex-col lg:gap-0 lg:overflow-visible lg:px-0 lg:pb-0"
          >
            {shown.map((x, i) => {
              const on = x.slug === p.slug;
              return (
                <li key={x.slug} className="shrink-0 lg:shrink">
                  <button
                    type="button"
                    aria-current={on ? "true" : undefined}
                    data-slug={x.slug}
                    onClick={() => send(x.slug)}
                    className={`group lg:border-line flex w-64 items-start gap-3 rounded-xl border px-4 py-3 text-left transition-colors lg:w-full lg:rounded-none lg:border-0 lg:border-t lg:px-2 lg:py-4 ${
                      on
                        ? "border-accent bg-surface lg:bg-transparent"
                        : "border-line lg:border-line"
                    }`}
                  >
                    <span
                      className={`pt-1 font-mono text-xs ${on ? "text-accent" : "text-muted"}`}
                    >
                      0{i + 1}
                    </span>
                    <span className="min-w-0">
                      <span className="flex items-center gap-2">
                        <span
                          className={`rounded px-1.5 py-px font-mono text-[10px] ${
                            on
                              ? "bg-accent text-accent-fg"
                              : "border-line text-muted border"
                          }`}
                        >
                          {x.method}
                        </span>
                        <span className="text-muted truncate font-mono text-[11px]">
                          {x.kind}
                        </span>
                      </span>
                      <span
                        className={`display mt-1.5 block text-2xl transition-transform lg:text-3xl ${
                          on ? "" : "text-muted group-hover:text-fg"
                        }`}
                        style={{ lineHeight: 1.05 }}
                      >
                        {x.title}
                      </span>
                    </span>
                  </button>
                </li>
              );
            })}
            <li aria-hidden className="border-line hidden border-t lg:block" />
          </ul>
          <p className="text-muted mt-3 hidden font-mono text-[11px] lg:block">
            tip: ↑ ↓ to switch requests
          </p>
        </nav>

        {/* response */}
        <div className="min-w-0 lg:col-span-8">
          <AnimatePresence mode="wait">
            <motion.article
              key={p.slug}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25 }}
              className="border-line bg-surface rounded-2xl border p-5 sm:p-7"
            >
              <p className="text-muted font-mono text-xs">
                <span className="text-accent">GET</span> /projects/{p.slug}
                {loading ? (
                  <span className="text-muted ml-3">sending…</span>
                ) : (
                  <span className="text-accent ml-3">200 OK · {latency(p.slug)}ms</span>
                )}
              </p>
              {loading ? (
                <div aria-hidden className="mt-4 space-y-4">
                  <div className="bg-line h-10 w-3/4 animate-pulse rounded" />
                  <div className="bg-line h-4 w-full animate-pulse rounded" />
                  <div className="bg-line h-4 w-5/6 animate-pulse rounded" />
                  <div className="bg-line h-40 w-full animate-pulse rounded-xl" />
                </div>
              ) : (
                <>
                  <h3
                    className="display mt-4 text-4xl sm:text-5xl"
                    style={{ lineHeight: 1 }}
                  >
                    {p.title}
                  </h3>
                  <p className="text-muted mt-4 max-w-2xl text-base leading-relaxed">
                    {p.summary}
                  </p>
                  <TechChips items={p.tech} className="mt-4" />

                  <div className="mt-5 flex flex-wrap gap-3 text-sm">
                    {p.demo && (
                      <a
                        href={p.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="bg-accent text-accent-fg inline-flex items-center gap-1.5 rounded-full px-4 py-2 font-medium hover:opacity-90"
                      >
                        Live site <ArrowUpRight size={14} aria-hidden />
                      </a>
                    )}
                    {p.github && (
                      <a
                        href={p.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="border-line hover:border-accent inline-flex items-center gap-2 rounded-full border px-4 py-2"
                      >
                        <GitHubIcon className="h-4 w-4" /> Source
                      </a>
                    )}
                    <Link
                      href={`/projects/${p.slug}/`}
                      className="border-line hover:border-accent inline-flex items-center gap-1.5 rounded-full border px-4 py-2"
                    >
                      Case study <ArrowUpRight size={14} aria-hidden />
                    </Link>
                  </div>

                  <div className="mt-6">
                    <ProjectDemo demoKey={p.demoKey} />
                  </div>
                </>
              )}
            </motion.article>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
