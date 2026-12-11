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

/** The stubs with their header: the "we spotted this, so we built this"
 *  block used on the home page and every service page that has a
 *  sourced stat. */
export function ProblemSection({
  chips,
  eyebrow = "Why we built it",
}: {
  chips: Chip[];
  eyebrow?: string;
}) {
  if (chips.length === 0) return null;
  return (
    <section aria-labelledby="spotted-title" className="border-t border-ink-800">
      <div className="page px-5 py-20 md:px-10 md:py-28">
        <div className="mb-12 grid gap-6 md:mb-16 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] md:items-end">
          <div>
            <p className="eyebrow mb-5">{eyebrow}</p>
            <h2 id="spotted-title" className="h-display text-4xl text-ink-100 md:text-6xl">
              We spotted this.{" "}
              <span className="font-accent font-normal italic tracking-[-0.02em] text-signal-500">
                So we built this.
              </span>
            </h2>
          </div>
          <p className="max-w-md text-ink-300 md:justify-self-end">
            Every number here links to where it came from. Where we couldn&apos;t
            find a solid one, we left it out.
          </p>
        </div>
        <ProblemChips chips={chips} />
      </div>
    </section>
  );
}

export function ProblemChips({ chips }: { chips: Chip[] }) {
  if (chips.length === 0) return null;
  return (
    <ul
      className={`grid gap-4${chips.length >= 3 ? " 2xl:grid-cols-2" : ""}`}
      aria-label="Problems we found, and what we built"
    >
      {chips.map((c, i) => (
        <ProblemChip key={c.problem} chip={c} index={i} />
      ))}
    </ul>
  );
}
