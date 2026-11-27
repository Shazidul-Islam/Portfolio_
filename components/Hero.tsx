import { ArrowRight, Download } from "lucide-react";
import { site } from "@/data/site";
import { asset } from "@/lib/asset";
import { SocialLinks } from "./SocialLinks";
import { TypingText } from "./TypingText";

export function Hero() {
  return (
    <section
      id="top"
      aria-labelledby="hero-title"
      className="border-line relative overflow-hidden border-b"
    >
      {/* Subtle dot grid, faded out towards the bottom. Purely decorative. */}
      <div
        aria-hidden="true"
        className="bg-dots pointer-events-none absolute inset-0 [mask-image:linear-gradient(to_bottom,black,transparent_75%)] opacity-30"
      />

      <div className="relative mx-auto flex min-h-[calc(100svh-4rem)] max-w-[1100px] flex-col justify-center px-5 py-20 sm:px-8">
        <p className="border-line bg-surface text-muted flex w-fit items-center gap-2 rounded-full border px-3 py-1 font-mono text-[11px]">
          <span aria-hidden="true" className="text-accent">
            ●
          </span>
          {site.status}
        </p>

        <h1
          id="hero-title"
          className="mt-6 max-w-4xl text-4xl font-semibold tracking-tight text-balance sm:text-6xl lg:text-7xl"
        >
          {site.name}
        </h1>

        <TypingText lines={site.roleLines} />

        <p className="text-muted mt-6 max-w-xl text-lg leading-relaxed text-pretty">
          {site.tagline}
        </p>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <a
            href="#projects"
            className="bg-accent text-accent-ink inline-flex h-11 items-center justify-center gap-2 rounded-lg px-5 text-sm font-medium transition-opacity hover:opacity-90"
          >
            View projects
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>

          {/* TODO: public/CV.pdf still needs to be added. */}
          <a
            href={asset(site.resumePath)}
            download
            className="border-line bg-surface text-fg hover:border-accent/50 hover:text-accent inline-flex h-11 items-center justify-center gap-2 rounded-lg border px-5 text-sm font-medium transition-colors"
          >
            Download CV
            <Download className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>

        <div className="mt-10 flex flex-wrap items-center gap-4">
          <SocialLinks />
          <span aria-hidden="true" className="bg-line hidden h-px w-8 sm:block" />
          <span className="text-muted font-mono text-xs">{site.location}</span>
        </div>
      </div>
    </section>
  );
}
