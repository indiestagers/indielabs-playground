/**
 * Run `fn` as soon as the first screen is done: right after the window
 * `load` event, or the moment the reader starts scrolling or typing, whichever
 * comes first. Scroll libraries must be ready before the first scroll; waiting
 * for an idle callback let a quick reader scroll into a pin that was still
 * being built (the "hang"). The LCP has painted by `load`, so this doesn't
 * compete with the first screen. Returns a cancel function.
 */
const INTENT = ["wheel", "touchstart", "keydown", "pointerdown"] as const;

export function afterLoad(fn: () => void): () => void {
  let done = false;
  let raf = 0;
  const run = () => {
    if (done) return;
    done = true;
    off();
    fn();
  };
  const onLoad = () => {
    raf = requestAnimationFrame(run);
  };
  const off = () => {
    window.removeEventListener("load", onLoad);
    INTENT.forEach((t) => window.removeEventListener(t, run, true));
    cancelAnimationFrame(raf);
  };
  INTENT.forEach((t) => window.addEventListener(t, run, { capture: true, passive: true, once: true }));
  if (document.readyState === "complete") onLoad();
  else window.addEventListener("load", onLoad, { once: true });
  return () => {
    done = true;
    off();
  };
}

/** Let the browser paint and handle input before the next chunk of setup. */
export function nextTask(): Promise<void> {
  const s = (globalThis as { scheduler?: { yield?: () => Promise<void> } }).scheduler;
  if (s?.yield) return s.yield();
  return new Promise((r) => setTimeout(r, 0));
}
