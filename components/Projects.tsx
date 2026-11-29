"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import ProjectDemo from "./ProjectDemo";
import SectionHeading from "./SectionHeading";
import TechChips from "./TechChips";
import { GitHubIcon } from "./Icons";
import { projects } from "@/data/projects";

/** Projects as a tiny API collection: pick an endpoint on the left, get the response (and a live demo) on the right. */
export default function Projects() {
  const [slug, setSlug] = useState(projects[0].slug);
  const p = projects.find((x) => x.slug === slug) ?? projects[0];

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

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* endpoint list */}
        <nav aria-label="Projects" className="min-w-0 lg:col-span-4">
          <ul className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-2 lg:mx-0 lg:flex-col lg:gap-0 lg:overflow-visible lg:px-0 lg:pb-0">
            {projects.map((x, i) => {
              const on = x.slug === slug;
              return (
                <li key={x.slug} className="shrink-0 lg:shrink">
                  <button
                    type="button"
                    aria-current={on ? "true" : undefined}
                    onClick={() => setSlug(x.slug)}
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
                <span className="text-accent ml-3">200 OK</span>
              </p>
              <h3 className="display mt-4 text-4xl sm:text-5xl" style={{ lineHeight: 1 }}>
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
            </motion.article>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
