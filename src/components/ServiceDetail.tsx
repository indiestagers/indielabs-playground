import { DETAIL } from "@/content/serviceDetail";
import { Reveal } from "@/components/Reveal";

/** The pain, then how it works, as numbered work-order steps. */
export function PainAndSteps({ slug }: { slug: string }) {
  const d = DETAIL[slug];
  if (!d) return null;
  return (
    <section aria-labelledby={`how-${slug}`} className="relative z-10 border-t border-ink-800 bg-ink-950">
      <div className="page grid gap-14 px-5 py-24 md:px-10 md:py-32 lg:grid-cols-[1fr_1.2fr] lg:gap-20">
        <Reveal>
          <p className="eyebrow mb-6">The problem</p>
          <p className="max-w-lg text-2xl leading-snug text-ink-100 md:text-3xl">{d.pain}</p>
        </Reveal>
        <div>
          <h2 id={`how-${slug}`} className="eyebrow mb-6">How it works</h2>
          <ol className="steps">
            {d.steps.map((s, i) => (
              <li key={s.t} className="step">
                <span className="step-n">{String(i + 1).padStart(2, "0")}</span>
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
      <div className="page grid gap-12 px-5 py-24 md:px-10 md:py-32 lg:grid-cols-[1fr_1.3fr]">
        <h2 id={`faq-${slug}`} className="h-display text-4xl md:text-5xl">
          Fair questions.
        </h2>
        <div className="faq">
          {d.faq.map((f) => (
            <details key={f.q} className="faq-item">
              <summary>{f.q}</summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
