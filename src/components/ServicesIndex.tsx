"use client";

import Link from "next/link";
import { useState } from "react";
import type { Service } from "@/content/services";
import { VERA } from "@/lib/veraMedia";
import { withBase } from "@/lib/withBase";
import { CALLS_ON } from "@/lib/voiceDemo";

/**
 * Home services index. Each row is a link; on wide screens hovering or
 * focusing a row plays that service's mini demo in a sticky preview pane
 * (a small, looping version of its page's signature). On phones each row
 * carries its own demo inline, so nothing depends on hover.
 *
 * Demos are pure CSS loops (no JS per frame) and stop under reduced motion.
 */

function Demo({ slug }: { slug: string }) {
  switch (slug) {
    case "ai-receptionist":
      return (
        <div className="demo demo-vera">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={VERA.homeThumb} alt="" loading="lazy" decoding="async" />
          <i className="demo-vera-ring" />
          <p className="demo-tag">
            <span className="shift-live" /> Incoming · 11:42 PM
          </p>
          <p className="demo-bubble">Booked Thursday, 10:00 AM.</p>
        </div>
      );
    case "ads":
      return (
        <div className="demo auc-map">
          <span className="auc-radar" />
          <span className="auc-pin is-you" style={{ left: "38%", top: "40%" }}>
            <b>You</b>
          </span>
          <span className="auc-pin" style={{ left: "70%", top: "32%" }} />
          <span className="auc-pin" style={{ left: "66%", top: "70%" }} />
          <span className="auc-pin" style={{ left: "22%", top: "72%" }} />
          <p className="auc-map-cap">
            <span className="shift-live" /> Ad shown · call tapped
          </p>
        </div>
      );
    case "crm":
      return (
        <div className="demo demo-pipe">
          {["New", "Quoted", "Booked"].map((h) => (
            <span key={h} className="demo-pipe-h">
              {h}
            </span>
          ))}
          {[0, 1, 2, 3].map((i) => (
            <span key={i} className="demo-pipe-lane">
              <i style={{ animationDelay: `${-i * 1.3}s` }} />
            </span>
          ))}
        </div>
      );
    case "websites":
      return (
        <div className="demo demo-site">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={withBase("/work/ember-oak/hero-m.webp")} alt="" loading="lazy" decoding="async" />
          <p className="demo-tag">Ember &amp; Oak · concept build</p>
        </div>
      );
    case "automations":
      return (
        <div className="demo demo-inbox">
          {Array.from({ length: 7 }, (_, i) => (
            <i key={i} className={i === 1 || i === 4 ? "is-keep" : ""} />
          ))}
          <p className="demo-tag">47 in · 3 need you</p>
        </div>
      );
    default:
      return null;
  }
}

export function ServicesIndex({ services }: { services: Service[] }) {
  const [active, setActive] = useState(0);

  return (
    <div className="svc">
      <ul className="svc-list border-t border-ink-800">
        {services.map((s, i) => (
          <li key={s.slug} className="border-b border-ink-800">
            <Link
              href={s.href}
              className="service-row group"
              data-active={i === active ? "" : undefined}
              onMouseEnter={() => setActive(i)}
              onFocus={() => setActive(i)}
            >
              <span className="eyebrow">{String(i + 1).padStart(2, "0")}</span>
              <span className="service-row-name">{s.name}</span>
              <span className="service-row-summary">{s.summary}</span>
              <span className="svc-ticket">
                <span className="svc-ticket-text">
                  {!CALLS_ON && s.actionNoCalls ? s.actionNoCalls : s.action}
                </span>
                <span aria-hidden="true" className="svc-ticket-arrow">
                  →
                </span>
              </span>
              <span aria-hidden="true" className="svc-inline">
                <Demo slug={s.slug} />
              </span>
            </Link>
          </li>
        ))}
      </ul>
      <div className="svc-preview" aria-hidden="true">
        {services.map((s, i) => (
          <div key={s.slug} className="svc-pane" data-on={i === active ? "" : undefined}>
            <Demo slug={s.slug} />
          </div>
        ))}
      </div>
    </div>
  );
}
