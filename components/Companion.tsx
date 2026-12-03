"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { X } from "lucide-react";
import { site, withBase } from "@/data/site";
import { projects } from "@/data/projects";
import { skills } from "@/data/skills";
import { experience } from "@/data/experience";
import { education } from "@/data/education";
import { award, paper } from "@/data/achievements";

type Action = { label: string; href: string; download?: boolean; external?: boolean };
type Answer = { text: string; actions?: Action[] };

const MUTE_KEY = "companion-muted";

/** What the character says when a visitor scrolls into each section (once per visit). */
const sectionLines: Record<string, string> = {
  top: "Hi, I'm Dipon 👋 Welcome! Scroll around, I'll tell you what's here.",
  about: `The short version: CSE at AIUB, CGPA 3.83, three-time Dean's List.`,
  projects: `${projects.length} projects here. Pick one in the list and it runs a live demo.`,
  achievements:
    "A paper accepted at IEEE ICCIT 2026, and Dean's List three times. Proud of these.",
  skills: "Tap any skill and it shows which projects used it.",
  experience: "Work and study in a ledger. Tap a row to open it.",
  contact: "Want to talk? I'm open to internships, and email is one click away.",
};

/** Quick questions, each answered from the same data the page is built from. */
const topics: { id: string; label: string; answer: () => Answer }[] = [
  {
    id: "about",
    label: "Who are you?",
    answer: () => ({
      text: `${site.name}. ${site.roleLine}.\n\n${site.bio[0]}`,
      actions: [{ label: "Read About", href: "/#about" }],
    }),
  },
  {
    id: "now",
    label: "What are you learning?",
    answer: () => ({
      text: `Right now: ${site.learning.join(", ")}.\nInterests: ${site.interests.join(", ")}.\nLooking for: ${site.seeking.toLowerCase()}.`,
    }),
  },
  {
    id: "projects",
    label: "Show me your projects",
    answer: () => ({
      text: projects.map((p) => `• ${p.title}`).join("\n"),
      actions: [{ label: "Open Projects", href: "/#projects" }],
    }),
  },
  {
    id: "skills",
    label: "What can you build with?",
    answer: () => ({
      text: skills
        .map(
          (g) =>
            `${g.title}: ${g.items.map((i) => i.name + (i.learning ? " (learning)" : "")).join(", ")}`,
        )
        .join("\n"),
      actions: [{ label: "Explore Skills", href: "/#skills" }],
    }),
  },
  {
    id: "achievements",
    label: "Any achievements?",
    answer: () => ({
      text: `• ${paper.status} at ${paper.venue} (${paper.format.toLowerCase()}): ${paper.title}\n• ${award.title} x${award.count} at AIUB`,
      actions: [{ label: "See Achievements", href: "/#achievements" }],
    }),
  },
  {
    id: "experience",
    label: "Any work experience?",
    answer: () => ({
      text: experience
        .map((e) => `• ${e.title}, ${e.org}${e.period ? ` (${e.period})` : ""}`)
        .join("\n"),
      actions: [{ label: "See Experience", href: "/#experience" }],
    }),
  },
  {
    id: "education",
    label: "Where do you study?",
    answer: () => ({
      text: education
        .map((e) => `• ${e.title}, ${e.org}${e.period ? ` (${e.period})` : ""}`)
        .join("\n"),
      actions: [{ label: "See Experience", href: "/#experience" }],
    }),
  },
  {
    id: "contact",
    label: "How do I reach you?",
    answer: () => ({
      text: `Email: ${site.email}\nBased in ${site.location}.`,
      actions: [
        { label: "Email me", href: `mailto:${site.email}` },
        { label: "GitHub", href: site.links.github, external: true },
        { label: "LinkedIn", href: site.links.linkedin, external: true },
      ],
    }),
  },
  {
    id: "cv",
    label: "Can I get your CV?",
    answer: () => ({
      text: "Sure, here it is (PDF).",
      actions: [{ label: "Download CV", href: withBase(site.resume), download: true }],
    }),
  },
];

function readMuted() {
  try {
    return typeof window !== "undefined" && localStorage.getItem(MUTE_KEY) === "1";
  } catch {
    return false;
  }
}

const chip =
  "border-line hover:border-accent rounded-full border px-3 py-1.5 text-left text-xs transition-colors";

/**
 * A little companion pinned to the bottom-right corner on every page. It greets visitors,
 * comments as they scroll into each section, and answers a handful of quick questions.
 */
