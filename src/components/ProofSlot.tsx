import Image from "next/image";
import { PROOF, type Proof } from "@/content/homePage";
import { withBase } from "@/lib/withBase";

/**
 * The proof block: a real Vera call recording with its transcript, or a real
 * owner/founder photo. Content lives in `PROOF` (content/homePage.ts); while
 * it is null this renders nothing, so the page never shows a placeholder,
 * stock photo or invented quote.
 */
export function ProofSlot({ proof = PROOF }: { proof?: Proof | null }) {
  if (!proof) return null;
  return (
    <section aria-labelledby="proof-title" className="border-t border-ink-800">
      <div className="page grid gap-12 px-5 py-24 md:px-10 md:py-32 lg:grid-cols-[1fr_1.1fr] lg:items-center">
        {proof.kind === "recording" ? <Recording proof={proof} /> : <Person proof={proof} />}
      </div>
    </section>
  );
}

function Recording({ proof }: { proof: Extract<Proof, { kind: "recording" }> }) {
  return (
    <>
      <div>
        <h2 id="proof-title" className="h-display text-4xl md:text-5xl">
          {proof.title}
        </h2>
        <p className="mt-4 text-lg text-ink-200">{proof.note}</p>
        <div className="hp-audio mt-8">
          <audio controls preload="none" src={withBase(proof.audio)} className="w-full">
            Your browser can&apos;t play this recording.
          </audio>
          <p className="mt-2 text-sm text-ink-300">{proof.duration}</p>
        </div>
      </div>
      <div className="ec-card ec-talk hp-proof-transcript">
        <p className="ec-small">
          <span>Transcript</span>
        </p>
        {proof.transcript.map((l, i) => (
          <p key={i} className={l.who === "Vera" ? "is-vera" : undefined}>
            <span className="ec-who">{l.who}</span>
            {l.text}
          </p>
        ))}
      </div>
    </>
  );
}

function Person({ proof }: { proof: Extract<Proof, { kind: "photo" }> }) {
  return (
    <>
      <div className="hp-proof-photo">
        <Image
          src={withBase(proof.photo)}
          alt={proof.alt}
          fill
          sizes="(min-width: 1024px) 45vw, 100vw"
          className="object-cover"
        />
      </div>
      <div>
        {proof.quote ? (
          <blockquote id="proof-title" className="h-display text-3xl md:text-4xl">
            “{proof.quote}”
          </blockquote>
        ) : (
          <h2 id="proof-title" className="h-display text-4xl md:text-5xl">
            Who you&apos;ll talk to.
          </h2>
        )}
        <p className="mt-6 text-lg text-ink-100">{proof.name}</p>
        <p className="text-ink-300">{proof.role}</p>
      </div>
    </>
  );
}
