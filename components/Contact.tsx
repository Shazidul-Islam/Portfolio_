import { Mail } from "lucide-react";
import { site } from "@/data/site";
import { ContactForm } from "./ContactForm";
import { CopyEmailButton } from "./CopyEmailButton";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";
import { SocialLinks } from "./SocialLinks";

export function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-title">
      <div className="mx-auto max-w-[1100px] px-5 py-20 sm:px-8 sm:py-24">
        <Reveal>
          <SectionHeading
            id="contact-title"
            index="05"
            label="contact"
            title="Let's talk"
          />
        </Reveal>

        <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <p className="text-muted max-w-md leading-relaxed text-pretty">
              {site.contactIntro}
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={`mailto:${site.email}`}
                className="bg-accent text-accent-ink inline-flex h-11 items-center justify-center gap-2 rounded-lg px-4 text-sm font-medium transition-opacity hover:opacity-90"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                Email me
              </a>
              <CopyEmailButton />
            </div>

            <a
              href={`mailto:${site.email}`}
              className="text-muted hover:text-accent mt-3 inline-block font-mono text-xs transition-colors"
            >
              {site.email}
            </a>

            <div className="mt-8">
              <p className="text-muted font-mono text-[11px] tracking-wider uppercase">
                Elsewhere
              </p>
              <SocialLinks className="mt-3" />
            </div>
          </Reveal>

          <Reveal delay={0.05}>
            <ContactForm />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
