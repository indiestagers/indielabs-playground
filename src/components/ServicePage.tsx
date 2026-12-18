import Link from "next/link";
import type { ReactNode } from "react";
import type { Service } from "@/content/services";
import { PainAndSteps, ServiceFaq, ServiceIncludes } from "@/components/ServiceDetail";
import { SmoothScroll } from "@/components/SmoothScroll";
import { WorkOrder } from "@/components/WorkOrder";

/**
 * Shared layout for a service page: hero, how it works, the page's one
 * signature piece (passed in as `signature`), what you get, questions.
 * Copy comes from `src/content/services.ts` and `serviceDetail.ts`.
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
              <Link href="/contact" className="pill pill-book">
                Book a 15-minute call
              </Link>
              <Link href={`#how-${service.slug}`} className="pill pill-ghost">
                How it works
              </Link>
            </div>
           </div>
            {service.phone ? (
              <figure className="svc-phone-fig">
                <div className="svc-phone" aria-label={`Example site for ${service.phone.business}`}>
                  <span className="ex-tag svc-phone-ex">Example</span>
                  <div className="svc-phone-bar"><span>{service.phone.business}</span><span aria-hidden="true">☰</span></div>
                  <p className="svc-phone-h">{service.phone.line}</p>
                  <span className="svc-phone-call">{service.phone.call}</span>
                  <p className="svc-phone-note">{service.phone.note}</p>
                  <ul className="svc-phone-rows">{service.phone.services.map((x) => <li key={x}>{x}<span aria-hidden="true">›</span></li>)}</ul>
                </div>
                <figcaption className="hp-hero-order-cap">{service.phone.caption}</figcaption>
              </figure>
            ) : service.order ? (
              <figure className="hp-hero-order svc-order">
                <WorkOrder
                  business={service.order.business}
                  label={service.order.label}
                  title={service.order.title}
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

        <ServiceIncludes service={service} />

        <ServiceFaq slug={service.slug} />
      </main>
    </>
  );
}
