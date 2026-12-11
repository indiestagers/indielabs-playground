"use client";

import type { ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";

/**
 * Scroll-entry reveal. Deliberately small: 14px of travel and a short fade.
 *
 * The reference sites all under-animate their body content — the drama lives
 * in the pinned product sequences, and everything else just settles into
 * place. Big slide-ins here would read as a template.
 *
 * `once` is on so content never re-animates when scrolling back up, which is
 * the single most common way this pattern starts to feel cheap.
 */
export function Reveal({
  children,
  delay = 0,
}: {
  children: ReactNode;
  delay?: number;
}) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      initial={reduceMotion ? false : { opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -12% 0px" }}
      transition={{ delay, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  );
}
