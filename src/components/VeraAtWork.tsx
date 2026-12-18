import Link from "next/link";
import { Reveal } from "@/components/Reveal";
import { WorkOrder } from "@/components/WorkOrder";

/**
 * What Vera does and the questions about her, told as one call: the caller
 * asks what owners ask, she answers calmly, and her notes fill in beside it.
 * Each exchange carries the plain answer for the owner underneath.
 * Illustrative, and labelled as an example.
 */
const CALL: { caller: string; vera: string; note: string }[] = [
  {
    caller: "Wait, am I talking to a real person?",
    vera: "I'm Vera, the AI assistant for Reyes Plumbing. I can book a visit or take a message.",
    note: "She always tells callers she's an AI assistant.",
  },
  {
    caller: "How much is a new water heater?",
    vera: "The owner quotes those after a look. I can book that visit for Thursday at 10.",
    note: "She only gives the prices you approve.",
  },
  {
    caller: "It's leaking right now. Can I talk to someone?",
    vera: "I'm putting you through to the on-call tech now.",
    note: "Urgent calls go to the number you pick.",
  },
];

export function VeraAtWork() {
  return (
    <section aria-labelledby="vera-work" className="relative z-10 border-t border-ink-800 bg-ink-950">
      <div className="page grid gap-14 px-5 py-20 md:px-10 md:py-28 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
        <div>
          <h2 id="vera-work" className="h-display text-4xl md:text-6xl">
            Vera at work.
            <span className="hp-soft block">Calm on the phone. Notes for you.</span>
          </h2>
          <figure className="vaw-notes mt-12">
            <WorkOrder
              business="Reyes Plumbing"
              label="Vera · 9:42 PM"
              title="Call notes"
              lines={["Answered in your business name", "Water heater: visit Thu 10:00 AM", "Leak on Elm St: sent to on-call tech"]}
              stamp="Booked"
              tilt={-1.5}
              className="hp-wo"
            />
            <figcaption className="hp-hero-order-cap">Example. The business and names are made up.</figcaption>
          </figure>
          <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3">
            <Link href="/contact" className="pill pill-book">
              Book a 15-minute call
            </Link>
            <Link href="/faq#ai-receptionist" className="faq-more">
              More questions? Read the FAQ <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>

        <ol className="vaw-call" aria-label="Example call">
          {CALL.map((c, i) => (
            <li key={c.caller}>
              <Reveal delay={0.05 * i}>
                <p className="vaw-line">
                  <span className="vaw-who">Caller</span>
                  <span className="vaw-said text-ink-300">{c.caller}</span>
                </p>
                <p className="vaw-line mt-4">
                  <span className="vaw-who vaw-vera">Vera</span>
                  <span className="vaw-said">{c.vera}</span>
                </p>
                <p className="vaw-note">{c.note}</p>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
