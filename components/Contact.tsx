"use client";

import { useState } from "react";
import { Check, Copy, Mail } from "lucide-react";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import { FacebookIcon, GitHubIcon, LinkedInIcon } from "./Icons";
import { site } from "@/data/site";

const field =
  "mt-1.5 w-full rounded-lg border border-line bg-bg px-3 py-2.5 text-sm outline-none transition-colors placeholder:text-muted/60 focus:border-accent";

export default function Contact() {
  const [copied, setCopied] = useState(false);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(site.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard can be blocked; the address is visible on the page anyway */
    }
  }

  // No backend: the form just opens the visitor's email app with the message filled in.
  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const name = String(f.get("name") ?? "");
    const email = String(f.get("email") ?? "");
    const message = String(f.get("message") ?? "");
    const subject = encodeURIComponent(`Portfolio message from ${name}`);
    const body = encodeURIComponent(`${message}\n\n— ${name} (${email})`);
    window.location.href = `mailto:${site.email}?subject=${subject}&body=${body}`;
  }

  return (
    <section id="contact" className="mx-auto max-w-[1200px] px-5 py-20 sm:px-8">
      <SectionHeading index="05" label="contact" title="Say hello" />

      <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
        <Reveal className="lg:col-span-6">
          <p className="display text-3xl text-muted sm:text-4xl" style={{ lineHeight: 1.15 }}>
            Looking for a <em>{site.seeking.toLowerCase()}</em>. If you have a role, a project idea,
            or just want to say hi, my inbox is open.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={`mailto:${site.email}`}
              className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-medium text-accent-fg hover:opacity-90"
            >
              <Mail size={16} aria-hidden /> {site.email}
            </a>
            <button
              type="button"
              onClick={copyEmail}
              className="inline-flex items-center gap-2 rounded-full border border-line px-5 py-3 text-sm font-medium hover:border-accent"
            >
              {copied ? <Check size={16} aria-hidden /> : <Copy size={16} aria-hidden />}
              <span aria-live="polite">{copied ? "Copied" : "Copy email"}</span>
            </button>
          </div>

          <ul className="mt-6 flex gap-2">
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
            ].map((l) => (
              <li key={l.label}>
                <a
                  href={l.href}
                  aria-label={l.label}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-line text-muted hover:border-accent hover:text-fg"
                >
                  {l.icon}
                </a>
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={0.1} className="lg:col-span-6">
          <form
            onSubmit={onSubmit}
            className="rounded-2xl border border-line bg-surface p-5 sm:p-7"
          >
            <p className="font-mono text-xs text-muted">
              <span className="text-accent">POST</span> /hello
            </p>
            <label className="mt-5 block text-sm">
              Your name
              <input
                name="name"
                required
                autoComplete="name"
                className={field}
                placeholder="Jane Doe"
              />
            </label>
            <label className="mt-4 block text-sm">
              Your email
              <input
                name="email"
                type="email"
                required
                autoComplete="email"
                className={field}
                placeholder="jane@company.com"
              />
            </label>
            <label className="mt-4 block text-sm">
              Message
              <textarea
                name="message"
                required
                rows={5}
                className={field}
                placeholder="Hi Dipon, …"
              />
            </label>
            <button
              type="submit"
              className="mt-5 inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-medium text-accent-fg hover:opacity-90"
            >
              Send <Mail size={16} aria-hidden />
            </button>
            <p className="mt-3 font-mono text-[11px] text-muted">
              Opens your email app with this message filled in. Nothing is stored.
            </p>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
