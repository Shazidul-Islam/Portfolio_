import Link from "next/link";
import { ArrowUpRight, Star } from "lucide-react";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import { award, paper } from "@/data/achievements";

export default function Achievements() {
  return (
    <section
      id="achievements"
      className="mx-auto max-w-[1760px] px-5 py-20 sm:px-8 lg:px-14 2xl:px-20"
    >
      <SectionHeading
        index="03"
        label="achievements"
        title="Things that went right"
        intro="A paper accepted at an IEEE conference, and a Dean's List award three times over."
      />

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        {/* the accepted paper */}
        <Reveal className="lg:col-span-7">
          <article className="border-fg bg-surface relative h-full overflow-hidden rounded-2xl border-2 p-6 shadow-[8px_8px_0_var(--fg)] sm:p-9">
            <div className="text-muted flex items-center justify-between font-mono text-xs">
              <span className="inline-flex items-center gap-2">
                <span aria-hidden className="bg-accent h-1.5 w-1.5 rounded-full" />
                <span className="page-only">paper</span>
                <span className="source-only">status: 200 OK</span>
              </span>
              <span>{paper.date}</span>
            </div>

            <p className="display mt-8 text-6xl sm:text-8xl" style={{ lineHeight: 0.9 }}>
              {paper.status}
              <span className="text-muted block text-3xl sm:text-4xl">
                at <em>{paper.venue}</em>
              </span>
            </p>

            <h3 className="mt-8 text-lg font-medium">{paper.title}</h3>
            <p className="text-muted mt-2 max-w-xl text-sm leading-relaxed">
              {paper.blurb}
            </p>

            <ul className="mt-5 flex flex-wrap gap-2 font-mono text-xs">
              <li className="border-accent text-accent rounded-full border px-3 py-1">
                {paper.format}
              </li>
              <li className="border-line text-muted rounded-full border px-3 py-1">
                co-authored with {paper.coAuthors.join(" & ")}
              </li>
            </ul>

            <Link
              href={paper.href}
              className="bg-accent text-accent-fg mt-7 inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium transition-opacity hover:opacity-90"
            >
              Read the case study <ArrowUpRight size={16} aria-hidden />
            </Link>
          </article>
        </Reveal>

        {/* Dean's List */}
        <Reveal delay={0.1} className="lg:col-span-5">
          <article className="bg-accent text-accent-fg relative flex h-full flex-col justify-between overflow-hidden rounded-2xl p-6 sm:p-9">
            <div className="flex items-center justify-between font-mono text-xs opacity-80">
              <span>award</span>
              <span>{award.stat}</span>
            </div>

            <div className="mt-8">
              <p
                className="display text-[7rem] sm:text-[10rem]"
                style={{ lineHeight: 0.8 }}
              >
                ×{award.count}
              </p>
              <p
                role="img"
                aria-label={`${award.count} stars`}
                className="mt-4 flex gap-1"
              >
                {Array.from({ length: award.count }, (_, i) => (
                  <Star key={i} size={22} fill="currentColor" aria-hidden />
                ))}
              </p>
            </div>

            <div className="mt-8">
              <h3 className="display text-3xl sm:text-4xl" style={{ lineHeight: 1.05 }}>
                {award.title}
              </h3>
              <p className="mt-2 text-sm opacity-90">{award.org}</p>
              <p className="mt-3 text-sm opacity-80">{award.note}</p>
            </div>
          </article>
        </Reveal>
      </div>
    </section>
  );
}
