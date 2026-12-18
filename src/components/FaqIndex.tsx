"use client";

import { useEffect, useRef, useState } from "react";

/**
 * The /faq index: a sticky list of the question groups that marks the one
 * being read. A marker slides between items (a bar on the left on wide
 * screens, an underline in the horizontal strip on phones). Reduced motion:
 * the marker jumps instead of sliding.
 */
export function FaqIndex({ items }: { items: { id: string; title: string }[] }) {
  const [active, setActive] = useState(items[0]?.id ?? "");
  const listRef = useRef<HTMLDivElement>(null);
  const itemsRef = useRef<HTMLOListElement>(null);
  const markRef = useRef<HTMLSpanElement>(null);

  // Scrollspy: the last group whose top has passed a line a third of the way down.
  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const header = parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--header-h")) || 72;
      const line = Math.max(header + 120, window.innerHeight * 0.35);
      let cur = items[0]?.id ?? "";
      for (const it of items) {
        const el = document.getElementById(it.id);
        if (el && el.getBoundingClientRect().top <= line) cur = it.id;
      }
      // At the very bottom, the last group is the one on screen.
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) cur = items[items.length - 1].id;
      setActive(cur);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [items]);

  // Move the marker to the active item; on phones keep it in view in the strip.
  useEffect(() => {
    const list = listRef.current;
    const mark = markRef.current;
    const a = list?.querySelector<HTMLElement>(`[data-id="${CSS.escape(active)}"]`);
    if (!list || !mark || !a) return;
    const horizontal = getComputedStyle(itemsRef.current ?? list).flexDirection === "row";
    if (horizontal) {
      mark.style.transform = `translateX(${a.offsetLeft}px)`;
      mark.style.width = `${a.offsetWidth}px`;
      mark.style.height = "";
      const want = a.offsetLeft - (list.clientWidth - a.offsetWidth) / 2;
      const smooth = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      list.scrollTo({ left: Math.max(0, want), behavior: smooth ? "smooth" : "auto" });
    } else {
      mark.style.transform = `translateY(${a.offsetTop}px)`;
      mark.style.height = `${a.offsetHeight}px`;
      mark.style.width = "";
    }
    mark.dataset.ready = "";
  }, [active]);

  return (
    <nav aria-label="Question groups" className="faq-index">
      <div ref={listRef} className="faq-index-list">
        <span ref={markRef} className="faq-index-mark" aria-hidden="true" />
        <ol ref={itemsRef} className="faq-index-items">
        {items.map((it) => (
          <li key={it.id}>
            <a
              href={`#${it.id}`}
              data-id={it.id}
              className="faq-index-link"
              aria-current={active === it.id ? "true" : undefined}
            >
              {it.title}
            </a>
          </li>
        ))}
        </ol>
      </div>
    </nav>
  );
}
