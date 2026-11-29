"use client";

import { motion } from "framer-motion";
import { ArrowDown, Download, Mail } from "lucide-react";
import ApiConsole from "./ApiConsole";
import { FacebookIcon, GitHubIcon, LinkedInIcon } from "./Icons";
import { site, withBase } from "@/data/site";

const ticker = [
  { name: "Node.js", learning: true },
  { name: "Express.js", learning: true },
  { name: "PostgreSQL", learning: true },
  { name: "React" },
  { name: "Next.js" },
  { name: "Python" },
  { name: "Java" },
  { name: "C#" },
  { name: "TypeScript", learning: true },
  { name: "Git" },
];

const rise = (delay: number) => ({
  initial: { opacity: 0, y: 18 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, delay, ease: "easeOut" as const },
});

export default function Hero() {
  return (
    <section id="top">
      <div className="mx-auto grid max-w-[1200px] grid-cols-1 items-end gap-12 px-5 pt-10 pb-14 sm:px-8 sm:pt-16 lg:grid-cols-12 lg:pb-20">
        <div className="lg:col-span-7">
          <motion.div
            {...rise(0)}
            className="flex flex-wrap items-center gap-3 font-mono text-xs text-muted"
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3 py-1">
              <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-accent" />
              {site.status.toLowerCase()}
            </span>
            <span>{site.location}</span>
            <span className="page-only hidden sm:inline">
              · Portfolio {new Date().getFullYear()}
            </span>
          </motion.div>

          <motion.h1
            {...rise(0.08)}
            className="display mt-6 text-[length:var(--hero-size)] break-words"
          >
            Shazidul
            <br />
            Islam <em>Dipon</em>
          </motion.h1>

          <motion.p
            {...rise(0.16)}
            className="display mt-6 max-w-xl text-2xl text-muted sm:text-3xl"
            style={{ lineHeight: 1.15 }}
          >
            <span className="source-only text-accent">{"// "}</span>
            {site.tagline}
          </motion.p>

          <motion.p {...rise(0.22)} className="mt-5 max-w-lg text-base leading-relaxed text-muted">
            {site.roleLine}. Currently looking for a{" "}
            <span className="text-fg">{site.seeking.toLowerCase()}</span>.
          </motion.p>

          <motion.div {...rise(0.3)} className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-medium text-accent-fg transition-opacity hover:opacity-90"
            >
              See the work <ArrowDown size={16} aria-hidden />
            </a>
            <a
              href={withBase(site.resume)}
              download
              className="inline-flex items-center gap-2 rounded-full border border-line px-6 py-3 text-sm font-medium transition-colors hover:border-accent"
            >
              Download CV <Download size={16} aria-hidden />
            </a>
            <ul className="ml-1 flex items-center gap-2">
              {[
                {
                  href: site.links.github,
                  label: "GitHub",
                  icon: <GitHubIcon className="h-4 w-4" />,
                },
                {
                  href: site.links.linkedin,
                  label: "LinkedIn",
                  icon: <LinkedInIcon className="h-4 w-4" />,
                },
                {
                  href: site.links.facebook,
                  label: "Facebook",
                  icon: <FacebookIcon className="h-4 w-4" />,
                },
                {
                  href: `mailto:${site.email}`,
                  label: "Email",
                  icon: <Mail size={16} aria-hidden />,
                },
              ].map((l) => (
                <li key={l.label}>
                  <a
                    href={l.href}
                    aria-label={l.label}
                    target={l.href.startsWith("http") ? "_blank" : undefined}
                    rel="noopener noreferrer"
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-line text-muted transition-colors hover:border-accent hover:text-fg"
                  >
                    {l.icon}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>

        <motion.div {...rise(0.25)} className="lg:col-span-5">
          <ApiConsole />
          <p className="mt-3 text-center font-mono text-xs text-muted">
            ↑ click the tabs, it answers
          </p>
        </motion.div>
      </div>

      {/* ticker band */}
      <div aria-hidden className="ticker overflow-hidden border-y border-line bg-surface/60 py-3">
        <div className="ticker-track flex w-max gap-10 font-mono text-sm whitespace-nowrap">
          {[0, 1].map((copy) => (
            <ul key={copy} className="flex shrink-0 gap-10">
              {ticker.map((t) => (
                <li key={t.name} className="flex items-center gap-10">
                  <span className="text-fg">
                    {t.name}
                    {t.learning && <span className="ml-2 text-xs text-accent">(learning)</span>}
                  </span>
                  <span className="text-accent">✦</span>
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </section>
  );
}
