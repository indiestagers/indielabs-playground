import { DETAIL } from "@/content/serviceDetail";
import { Reveal } from "@/components/Reveal";

/** The pain, then how it works, as numbered work-order steps. */
export function PainAndSteps({ slug }: { slug: string }) {
  const d = DETAIL[slug];
  if (!d) return null;
  return (
    <section aria-labelledby={`how-${slug}`} className="relative z-10 border-t border-ink-800 bg-ink-950">
      <div className="page grid gap-14 px-5 py-16 md:px-10 md:py-24 lg:grid-cols-[1fr_1.2fr] lg:gap-20">
        <Reveal>
          <p className="max-w-xl font-display text-2xl leading-snug font-bold tracking-[-0.02em] text-ink-100 md:text-[2rem]">{d.pain}</p>
        </Reveal>
        <div>
          <h2 id={`how-${slug}`} className="h-display mb-6 text-3xl md:text-4xl">How it works.</h2>
          <ol className="steps">
            {d.steps.map((s, i) => (
              <li key={s.t} className="step">
                <span className="step-n">{i + 1}</span>
                <div>
                  <p className="step-t">{s.t}</p>
                  <p className="step-d">{s.d}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

/** Three plain questions, native disclosure so it works without JS. */
export function ServiceFaq({ slug }: { slug: string }) {
  const d = DETAIL[slug];
  if (!d) return null;
  return (
    <section aria-labelledby={`faq-${slug}`} className="relative z-10 border-t border-ink-800 bg-ink-950">
      <div className="page grid gap-12 px-5 py-16 md:px-10 md:py-24 lg:grid-cols-[1fr_1.3fr]">
        <h2 id={`faq-${slug}`} className="h-display text-4xl md:text-5xl">
          Questions owners ask.
        </h2>
        <dl className="hp-faq">
          {d.faq.map((f) => (
            <div key={f.q} className="hp-qa">
              <dt><h3>{f.q}</h3></dt>
              <dd><p>{f.a}</p></dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
