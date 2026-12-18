"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";
import dynamic from "next/dynamic";

// Inlined env compare (a literal the minifier folds): with live calls off,
// the public Pages build, no call code at all is bundled for this button.
const LIVE =
  process.env.NEXT_PUBLIC_VOICE_CALLS !== "off" &&
  Boolean(process.env.NEXT_PUBLIC_VAPI_PUBLIC_KEY);
const TalkLive = LIVE
  ? dynamic(() => import("@/components/TalkLive").then((m) => m.TalkLive), {
      ssr: false,
    })
  : null;

/** Anything the button must never sit on: the landing stage, book buttons, the footer. */
const AVOID = "[data-fab-avoid], footer, main .pill-book";

/**
 * "Tired of reading? Talk to me." A fixed button, bottom right, on every page.
 * It opens a small panel that starts a voice chat with Vera in the browser,
 * or, where live calls are off, offers a call booking instead.
 */
export function TalkToMe() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [away, setAway] = useState(false);
  const btnRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const titleId = useId();

  // Step aside while something it would cover is in the bottom of the screen.
  useEffect(() => {
    const hits = new Set<Element>();
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) hits.add(e.target);
          else hits.delete(e.target);
        }
        setAway(hits.size > 0);
      },
      { rootMargin: "-78% 0px 0px 0px" },
    );
    document.querySelectorAll(AVOID).forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [pathname]);

  // A new page closes the panel (and any call).
  const [lastPath, setLastPath] = useState(pathname);
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setOpen(false);
  }

  useEffect(() => {
    if (!open) return;
    panelRef.current
      ?.querySelector<HTMLElement>("button:not(.talk-x), a")
      ?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      btnRef.current?.focus();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const close = () => {
    setOpen(false);
    btnRef.current?.focus();
  };

  return (
    <div className="talk" data-away={away && !open ? "" : undefined}>
      {open ? (
        <div
          ref={panelRef}
          role="dialog"
          aria-modal="false"
          aria-labelledby={titleId}
          className="talk-panel relative"
        >
          <button
            type="button"
            className="talk-x"
            onClick={close}
            aria-label="Close"
          >
            <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true">
              <path
                d="M2 2l10 10M12 2L2 12"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
              />
            </svg>
          </button>
          {TalkLive ? (
            <TalkLive titleId={titleId} />
          ) : (
            <>
              <h2 id={titleId} className="pr-8">
                Voice chat is coming soon.
              </h2>
              <p className="mt-2">
                Book a call instead. We&apos;ll set Vera up on a test line so
                you can hear her.
              </p>
              <Link href="/contact" className="pill pill-book mt-5">
                Book a call
              </Link>
            </>
          )}
        </div>
      ) : null}
      <button
        ref={btnRef}
        type="button"
        className="talk-btn"
        aria-expanded={open}
        aria-haspopup="dialog"
        onClick={() => (open ? close() : setOpen(true))}
        tabIndex={away && !open ? -1 : undefined}
      >
        <span className="talk-ico" aria-hidden="true">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 15a3 3 0 0 0 3-3V6a3 3 0 0 0-6 0v6a3 3 0 0 0 3 3zm5-3a5 5 0 0 1-10 0H5a7 7 0 0 0 6 6.9V21h2v-2.1A7 7 0 0 0 19 12h-2z" />
          </svg>
        </span>
        <span>
          <span className="talk-soft">Tired of reading?</span> Talk to me.
        </span>
      </button>
    </div>
  );
}
