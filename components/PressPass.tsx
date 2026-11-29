import Image from "next/image";
import { site, withBase } from "@/data/site";

/** The "press pass" card: portrait, name and quick facts. In the source view it reads "dev.pass". */
export default function PressPass() {
  return (
    <figure className="border-fg bg-surface mx-auto max-w-sm rotate-[1.2deg] overflow-hidden rounded-2xl border-2 shadow-[8px_8px_0_var(--fg)] transition-transform hover:rotate-0 lg:ml-auto lg:max-w-[460px]">
      <div className="border-fg flex items-center justify-between border-b-2 px-4 py-2 font-mono text-[11px] tracking-widest uppercase">
        <span>
          <span className="page-only">Press pass</span>
          <span className="source-only">dev.pass</span>
        </span>
        <span className="text-accent">No. {new Date().getFullYear()}</span>
      </div>

      {site.photo ? (
        // The photo is zoomed in a little so the face reads at card size.
        <div className="aspect-[4/4.2] w-full overflow-hidden">
          <Image
            src={withBase(site.photo)}
            alt={`Portrait of ${site.name}`}
            width={690}
            height={862}
            className="h-full w-full origin-[50%_38%] scale-[1.28] object-cover object-[50%_35%]"
          />
        </div>
      ) : (
        <div
          role="img"
          aria-label={`Photo placeholder with the initials ${site.initials}`}
          className="bg-bg relative flex aspect-[4/3] items-center justify-center overflow-hidden"
          style={{
            backgroundImage:
              "repeating-linear-gradient(135deg, transparent 0 14px, color-mix(in srgb, var(--accent) 22%, transparent) 14px 15px)",
          }}
        >
          <span
            className="display text-[9rem] sm:text-[11rem]"
            style={{ lineHeight: 0.8 }}
          >
            {site.initials[0]}
            <em>{site.initials[1]}</em>
          </span>
        </div>
      )}

      <figcaption className="border-fg border-t-2 px-4 py-4">
        <p className="display text-3xl" style={{ lineHeight: 1 }}>
          {site.name}
        </p>
        <dl className="divide-line mt-4 divide-y font-mono text-xs">
          {site.facts.map((f) => (
            <div key={f.label} className="flex justify-between gap-4 py-2">
              <dt className="text-muted">{f.label}</dt>
              <dd className="text-right">{f.value}</dd>
            </div>
          ))}
        </dl>
      </figcaption>
    </figure>
  );
}
