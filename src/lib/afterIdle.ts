/**
 * Run `fn` once the browser is idle after first paint (fallback: 200 ms).
 * Used to start loading GSAP/Lenis only after the LCP has painted, so the
 * animation libraries never compete with the first screen.
 * Returns a cancel function.
 */
export function afterIdle(fn: () => void, timeout = 2000): () => void {
  if (typeof window.requestIdleCallback === "function") {
    const id = window.requestIdleCallback(fn, { timeout });
    return () => window.cancelIdleCallback(id);
  }
  const id = window.setTimeout(fn, 200);
  return () => window.clearTimeout(id);
}
