import Image from "next/image";
import { BookOpen, GraduationCap, MapPin, Sparkles } from "lucide-react";
import { site } from "@/data/site";
import { asset } from "@/lib/asset";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

const quickFacts = [
  {
    label: "University",
    value: site.university,
    Icon: GraduationCap,
  },
  {
    label: "Based in",
    value: site.location,
    Icon: MapPin,
  },
  {
    label: "Interests",
    value: site.interests.join(" · "),
    Icon: Sparkles,
  },
  {
    label: "Currently learning",
    value: site.learning.join(" · "),
    Icon: BookOpen,
  },
];

export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="border-line border-b">
      <div className="mx-auto max-w-[1100px] px-5 py-20 sm:px-8 sm:py-24">
        <Reveal>
          <SectionHeading id="about-title" index="01" label="about" title="About me" />
        </Reveal>

        <div className="grid gap-10 md:grid-cols-[1fr_320px] md:items-start md:gap-16">
          <Reveal delay={0.05}>
            {/* TODO: rewrite this bio in data/site.ts. */}
            <p className="text-muted max-w-prose text-lg leading-relaxed text-pretty">
              {site.bio}
            </p>

            <dl className="mt-8 grid gap-3 sm:grid-cols-2">
              {quickFacts.map(({ label, value, Icon }) => (
                <div key={label} className="border-line bg-surface rounded-xl border p-4">
                  <dt className="text-muted flex items-center gap-2 font-mono text-[11px] tracking-wider uppercase">
                    <Icon className="text-accent h-3.5 w-3.5" aria-hidden="true" />
                    {label}
                  </dt>
                  <dd className="text-fg mt-2 text-sm leading-relaxed">{value}</dd>
                </div>
              ))}
            </dl>
          </Reveal>

          <Reveal delay={0.1} className="mx-auto w-full max-w-[320px]">
            <div className="border-line bg-surface aspect-[4/5] overflow-hidden rounded-xl border">
              {site.profileImage ? (
                <Image
                  src={asset(site.profileImage)}
                  alt={`Portrait of ${site.name}`}
                  width={640}
                  height={800}
                  sizes="(min-width: 768px) 320px, 90vw"
                  className="h-full w-full object-cover"
                />
              ) : (
                /*
                 * TODO: add public/images/profile.jpg and set
                 * site.profileImage = "/images/profile.jpg" in data/site.ts.
                 * This placeholder disappears automatically.
                 */
                <div
                  role="img"
                  aria-label={`Placeholder for ${site.name}'s profile photo`}
                  className="bg-dots relative grid h-full place-items-center"
                >
                  <span
                    aria-hidden="true"
                    className="text-accent text-6xl font-semibold tracking-tight"
                  >
                    {site.initials}
                  </span>
                  <span
                    aria-hidden="true"
                    className="text-muted absolute inset-x-0 bottom-4 text-center font-mono text-[10px] tracking-wider uppercase"
                  >
                    photo coming soon
                  </span>
                </div>
              )}
            </div>
            <div className="text-muted mt-3 flex items-center justify-between font-mono text-[11px]">
              <span>{site.initials.toLowerCase()}.jpg</span>
              <span>{site.location}</span>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
