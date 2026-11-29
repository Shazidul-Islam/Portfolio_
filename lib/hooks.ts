"use client";

import { useSyncExternalStore } from "react";

const noop = () => () => {};

/** True only after hydration. Safe way to render client-only bits. */
export function useHydrated() {
  return useSyncExternalStore(
    noop,
    () => true,
    () => false,
  );
}

/** Live value of the user's "reduce motion" setting. */
export function usePrefersReducedMotion() {
  return useSyncExternalStore(
    (cb) => {
      const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
      mq.addEventListener("change", cb);
      return () => mq.removeEventListener("change", cb);
    },
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    () => false,
  );
}

export type View = "page" | "source";

/** Current view ("page" = cream editorial, "source" = dark code view), read from <html data-view>. */
export function useView(): View {
  return useSyncExternalStore(
    (cb) => {
      const obs = new MutationObserver(cb);
      obs.observe(document.documentElement, { attributes: true, attributeFilter: ["data-view"] });
      return () => obs.disconnect();
    },
    () => (document.documentElement.dataset.view === "source" ? "source" : "page"),
    () => "page",
  );
}

/** Flip between page and source. Uses a circular wipe from (x, y) when the browser supports it. */
export function flipView(origin?: { x: number; y: number }) {
  const root = document.documentElement;
  const next: View = root.dataset.view === "source" ? "page" : "source";
  const apply = () => {
    root.dataset.view = next;
    try {
      localStorage.setItem("view", next);
    } catch {
      /* storage can be blocked; the view still changes for this visit */
    }
  };

  const vt = (
    document as Document & { startViewTransition?: (cb: () => void) => { ready: Promise<void> } }
  ).startViewTransition;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!vt || reduce) {
    apply();
    return;
  }

  const x = origin?.x ?? window.innerWidth - 40;
  const y = origin?.y ?? 32;
  const r = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));
  const transition = vt.call(document, apply);
  transition.ready
    .then(() => {
      root.animate(
        { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${r}px at ${x}px ${y}px)`] },
        {
          duration: 650,
          easing: "cubic-bezier(.65,0,.35,1)",
          pseudoElement: "::view-transition-new(root)",
        },
      );
    })
    .catch(() => {});
}
