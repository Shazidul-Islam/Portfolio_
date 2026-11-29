"use client";

import { motion } from "framer-motion";
import { ArrowDown, Download, Mail } from "lucide-react";
import ApiConsole from "./ApiConsole";
import Mascot from "./Mascot";
import { FacebookIcon, GitHubIcon, LinkedInIcon } from "./Icons";
import { site, withBase } from "@/data/site";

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
            className="text-muted flex flex-wrap items-center gap-3 font-mono text-xs"
          >
            <span className="border-line bg-surface inline-flex items-center gap-2 rounded-full border px-3 py-1">
              <span aria-hidden className="bg-accent h-1.5 w-1.5 rounded-full" />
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
            className="display text-muted mt-6 max-w-xl text-2xl sm:text-3xl"
            style={{ lineHeight: 1.15 }}
          >
            <span className="source-only text-accent">{"// "}</span>
            {site.tagline}
          </motion.p>

          <motion.p
            {...rise(0.22)}
            className="text-muted mt-5 max-w-lg text-base leading-relaxed"
          >
            {site.roleLine}. Currently looking for a{" "}
            <span className="text-fg">{site.seeking.toLowerCase()}</span>.
          </motion.p>

          <motion.div {...rise(0.3)} className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#projects"
              className="bg-accent text-accent-fg inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-medium transition-opacity hover:opacity-90"
            >
              See the work <ArrowDown size={16} aria-hidden />
            </a>
            <a
              href={withBase(site.resume)}
              download
              className="border-line hover:border-accent inline-flex items-center gap-2 rounded-full border px-6 py-3 text-sm font-medium transition-colors"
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
                    className="border-line text-muted hover:border-accent hover:text-fg inline-flex h-10 w-10 items-center justify-center rounded-full border transition-colors"
                  >
                    {l.icon}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>

        <motion.div {...rise(0.25)} className="relative mt-28 lg:col-span-5 lg:mt-0">
          <Mascot />
          <div className="relative z-10">
            <ApiConsole />
          </div>
          <p className="text-muted mt-3 text-center font-mono text-xs">
            ↑ click the tabs, it answers
          </p>
        </motion.div>
      </div>
    </section>
  );
}
