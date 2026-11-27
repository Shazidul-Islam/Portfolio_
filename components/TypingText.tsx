"use client";

import { useEffect, useState } from "react";
import { useReducedMotion } from "framer-motion";

/**
 * Types the role line, pauses, deletes it and moves to the next one.
 * Screen readers get one stable line instead of the animation.
 */
export function TypingText({ lines }: { lines: readonly string[] }) {
  const [index, setIndex] = useState(0);
  const [charCount, setCharCount] = useState(0);
  const [deleting, setDeleting] = useState(false);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (reduceMotion) return;

    const current = lines[index];

    // Finished typing: wait, then start deleting.
    if (!deleting && charCount === current.length) {
      const timeout = setTimeout(() => setDeleting(true), 1900);
      return () => clearTimeout(timeout);
    }

    // Finished deleting: pause briefly, then move to the next line.
    if (deleting && charCount === 0) {
      const timeout = setTimeout(() => {
        setDeleting(false);
        setIndex((value) => (value + 1) % lines.length);
      }, 250);
      return () => clearTimeout(timeout);
    }

    const timeout = setTimeout(
      () => setCharCount((value) => value + (deleting ? -1 : 1)),
      deleting ? 25 : 55,
    );

    return () => clearTimeout(timeout);
  }, [charCount, deleting, index, lines, reduceMotion]);

  const visible = reduceMotion ? lines[0] : lines[index].slice(0, charCount);

  return (
    <p className="text-muted mt-4 font-mono text-sm sm:text-base">
      <span className="text-accent mr-1.5" aria-hidden="true">
        &gt;
      </span>
      <span className="sr-only">{lines[0]}</span>
      <span aria-hidden="true">{visible}</span>
      <span
        aria-hidden="true"
        className="cursor-blink bg-accent ml-0.5 inline-block h-[1em] w-[0.55ch] translate-y-[0.15em]"
      />
    </p>
  );
}
