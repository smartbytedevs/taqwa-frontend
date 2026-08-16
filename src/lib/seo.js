/**
 * Canonical production domain. `NEXT_PUBLIC_SITE_URL` may override it for
 * preview/staging builds; everything else resolves against taqwactg.com.
 */
export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://www.taqwactg.com";

/**
 * Resolves a site-relative or absolute path against the canonical domain.
 * Absolute remote URLs (product images, etc.) pass through untouched.
 */
export function absoluteUrl(path = "/") {
  if (/^https?:\/\//i.test(path)) {
    return path;
  }
  return `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;
}

/** Absolute URLs for JSON-LD `image` arrays, keeping only real entries. */
export function absoluteImageUrls(urls = []) {
  return urls
    .filter(Boolean)
    .map((url) => absoluteUrl(url))
    .filter((url, index, all) => all.indexOf(url) === index)
    .slice(0, 3);
}
