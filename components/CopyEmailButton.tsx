"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, m, useReducedMotion } from "framer-motion";
import { Check, Copy } from "lucide-react";
import { site } from "@/data/site";

/**
 * Copies the email address and shows a short toast.
 * If the clipboard is blocked, it falls back to opening the mail app.
 */
export function CopyEmailButton() {
  const [copied, setCopied] = useState(false);
  const timer = useRef<number | null>(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    return () => {
      if (timer.current) window.clearTimeout(timer.current);
    };
  }, []);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(site.email);
      setCopied(true);
      if (timer.current) window.clearTimeout(timer.current);
      timer.current = window.setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${site.email}`;
    }
  }

  return (
    <>
      <button
        type="button"
        onClick={copyEmail}
        className="border-line bg-surface text-fg hover:border-accent/50 hover:text-accent inline-flex h-11 items-center justify-center gap-2 rounded-lg border px-4 text-sm font-medium transition-colors"
      >
        {copied ? (
          <Check className="text-accent h-4 w-4" aria-hidden="true" />
        ) : (
          <Copy className="h-4 w-4" aria-hidden="true" />
        )}
        {copied ? "Copied" : "Copy email"}
      </button>

      <AnimatePresence>
        {copied ? (
          <div className="pointer-events-none fixed inset-x-0 bottom-6 z-[60] flex justify-center px-5">
            <m.p
              role="status"
              aria-live="polite"
              initial={reduceMotion ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduceMotion ? { opacity: 1 } : { opacity: 0, y: 8 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
              className="border-line bg-surface text-fg rounded-lg border px-3 py-2 font-mono text-xs shadow-lg"
            >
              Email copied to clipboard
            </m.p>
          </div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
