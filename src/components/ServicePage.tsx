import Link from "next/link";
import type { ReactNode } from "react";
import type { Service } from "@/content/services";
import { ProblemChips } from "@/components/ProblemChip";
import { SinglePlan } from "@/components/PlansSection";
import { Reveal } from "@/components/Reveal";
import { SmoothScroll } from "@/components/SmoothScroll";
import { QUOTED_TERMS } from "@/content/plans";

/**
 * Shared layout for a service page: hero, the spotted→built stubs, the
 * page's one signature piece (passed in as `signature`), what's included,
 * then the plan. Copy comes from `src/content/services.ts`.
 */
export function ServicePage({
  service,
  signature,
}: {
  service: Service;
  signature?: ReactNode;
}) {
  return (
    <>
      <SmoothScroll />
      <main id="main">
        <section className="relative">
          <div className="page px-5 pt-[calc(var(--header-h)+5rem)] pb-20 md:px-10 md:pt-[calc(var(--header-h)+8rem)] md:pb-28">
            <p className="eyebrow mb-8">{service.kicker}</p>
            <h1 className="h-display max-w-5xl text-[clamp(2.75rem,8vw,7.5rem)]">
              {service.headline}
              <br />
              <span className="accent-line font-normal text-signal-500">
                {service.accent}
              </span>
            </h1>
            <p className="mt-8 max-w-xl text-lg text-ink-300">{service.summary}</p>
            <div className="mt-10 flex flex-wrap gap-3">
              <Link href="/contact" className="pill pill-solid">
                Book a call
              </Link>
              <Link
                href={service.planSlug ? "#plan" : "/#plans"}
                className="pill pill-ghost"
              >
                {service.planSlug ? "See the price" : "See plans"}
              </Link>
            </div>
          </div>
        </section>

        {service.chips.length > 0 ? (
          <section aria-label="What we spotted" className="border-t border-ink-800">
            <div className="page px-5 py-20 md:px-10 md:py-28">
              <ProblemChips chips={service.chips} />
            </div>
          </section>
        ) : null}

        {signature}

        <section aria-labelledby="includes" className="border-t border-ink-800">
          <div className="page grid gap-12 px-5 py-24 md:px-10 md:py-32 lg:grid-cols-[1fr_1.3fr]">
            <Reveal>
              <p className="eyebrow mb-6">What you get</p>
              <h2 id="includes" className="h-display text-4xl md:text-5xl">
                The short list.
              </h2>
            </Reveal>
            <ul className="grid gap-px overflow-hidden rounded-md border border-ink-800 bg-ink-800 sm:grid-cols-2">
              {service.includes.map((item, i) => (
                <li key={item} className="bg-ink-950 p-6 md:p-8">
                  <span className="eyebrow">{String(i + 1).padStart(2, "0")}</span>
                  <p className="mt-4 text-ink-100">{item}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {service.planSlug ? (
          <div id="plan">
            <SinglePlan slug={service.planSlug} />
          </div>
        ) : (
          <section className="border-t border-ink-800">
            <div className="page flex flex-col gap-8 px-5 py-24 md:flex-row md:items-end md:justify-between md:px-10 md:py-32">
              <div>
                <p className="eyebrow mb-6">Price</p>
                <h2 className="h-display text-4xl md:text-5xl">
                  Built to order.
                  <br />
                  <span className="accent-line font-normal text-signal-500">
                    {QUOTED_TERMS}
                  </span>
                </h2>
              </div>
              <Link href="/contact" className="pill pill-solid self-start md:self-auto">
                Book the call
              </Link>
            </div>
          </section>
        )}
      </main>
    </>
  );
}
