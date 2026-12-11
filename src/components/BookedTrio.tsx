import { BOOKED } from "@/content/home";
import { WorkOrder } from "@/components/WorkOrder";

const TILT = [-4, 1.5, 5];

/** Dawn, after the night shift: three torn stubs, one per trade. */
export function BookedTrio() {
  return (
    <section aria-labelledby="booked-title" className="booked">
      <div className="page px-5 md:px-10">
        <p className="eyebrow mb-5">7:58 AM · On your desk</p>
        <h2
          id="booked-title"
          className="font-display text-4xl leading-[0.95] font-extrabold tracking-[-0.045em] text-ink-100 md:text-6xl"
        >
          You slept.{" "}
          <span className="accent-line font-normal text-signal-500">
            Vera booked three jobs.
          </span>
        </h2>
        <p className="mt-5 max-w-md text-ink-400">
          Each call written up with a time, texted to you as it happens, so
          the morning starts with a list instead of a voicemail box. These are
          illustrations from three kinds of business; every caller hears that
          Vera is an AI assistant.
        </p>
        <div className="booked-fan">
          {BOOKED.map((b, i) => (
            <WorkOrder key={b.no} {...b} tilt={TILT[i]} className="wo-torn" />
          ))}
        </div>
      </div>
    </section>
  );
}
