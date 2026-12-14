/**
 * A paper work-order stub: what Vera leaves on the desk for each booking.
 * Paper, not glass, on purpose. Animation hooks (data-line, data-wo-top,
 * data-stamp) are driven by the night-shift timeline; static everywhere else.
 */
export function WorkOrder({
  business,
  no,
  label = "Example",
  lines,
  stamp,
  tilt = 0,
  className = "",
}: {
  business: string;
  /** Ticket number. Omit it to show `label` instead (no invented numbers). */
  no?: string;
  label?: string;
  lines: string[];
  stamp: string;
  tilt?: number;
  className?: string;
}) {
  return (
    <div
      className={`wo ${className}`}
      style={tilt ? ({ "--tilt": `${tilt}deg` } as React.CSSProperties) : undefined}
    >
      <span className="ex-tag wo-ex">Example</span>
      <div data-wo-top className="wo-top">
        <p className="wo-head">
          <span>Work order</span>
          <span>{no ? `No. ${no}` : label}</span>
        </p>
        <ul className="wo-lines">
          {lines.map((l) => (
            <li key={l} data-line className={l.startsWith("“") ? "wo-said" : undefined}>
              {l}
            </li>
          ))}
        </ul>
      </div>
      <div className="wo-perf" aria-hidden="true" />
      <div className="wo-bot">
        <span className="wo-biz">{business}</span>
        <span data-stamp className="wo-stamp">
          {stamp}
        </span>
      </div>
    </div>
  );
}
