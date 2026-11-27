import { skillGroups } from "@/data/skills";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

export function Skills() {
  return (
    <section id="skills" aria-labelledby="skills-title" className="border-line border-b">
      <div className="mx-auto max-w-[1100px] px-5 py-20 sm:px-8 sm:py-24">
        <Reveal>
          <SectionHeading
            id="skills-title"
            index="03"
            label="skills"
            title="Skills & tools"
            description="What I work with today, and what I'm actively learning. No percentage bars — just an honest list."
          />
        </Reveal>

        <div className="grid gap-4 sm:grid-cols-2">
          {skillGroups.map((group, index) => (
            <Reveal key={group.title} delay={index * 0.04} className="h-full">
              <div
                className={`h-full rounded-xl border p-5 sm:p-6 ${
                  group.learning
                    ? "border-accent/40 bg-accent/[0.04]"
                    : "border-line bg-surface"
                }`}
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-fg font-mono text-xs tracking-wider uppercase">
                    {group.title}
                  </h3>
                  {group.note ? (
                    <span className="text-accent font-mono text-[10px] tracking-wider uppercase">
                      {group.note}
                    </span>
                  ) : null}
                </div>

                <ul className="mt-4 flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <li
                      key={skill}
                      className="border-line bg-surface-2 text-fg rounded-md border px-2.5 py-1 font-mono text-xs"
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
