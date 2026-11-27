"use client";

import { LazyMotion, domAnimation } from "framer-motion";
import type { ReactNode } from "react";

/**
 * Loads only the DOM animation features we use (no drag/layout features).
 * This keeps the client bundle smaller than importing the full `motion` API.
 * Components inside must use `m.*` instead of `motion.*` (strict mode).
 */
export function MotionProvider({ children }: { children: ReactNode }) {
  return (
    <LazyMotion features={domAnimation} strict>
      {children}
    </LazyMotion>
  );
}
