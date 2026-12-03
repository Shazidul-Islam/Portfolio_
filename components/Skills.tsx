"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import SkillRing from "./SkillRing";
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
    <section
      id="skills"
      className="mx-auto max-w-[1760px] px-5 py-20 sm:px-8 lg:px-14 2xl:px-20"
    >
      <SectionHeading
        index="04"
        label="skills"
        title="What I reach for"
        intro="No percentage bars. Spin the ring (or tap a chip) and see which project a skill shows up in."
      />

      <Reveal className="mb-10">
        <SkillRing names={all.map((s) => s.name)} picked={picked} onPick={setPicked} />
      </Reveal>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        <Reveal className="lg:col-span-7">
          <div className="space-y-5">
            {skills.map((g) => (
              <div
                key={g.title}
                className="border-line grid gap-2 border-t pt-4 sm:grid-cols-[10rem_1fr]"
              >
                <h3 className="text-muted font-mono text-xs">{g.title}</h3>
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
                                ? "border-accent hover:bg-surface border-dashed"
                                : "border-line hover:border-accent"
                          }`}
                        >
                          {s.name}
                          {s.learning && (
                            <span className="ml-1.5 text-[10px] opacity-80">
                              learning
                            </span>
                          )}
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
            <p className="border-line text-muted border-t pt-4 font-mono text-xs">
              Spoken: {languages.join(" · ")}
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.1} className="lg:col-span-5">
          <div className="border-line bg-surface sticky top-24 rounded-2xl border p-5 sm:p-6">
            <p className="text-muted font-mono text-xs">
              <span className="text-accent">SELECT</span> projects{" "}
              <span className="text-accent">WHERE</span> uses ={" "}
              <span className="text-code-str">&quot;{picked}&quot;</span>
            </p>

            <p className="display mt-4 text-5xl" style={{ lineHeight: 1 }}>
              {hits.length}
              <span className="text-muted ml-2 font-sans text-base">
                {hits.length === 1 ? "project" : "projects"}
              </span>
            </p>

            {hits.length > 0 ? (
              <ul className="divide-line border-line mt-4 divide-y border-t">
                {hits.map((p) => (
                  <li key={p.slug}>
                    <Link
                      href={`/projects/${p.slug}/`}
                      className="group hover:text-accent flex items-center justify-between gap-3 py-3"
                    >
                      <span>
                        <span className="block text-sm font-medium">{p.title}</span>
                        <span className="text-muted font-mono text-xs">{p.kind}</span>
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
              <p className="border-line text-muted mt-4 border-t pt-4 text-sm leading-relaxed">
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
