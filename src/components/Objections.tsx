import { Reveal } from "@/components/Reveal";

/**
 * Straight answers under the prices. Only terms Chief has approved are stated
 * as fact (month to month, cancel any time); the rest points at the agreement.
 */
const QA = [
  {
    q: "Is there a contract?",
    a: "If we run it for you, it's month to month and you can cancel any time. If you buy it outright, you pay once and it's yours.",
  },
  {
    q: "Who owns what?",
    a: "Your website is yours either way, code and domain. Who holds which accounts depends on the plan, and it is written into your agreement.",
  },
  {
    q: "What if Vera gets stuck?",
    a: "She takes a message and texts it to you. She doesn't guess at prices or make promises for you.",
  },
  {
    q: "What if it doesn't work for us?",
    a: "Talk to Vera before you pay anything, and start with the one thing that hurts most. The rest of the details are in your agreement.",
  },
  {
    q: "Will callers know it's AI?",
    a: "Yes. Vera introduces herself as an AI assistant. Most callers just want someone to pick up and book them in.",
  },
];

export function Objections() {
  return (
    <section aria-labelledby="objections-title" className="border-t border-ink-800">
      <div className="page grid gap-12 px-5 py-24 md:px-10 md:py-32 lg:grid-cols-[1fr_1.3fr]">
        <Reveal>
          <p className="eyebrow mb-6">Before you ask</p>
          <h2 id="objections-title" className="h-display text-4xl md:text-5xl">
            Straight answers.
          </h2>
        </Reveal>
        <div className="faq">
          {QA.map((f) => (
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