export default function Companion() {
  const pathname = usePathname();
  const tilt = useRef<HTMLDivElement>(null);
  const hideTimer = useRef<number | undefined>(undefined);
  const said = useRef(new Set<string>());
  const mutedRef = useRef(false);
  const openRef = useRef(false);

  const [open, setOpen] = useState(false);
  const [muted, setMuted] = useState(readMuted);
  const [bubble, setBubble] = useState<string | null>(null);
  const [hop, setHop] = useState(0);
  const [answer, setAnswer] = useState<Answer>({
    text: "Hi, I'm Dipon 👋 Pick a question and I'll answer.",
  });

  useEffect(() => {
    mutedRef.current = muted;
    openRef.current = open;
  }, [muted, open]);

  const say = (text: string) => {
    if (mutedRef.current || openRef.current) return;
    setBubble(text);
    setHop((h) => h + 1);
    window.clearTimeout(hideTimer.current);
    hideTimer.current = window.setTimeout(() => setBubble(null), 4800);
  };

  // Greet on arrival, then comment once on each section the visitor scrolls into.
  useEffect(() => {
    const timers: number[] = [];
    const observers: IntersectionObserver[] = [];

    if (pathname === "/") {
      const greet = () =>
        timers.push(
          window.setTimeout(() => {
            said.current.add("top");
            say(sectionLines.top);
          }, 900),
        );
      // wait for the boot intro to finish, if it is showing
      if (document.documentElement.hasAttribute("data-intro")) {
        window.addEventListener("intro:done", greet, { once: true });
      } else {
        greet();
      }
      const io = new IntersectionObserver(
        (entries) => {
          for (const e of entries) {
            const id = e.target.id;
            if (e.isIntersecting && !said.current.has(id) && sectionLines[id]) {
              said.current.add(id);
              say(sectionLines[id]);
            }
          }
        },
        { rootMargin: "-45% 0px -45% 0px" },
      );
      Object.keys(sectionLines)
        .filter((id) => id !== "top")
        .forEach((id) => {
          const el = document.getElementById(id);
          if (el) io.observe(el);
        });
      observers.push(io);
    } else if (!said.current.has("page")) {
      said.current.add("page");
      timers.push(
        window.setTimeout(() => say("Reading a case study? Ask me anything."), 1500),
      );
    }

    return () => {
      timers.forEach((t) => window.clearTimeout(t));
      observers.forEach((o) => o.disconnect());
      window.clearTimeout(hideTimer.current);
    };
  }, [pathname]);

  // Turn a few degrees toward the cursor (skipped for reduced motion).
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const onMove = (e: PointerEvent) => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const el = tilt.current;
        if (!el) return;
        const x = (e.clientX / window.innerWidth) * 2 - 1;
        const y = (e.clientY / window.innerHeight) * 2 - 1;
        el.style.transform = `perspective(700px) rotateY(${x * 14}deg) rotateX(${-y * 7}deg)`;
      });
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(raf);
    };
  }, []);

  // Escape closes the panel.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const toggleMute = () => {
    const next = !muted;
    setMuted(next);
    try {
      localStorage.setItem(MUTE_KEY, next ? "1" : "0");
    } catch {}
  };

  return (
    <div className="pointer-events-none fixed right-2 bottom-0 z-40 sm:right-5 print:hidden">
      {/* speech bubble (auto comments) */}
      <p
        aria-hidden
        className={`border-line bg-surface absolute right-[88%] bottom-[62%] w-max max-w-[11rem] rounded-xl rounded-br-none border px-3 py-2 font-mono text-xs shadow-md transition-all duration-300 sm:max-w-[14rem] ${
          bubble && !open ? "translate-y-0 opacity-100" : "translate-y-1 opacity-0"
        }`}
      >
        {bubble}
      </p>

      {/* question panel */}
      {open && (
        <section
          id="companion-panel"
          aria-label="Ask Dipon"
          className="border-line bg-surface pointer-events-auto absolute right-0 bottom-[calc(100%+0.5rem)] flex max-h-[70vh] w-[min(21rem,calc(100vw-1rem))] flex-col overflow-hidden rounded-2xl border shadow-xl"
        >
          <header className="border-line flex items-center justify-between border-b px-4 py-2.5 font-mono text-xs">
            <span>
              <span className="bg-accent mr-2 inline-block h-1.5 w-1.5 rounded-full" />
              ask dipon
            </span>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close"
              className="text-muted hover:text-fg"
            >
              <X size={16} aria-hidden />
            </button>
          </header>

          <div className="overflow-y-auto px-4 py-3 text-sm">
            <div aria-live="polite">
              <p className="leading-relaxed whitespace-pre-line">{answer.text}</p>
              {answer.actions && (
                <div className="mt-3 flex flex-wrap gap-2">
                  {answer.actions.map((a) =>
                    a.href.startsWith("/") ? (
                      <Link
                        key={a.label}
                        href={a.href}
                        onClick={() => setOpen(false)}
                        className="bg-accent text-accent-fg rounded-full px-3 py-1.5 text-xs font-medium"
                      >
                        {a.label}
                      </Link>
                    ) : (
                      <a
                        key={a.label}
                        href={a.href}
                        download={a.download}
                        target={a.external ? "_blank" : undefined}
                        rel={a.external ? "noopener noreferrer" : undefined}
                        className="bg-accent text-accent-fg rounded-full px-3 py-1.5 text-xs font-medium"
                      >
                        {a.label}
                      </a>
                    ),
                  )}
                </div>
              )}
            </div>

            <div className="border-line mt-4 flex flex-wrap gap-2 border-t pt-3">
              {topics.map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setAnswer(t.answer())}
                  className={chip}
                >
                  {t.label}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={toggleMute}
              aria-pressed={muted}
              className="text-muted hover:text-fg mt-4 font-mono text-[11px] underline-offset-2 hover:underline"
            >
              {muted ? "turn auto-comments on" : "quiet mode (stop auto-comments)"}
            </button>
          </div>
        </section>
      )}

      {/* the character */}
      <button
        type="button"
        aria-expanded={open}
        aria-controls="companion-panel"
        aria-label={open ? "Close the chat with Dipon" : "Chat with Dipon"}
        onClick={() => {
          setOpen((o) => !o);
          setBubble(null);
          setHop((h) => h + 1);
        }}
        className="mascot-float pointer-events-auto block w-[92px] cursor-pointer sm:w-[128px]"
      >
        {/* key restarts the hop animation on every poke */}
        <div key={hop} className={hop > 0 ? "mascot-hop" : ""}>
          <div
            ref={tilt}
            className="transition-transform duration-200 ease-out will-change-transform"
          >
            <Image
              src={withBase("/images/mascot.webp")}
              alt=""
              width={324}
              height={486}
              priority
              draggable={false}
              className="h-auto w-full drop-shadow-[0_8px_12px_rgba(0,0,0,0.25)] select-none"
            />
          </div>
        </div>
      </button>
    </div>
  );
}
