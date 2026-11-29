import Image from "next/image";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import { site, withBase } from "@/data/site";

export default function About() {
  return (
    <section id="about" className="mx-auto max-w-[1200px] px-5 py-20 sm:px-8">
      <SectionHeading index="01" label="about" title="The short version" />

      <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
        <Reveal className="lg:col-span-7">
          <div className="space-y-5 text-lg leading-relaxed text-muted">
            {site.bio.map((para, i) => (
              <p
                key={i}
                className={
                  i === 0
                    ? "first-letter:display first-letter:float-left first-letter:mr-3 first-letter:text-7xl first-letter:leading-[0.8] first-letter:text-accent"
                    : ""
                }
              >
                {para}
              </p>
            ))}
          </div>

          <div className="mt-8 grid gap-6 sm:grid-cols-2">
            <div>
              <h3 className="font-mono text-xs text-accent">interested in</h3>
              <ul className="mt-3 flex flex-wrap gap-2">
                {site.interests.map((t) => (
                  <li key={t} className="rounded-full border border-line px-3 py-1 text-sm">
                    {t}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="font-mono text-xs text-accent">learning right now</h3>
              <ul className="mt-3 flex flex-wrap gap-2">
                {site.learning.map((t) => (
                  <li
                    key={t}
                    className="rounded-full border border-dashed border-accent px-3 py-1 text-sm"
                  >
                    {t}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Reveal>

        {/* "press pass" card */}
        <Reveal delay={0.1} className="lg:col-span-5">
          <figure className="mx-auto max-w-sm rotate-[1.2deg] overflow-hidden rounded-2xl border-2 border-fg bg-surface shadow-[8px_8px_0_var(--fg)] transition-transform hover:rotate-0 lg:max-w-none">
            <div className="flex items-center justify-between border-b-2 border-fg px-4 py-2 font-mono text-[11px] tracking-widest uppercase">
              <span>
                <span className="page-only">Press pass</span>
                <span className="source-only">dev.pass</span>
              </span>
              <span className="text-accent">No. {new Date().getFullYear()}</span>
            </div>

            {site.photo ? (
              <Image
                src={withBase(site.photo)}
                alt={`Portrait of ${site.name}`}
                width={640}
                height={800}
                className="aspect-[4/4.2] w-full object-cover"
              />
            ) : (
              <div
                role="img"
                aria-label="Photo placeholder with the initials SD"
                className="relative flex aspect-[4/3] items-center justify-center overflow-hidden bg-bg"
                style={{
                  backgroundImage:
                    "repeating-linear-gradient(135deg, transparent 0 14px, color-mix(in srgb, var(--accent) 22%, transparent) 14px 15px)",
                }}
              >
                <span className="display text-[9rem] sm:text-[11rem]" style={{ lineHeight: 0.8 }}>
                  {site.initials[0]}
                  <em>{site.initials[1]}</em>
                </span>
                <span className="absolute bottom-2 left-3 font-mono text-[10px] tracking-widest text-muted uppercase">
                  photo coming soon
                </span>
              </div>
            )}

            <figcaption className="border-t-2 border-fg px-4 py-4">
              <p className="display text-3xl" style={{ lineHeight: 1 }}>
                {site.name}
              </p>
              <dl className="mt-4 divide-y divide-line font-mono text-xs">
                {site.facts.map((f) => (
                  <div key={f.label} className="flex justify-between gap-4 py-2">
                    <dt className="text-muted">{f.label}</dt>
                    <dd className="text-right">{f.value}</dd>
                  </div>
                ))}
              </dl>
            </figcaption>
          </figure>
        </Reveal>
      </div>
    </section>
  );
}
