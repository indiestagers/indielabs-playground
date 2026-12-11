"use client";

import { motion, useReducedMotion, type Variants } from "motion/react";
import type { Chip } from "@/content/services";

/**
 * "We spotted this → so we built this", printed as a work-order stub: the
 * problem on the left, a perforated tear line, the fix on the right. On
 * entry the problem lands first, the perforation draws, then the fix slides
 * in from behind the tear, so it reads like the order being filled.
 *
 * Every stat carries its source link. A service with no sourced stat gets
 * no stub at all; we never print an unsourced number.
 */

const EASE = [0.16, 1, 0.3, 1] as const;

const problemV: Variants = {
  hidden: { opacity: 0, y: 10 },
  shown: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE } },
};
const perfV: Variants = {
  hidden: { scaleY: 0, scaleX: 0 },
  shown: {
    scaleY: 1,
    scaleX: 1,
    transition: { delay: 0.35, duration: 0.35, ease: EASE },
  },
};
const fixV: Variants = {
  hidden: { opacity: 0, x: -8 },
  shown: {
    opacity: 1,
    x: 0,
    transition: { delay: 0.6, duration: 0.6, ease: EASE },
  },
};

export function ProblemChip({ chip, index }: { chip: Chip; index: number }) {
  const reduce = useReducedMotion();
  return (
    <motion.li
      className="stub"
      initial={reduce ? false : "hidden"}
      whileInView="shown"
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
    >
      <motion.div variants={problemV} className="stub-half">
        <p className="stub-label">
          <span>We spotted</span>
          <span aria-hidden="true">No. {String(index + 1).padStart(3, "0")}</span>
        </p>
        <p className={`stub-stat${chip.stat.length > 8 ? " is-long" : ""}`}>{chip.stat}</p>
        <p className="stub-problem">{chip.problem}</p>
        <a
          href={chip.source.url}
          target="_blank"
          rel="noopener noreferrer"
          className="stub-source"
          aria-label={`Source: ${chip.source.label} (opens in a new tab)`}
        >
          {chip.source.label} <span aria-hidden="true">↗</span>
        </a>
      </motion.div>

      <motion.div variants={perfV} aria-hidden="true" className="stub-perf" />

      <motion.div variants={fixV} className="stub-half stub-fix">
        <p className="stub-label">
          <span>So we built</span>
        </p>
        <p className="stub-fix-text">{chip.fix}</p>
      </motion.div>
    </motion.li>
  );
}

export function ProblemChips({ chips }: { chips: Chip[] }) {
  if (chips.length === 0) return null;
  return (
    <ul className="grid gap-4" aria-label="Problems we found, and what we built">
      {chips.map((c, i) => (
        <ProblemChip key={c.problem} chip={c} index={i} />
      ))}
    </ul>
  );
}
