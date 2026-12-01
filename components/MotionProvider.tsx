"use client";

import { LazyMotion } from "motion/react";

// Animation features are fetched after hydration, off the critical path.
const loadFeatures = () => import("./motion-features").then((mod) => mod.default);

/**
 * Loads only the DOM animation feature set (animate, exit, hover/tap, whileInView).
 * Components use the lightweight `m.*` elements; `strict` throws if a full
 * `motion.*` component sneaks back in and defeats the code-splitting.
 */
export function MotionProvider({ children }: { children: React.ReactNode }) {
  return (
    <LazyMotion features={loadFeatures} strict>
      {children}
    </LazyMotion>
  );
}
