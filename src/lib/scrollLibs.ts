/**
 * GSAP, ScrollTrigger and Lenis, fetched and evaluated once, as soon as the
 * page has hydrated. Evaluating them is the single biggest chunk of setup;
 * doing it while the page is still loading (nobody scrolls then) keeps it
 * out of the first scroll. Components still wait for `afterLoad` before they
 * build anything.
 */
type Libs = [
  typeof import("gsap"),
  typeof import("gsap/ScrollTrigger"),
  typeof import("lenis"),
];

let libs: Promise<Libs> | null = null;

export function scrollLibs(): Promise<Libs> {
  libs ??= Promise.all([import("gsap"), import("gsap/ScrollTrigger"), import("lenis")]);
  return libs;
}
