import Link from "next/link";
import {
  PLANS,
  PLAN_MODES,
  QUOTED,
  QUOTED_TERMS,
  formatUSD,
  type Plan,
  type PlanMode,
  type PlanSlug,
} from "@/content/plans";

/**
 * Plans. The mode switch is two real labelled radios, and the price swap is
 * pure CSS (`:has(:checked)`), so it works before hydration and with
 * JavaScript off. Every number comes from `src/content/plans.ts`.
 */

function PriceBlock({ plan, mode }: { plan: Plan; mode: PlanMode }) {
  const p = plan.price[mode];
  return (
    <div data-mode={mode} className="plan-price">
      {p.monthly && p.monthlyLabel ? (
        <>
          <p className="flex flex-wrap items-baseline gap-x-2">
            <span className="plan-amount">{formatUSD(p.once)}</span>
            <span className="text-ink-300">{p.onceLabel ?? "to build"}</span>
          </p>
          <p className="mt-1 text-ink-200">
            then {formatUSD(p.monthly)} a month for {p.monthlyLabel.toLowerCase()}
          </p>
        </>
      ) : p.monthly ? (
        <>
          <p className="flex flex-wrap items-baseline gap-x-2">
            <span className="plan-amount">{formatUSD(p.monthly)}</span>
            <span className="text-ink-300">
              /mo{p.monthlyLabel ? ` ${p.monthlyLabel}` : ""}
            </span>
          </p>
          <p className="mt-1 text-ink-200">
            plus {formatUSD(p.once)} {p.onceLabel ?? "to set up"}
          </p>
        </>
      ) : (
        <>
          <p className="flex flex-wrap items-baseline gap-x-2">
            <span className="plan-amount">{formatUSD(p.once)}</span>
            <span className="text-ink-300">once</span>
          </p>
          <p className="mt-1 text-ink-200">No monthly fee from us</p>
        </>
      )}
      {p.note ? <p className="mt-4 text-base text-ink-200 lg:text-lg">{p.note}</p> : null}
    </div>
  );
}

export function PlanCard({
  plan,
  headingLevel = "h3",
}: {
  plan: Plan;
  headingLevel?: "h2" | "h3";
}) {
  const H = headingLevel;
  return (
    <article className="plan-card">
      <header>
        <H className="font-display text-2xl font-bold tracking-[-0.03em] text-ink-100">
          {plan.name}
        </H>
        <p className="mt-2 text-ink-200 lg:text-lg">{plan.line}</p>
      </header>
      <div className="mt-8">
        {PLAN_MODES.map((m) => (
          <PriceBlock key={m.id} plan={plan} mode={m.id} />
        ))}
      </div>
      {PLAN_MODES.map((m) => (
        <ul
          key={m.id}
          data-mode={m.id}
          className="plan-tear mt-8 space-y-3 pt-6 text-ink-100 lg:text-lg"
        >
          {plan.includes[m.id].map((item) => (
            <li key={item} className="plan-include">
              {item}
            </li>
          ))}
        </ul>
      ))}
      <Link
        href={`/contact?plan=${plan.slug}`}
        className="pill pill-ghost mt-8 self-start"
        aria-label={`Book a call about ${plan.name}`}
      >
        Book a call <span aria-hidden="true">→</span>
      </Link>
    </article>
  );
}

export function ModeSwitch({ id }: { id: string }) {
  return (
    <fieldset className="mode-switch">
      <legend className="sr-only">How you want it</legend>
      <div className="mode-track">
        {PLAN_MODES.map((m, i) => (
          <label key={m.id} className="mode-option">
            <input
              type="radio"
              name={`${id}-mode`}
              value={m.id}
              defaultChecked={i === 0}
              data-plan-mode={m.id}
            />
            <span>{m.label}</span>
          </label>
        ))}
      </div>
      {PLAN_MODES.map((m) => (
        <p key={m.id} data-mode={m.id} className="mt-4 max-w-xl text-lg text-ink-200">
          {m.explainer}
        </p>
      ))}
    </fieldset>
  );
}

export function PlansSection() {
  return (
    <section id="plans" aria-labelledby="plans-title" className="plans border-t border-ink-800">
      <div className="page px-5 py-20 md:px-10 md:py-28">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.2fr] lg:items-end">
          <div>
            <p className="eyebrow mb-6">Plans</p>
            <h2 id="plans-title" className="h-display text-4xl md:text-6xl">
              Three ways in.
              <br />
              <span className="hp-soft">
                Pay once, or let us run it.
              </span>
            </h2>
          </div>
          <ModeSwitch id="plans" />
        </div>

        <div className="mt-14 grid gap-4 md:grid-cols-3">
          {PLANS.map((plan) => (
            <PlanCard key={plan.slug} plan={plan} />
          ))}
        </div>

        <div className="mt-6 grid gap-6 rounded-md border border-ink-800 p-6 md:grid-cols-[1fr_auto] md:items-center md:p-8">
          <div>
            <p className="eyebrow mb-3">Also built to order</p>
            <p className="text-ink-200">
              {QUOTED.map((q, i) => (
                <span key={q.name}>
                  {q.name}
                  {q.from ? ` (from ${formatUSD(q.from)})` : ""}
                  {i < QUOTED.length - 1 ? " · " : ""}
                </span>
              ))}
            </p>
            <p className="mt-2 text-lg text-ink-200">{QUOTED_TERMS}</p>
          </div>
          <Link href="/automations" className="pill pill-ghost self-start md:self-auto">
            See what else we build <span aria-hidden="true">→</span>
          </Link>
        </div>

      </div>
    </section>
  );
}

/** One plan, with its own mode switch, for a service page. */
export function SinglePlan({ slug }: { slug: PlanSlug }) {
  const plan = PLANS.find((p) => p.slug === slug);
  if (!plan) return null;
  return (
    <section aria-labelledby={`plan-${slug}`} className="plans border-t border-ink-800">
      <div className="page grid gap-12 px-5 py-16 md:px-10 md:py-24 lg:grid-cols-[1fr_1fr] lg:items-start">
        <div>
          <p className="eyebrow mb-6">What it costs</p>
          <h2 id={`plan-${slug}`} className="h-display text-4xl md:text-6xl">
            {plan.name}.
            <span className="hp-soft block">One plan, two ways to pay.</span>
          </h2>
          <div className="mt-10">
            <ModeSwitch id={`single-${slug}`} />
          </div>
          <p className="mt-8 text-lg text-ink-100">No long-term contract. Month to month. Cancel any time by phone or email.</p>
          <Link href="/#plans" className="mt-4 inline-block text-ink-300 underline decoration-ink-600 underline-offset-4 hover:text-ink-100">
            Compare all plans
          </Link>
        </div>
        <PlanCard plan={plan} />
      </div>
    </section>
  );
}
