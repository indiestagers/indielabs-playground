/**
 * Prefixes a /public asset path with the deploy base path.
 *
 * The :8443 build serves from the root (BASE is ""). The GitHub Pages export
 * (PAGES=1, see next.config.ts) serves from /indielabs, and plain <img>,
 * <video> and srcSet strings don't get Next's basePath automatically.
 */
export const BASE = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export const withBase = (path: string) => (path.startsWith("/") ? `${BASE}${path}` : path);

/** Same for a srcSet string: "a.webp 800w, b.webp 1280w". */
export const srcSetBase = (set: string) =>
  set
    .split(",")
    .map((part) => withBase(part.trim()))
    .join(", ");
