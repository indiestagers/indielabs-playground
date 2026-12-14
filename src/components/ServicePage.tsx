import Link from "next/link";
import type { ReactNode } from "react";
import type { Service } from "@/content/services";
import { ProblemSection } from "@/components/ProblemChip";
import { SinglePlan } from "@/components/PlansSection";
import { Reveal } from "@/components/Reveal";
import { PainAndSteps, ServiceFaq } from "@/components/ServiceDetail";
import { DETAIL } from "@/content/serviceDetail";
import { SmoothScroll } from "@/components/SmoothScroll";
import { WorkOrder } from "@/components/WorkOrder";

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
          <div className="page grid gap-14 px-5 pt-[calc(var(--header-h)+5rem)] pb-20 md:px-10 md:pt-[calc(var(--header-h)+7rem)] md:pb-28 lg:grid-cols-[1.25fr_1fr] lg:items-center lg:gap-16">
           <div>
            <p className="eyebrow mb-6">{service.kicker}</p>
            <h1 className="h-display hp-title text-balance text-[clamp(2.5rem,5vw,4.5rem)]">
              {service.headline}
              <span className="hp-soft block">{service.accent}</span>
            </h1>
            <p className="mt-8 max-w-2xl text-lg text-ink-200 lg:text-[1.375rem] lg:leading-relaxed">{service.summary}</p>
            <div className="mt-10 flex flex-wrap gap-3">
              <Link href="/contact" className="pill pill-solid">
                Book a 15-minute call
              </Link>
              <Link
                href={service.planSlug ? "#plan" : "#price"}
                className="pill pill-ghost"
              >
                {service.planSlug ? "See the price" : "How pricing works"}
              </Link>
            </div>
           </div>
            {service.order ? (
              <figure className="hp-hero-order svc-order">
                <WorkOrder
                  business={service.order.business}
                  label={service.order.label}
                  lines={service.order.lines}
                  stamp={service.order.stamp}
                  tilt={-1.5}
                  className="hp-wo"
                />
                <figcaption className="hp-hero-order-cap">{service.order.caption}</figcaption>
              </figure>
            ) : null}
          </div>
        </section>

        <PainAndSteps slug={service.slug} />

        {signature}

        <ProblemSection chips={service.chips} />

        <section aria-labelledby="includes" className="border-t border-ink-800">
          <div className="page grid gap-12 px-5 py-16 md:px-10 md:py-24 lg:grid-cols-[1fr_1.3fr]">
            <Reveal>
              <h2 id="includes" className="h-display text-4xl md:text-5xl">
                {DETAIL[service.slug]?.titles.get ?? "What you get."}
              </h2>
            </Reveal>
            <ul className="hp-plan-list space-y-4 text-lg text-ink-100 lg:text-xl">
              {service.includes.map((item) => (
                <li key={item} className="plan-include">
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </section>

        <ServiceFaq slug={service.slug} />

        {service.planSlug ? (
          <div id="plan">
            <SinglePlan slug={service.planSlug} />
          </div>
        ) : (
          <section id="price" aria-labelledby="price-title" className="border-t border-ink-800">
            <div className="page px-5 py-16 md:px-10 md:py-24">
              <p className="eyebrow mb-6">What it costs</p>
              <h2 id="price-title" className="h-display max-w-3xl text-4xl md:text-5xl">
                Quoted for your business.
                <span className="hp-soft block">After a 15-minute call.</span>
              </h2>
              <p className="mt-6 max-w-2xl text-lg text-ink-200 lg:text-xl">
                No hourly meter, and no long-term contract. You can stop any time.
              </p>
              <Link href="/contact" className="pill pill-solid mt-8">
                Book a 15-minute call
              </Link>
            </div>
          </section>
        )}
      </main>
    </>
  );
}
