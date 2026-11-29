"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import { projects } from "@/data/projects";
import { languages, skills } from "@/data/skills";

const usedIn = (skill: string) =>
  projects.filter((p) => p.tech.some((t) => t.toLowerCase() === skill.toLowerCase()));

/** Click a skill to see which of my projects actually use it. */
export default function Skills() {
  const [picked, setPicked] = useState("Python");
  const all = skills.flatMap((g) => g.items);
  const current = all.find((s) => s.name === picked);
  const hits = usedIn(picked);

  return (
    <section id="skills" className="mx-auto max-w-[1200px] px-5 py-20 sm:px-8">
      <SectionHeading
        index="03"
        label="skills"
        title="What I reach for"
        intro="No percentage bars. Pick a skill and see which project it shows up in."
      />

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        <Reveal className="lg:col-span-7">
          <div className="space-y-5">
            {skills.map((g) => (
              <div
                key={g.title}
                className="grid gap-2 border-t border-line pt-4 sm:grid-cols-[10rem_1fr]"
              >
                <h3 className="font-mono text-xs text-muted">{g.title}</h3>
                <ul className="flex flex-wrap gap-2">
                  {g.items.map((s) => {
                    const on = s.name === picked;
                    return (
                      <li key={s.name}>
                        <button
                          type="button"
                          aria-pressed={on}
                          onClick={() => setPicked(s.name)}
                          className={`rounded-full border px-3.5 py-1.5 font-mono text-sm transition-colors ${
                            on
                              ? "border-accent bg-accent text-accent-fg"
                              : s.learning
                                ? "border-dashed border-accent hover:bg-surface"
                                : "border-line hover:border-accent"
                          }`}
                        >
                          {s.name}
                          {s.learning && (
                            <span className="ml-1.5 text-[10px] opacity-80">learning</span>
                          )}
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
            <p className="border-t border-line pt-4 font-mono text-xs text-muted">
              Spoken: {languages.join(" · ")}
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.1} className="lg:col-span-5">
          <div className="sticky top-24 rounded-2xl border border-line bg-surface p-5 sm:p-6">
            <p className="font-mono text-xs text-muted">
              <span className="text-accent">SELECT</span> projects{" "}
              <span className="text-accent">WHERE</span> uses ={" "}
              <span className="text-code-str">&quot;{picked}&quot;</span>
            </p>

            <p className="display mt-4 text-5xl" style={{ lineHeight: 1 }}>
              {hits.length}
              <span className="ml-2 font-sans text-base text-muted">
                {hits.length === 1 ? "project" : "projects"}
              </span>
            </p>

            {hits.length > 0 ? (
              <ul className="mt-4 divide-y divide-line border-t border-line">
                {hits.map((p) => (
                  <li key={p.slug}>
                    <Link
                      href={`/projects/${p.slug}/`}
                      className="group flex items-center justify-between gap-3 py-3 hover:text-accent"
                    >
                      <span>
                        <span className="block text-sm font-medium">{p.title}</span>
                        <span className="font-mono text-xs text-muted">{p.kind}</span>
                      </span>
                      <ArrowUpRight
                        size={16}
                        aria-hidden
                        className="shrink-0 opacity-50 group-hover:opacity-100"
                      />
                    </Link>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="mt-4 border-t border-line pt-4 text-sm leading-relaxed text-muted">
                {current?.learning
                  ? "I'm still learning this one, so it isn't in a featured project yet. It's on my list to build with."
                  : "Not in one of the featured projects above."}
              </p>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
