import type { Metadata } from "next";
import Link from "next/link";
import { DETAIL } from "@/content/serviceDetail";
import { SERVICES } from "@/content/services";

export const metadata: Metadata = {
  title: "Questions",
  description: "Short answers about the AI receptionist, follow-up texts, websites, Google Ads and office paperwork.",
  alternates: { canonical: "/faq" },
};

/** Questions that aren't about one service. */
const GENERAL = [
  { q: "How do we start?", a: "A free 15-minute call. We look at how calls and leads reach you today and say straight if we can help." },
  { q: "What happens to my phone number?", a: "You keep it. If you stop, calls simply ring through to you again." },
  { q: "Who are you?", a: "Indielabs, a small team in Kansas City. We set it up with you and keep it running." },
  { q: "Do I need new software?", a: "No. It works with the phone, email and calendar you already use." },
];

const GROUPS = [
  { id: "start", title: "Getting started", faq: GENERAL, href: null as string | null },
  ...SERVICES.map((s) => ({ id: s.slug, title: s.name, faq: DETAIL[s.slug]?.faq ?? [], href: s.href })),
];

/** Every common question in one place, grouped by service. No prices. */
export default function FaqPage() {
  const ld = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: GROUPS.flatMap((g) =>
      g.faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
    ),
  };
  return (
    <main id="main" className="pt-[calc(var(--header-h)+4rem)] pb-24 md:pt-[calc(var(--header-h)+6rem)]">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld).replace(/</g, "\\u003c") }} />
      <div className="page px-5 md:px-10">
        <h1 className="h-display hp-title text-4xl md:text-6xl">
          Questions, answered.
          <span className="hp-soft block">Short and plain.</span>
        </h1>
        <nav aria-label="Jump to" className="faq-jump mt-10">
          {GROUPS.map((g) => (
            <a key={g.id} href={`#${g.id}`} className="lp-tab">
              {g.title}
            </a>
          ))}
        </nav>
        <div className="mt-16 grid gap-20 md:mt-24">
          {GROUPS.map((g) => (
            <section key={g.id} id={g.id} aria-labelledby={`${g.id}-t`} className="grid gap-8 lg:grid-cols-[1fr_1.3fr] lg:gap-16">
              <div>
                <h2 id={`${g.id}-t`} className="h-display text-3xl md:text-4xl">
                  {g.title}
                </h2>
                {g.href ? (
                  <Link href={g.href} className="faq-more mt-4 inline-block">
                    See how it works <span aria-hidden="true">→</span>
                  </Link>
                ) : null}
              </div>
              <dl className="hp-faq">
                {g.faq.map((f) => (
                  <div key={f.q} className="hp-qa">
                    <dt>
                      <h3>{f.q}</h3>
                    </dt>
                    <dd>
                      <p>{f.a}</p>
                    </dd>
                  </div>
                ))}
              </dl>
            </section>
          ))}
        </div>
        <div className="mt-24 text-center">
          <h2 className="h-display mx-auto max-w-3xl text-3xl md:text-5xl">Still wondering about something?</h2>
          <Link href="/contact" className="pill pill-book mt-8">
            Book a 15-minute call
          </Link>
        </div>
      </div>
    </main>
  );
}
