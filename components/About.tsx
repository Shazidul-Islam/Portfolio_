import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import PressPass from "./PressPass";
import { site } from "@/data/site";

export default function About() {
  return (
    <section
      id="about"
      className="mx-auto max-w-[1760px] px-5 py-20 sm:px-8 lg:px-14 2xl:px-20"
    >
      <SectionHeading index="01" label="about" title="The short version" />

      <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
        <Reveal className="lg:col-span-7">
          <div className="text-muted space-y-5 text-lg leading-relaxed">
            {site.bio.map((para, i) => (
              <p
                key={i}
                className={i === 0 ? "text-fg text-xl leading-relaxed sm:text-2xl" : ""}
              >
                {para}
              </p>
            ))}
          </div>

          <div className="mt-8 grid gap-6 sm:grid-cols-2">
            <div>
              <h3 className="text-accent font-mono text-xs">interested in</h3>
              <ul className="mt-3 flex flex-wrap gap-2">
                {site.interests.map((t) => (
                  <li
                    key={t}
                    className="border-line rounded-full border px-3 py-1 text-sm"
                  >
                    {t}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="text-accent font-mono text-xs">learning right now</h3>
              <ul className="mt-3 flex flex-wrap gap-2">
                {site.learning.map((t) => (
                  <li
                    key={t}
                    className="border-accent rounded-full border border-dashed px-3 py-1 text-sm"
                  >
                    {t}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Reveal>

        {/* "press pass": a 3D badge you can fling, with a flat card as fallback */}
        <Reveal delay={0.1} className="lg:col-span-5">
          <PressPass />
        </Reveal>
      </div>
    </section>
  );
}
