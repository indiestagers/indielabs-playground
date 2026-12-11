"use client";

import { useEffect, useRef } from "react";
import type { Chip } from "@/content/services";

/**
 * "We spotted this → so we built this", printed as a work-order stub: the
 * problem on the left, a perforated tear line, the fix on the right. On
 * entry the problem lands first, the perforation draws, then the fix slides
 * in from behind the tear, so it reads like the order being filled.
 *
 * Motion is CSS (see `.stub-armed` in globals.css), armed only once the
 * script runs, so no-JS and reduced-motion readers see the finished stub.
 *
 * Every stat carries its source link. A service with no sourced stat gets
 * no stub at all; we never print an unsourced number.
 */

export function ProblemChip({ chip, index }: { chip: Chip; index: number }) {
  const ref = useRef<HTMLLIElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (el.getBoundingClientRect().top < window.innerHeight * 0.9) return;
    el.classList.add("stub-armed");
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        el.classList.add("stub-in");
        io.disconnect();
      },
      { rootMargin: "0px 0px -10% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <li ref={ref} className="stub">
      <div className="stub-half">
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
      </div>

      <div aria-hidden="true" className="stub-perf" />

      <div className="stub-half stub-fix">
        <p className="stub-label">
          <span>So we built</span>
        </p>
        <p className="stub-fix-text">{chip.fix}</p>
      </div>
    </li>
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
