import { education } from "@/data/education";
import { experience } from "@/data/experience";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

export function Experience() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-title"
      className="border-line border-b"
    >
      <div className="mx-auto max-w-[1100px] px-5 py-20 sm:px-8 sm:py-24">
        <Reveal>
          <SectionHeading
            id="experience-title"
            index="04"
            label="experience & education"
            title="Experience & education"
            description="Where I've contributed so far, and the studies behind it."
          />
        </Reveal>

        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <h3 className="text-muted font-mono text-xs tracking-wider uppercase">
              Experience & activities
            </h3>
            <ol className="border-line mt-6 space-y-8 border-l pl-6">
              {experience.map((item) => (
                <li key={`${item.organization}-${item.role}`} className="relative">
                  <span
                    aria-hidden="true"
                    className="border-accent bg-bg absolute top-1.5 -left-[29px] h-2 w-2 rounded-full border"
                  />
                  <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                    <h4 className="text-fg text-base font-medium">{item.role}</h4>
                    <span className="text-accent font-mono text-[10px] tracking-wider uppercase">
                      {item.kind}
                    </span>
                  </div>
                  <p className="text-muted mt-0.5 text-sm">{item.organization}</p>
                  <p className="text-muted mt-2 text-sm leading-relaxed">
                    {item.description}
                  </p>
                </li>
              ))}
            </ol>
          </Reveal>

          <Reveal delay={0.05}>
            <h3 className="text-muted font-mono text-xs tracking-wider uppercase">
              Education
            </h3>
            <ol className="border-line mt-6 space-y-8 border-l pl-6">
              {education.map((item) => (
                <li key={`${item.institution}-${item.degree}`} className="relative">
                  <span
                    aria-hidden="true"
                    className="border-accent bg-bg absolute top-1.5 -left-[29px] h-2 w-2 rounded-full border"
                  />
                  <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                    <h4 className="text-fg text-base font-medium">{item.degree}</h4>
                    <span className="text-muted font-mono text-[11px]">
                      {item.period}
                    </span>
                  </div>
                  <p className="text-muted mt-0.5 text-sm">{item.institution}</p>
                </li>
              ))}
            </ol>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
