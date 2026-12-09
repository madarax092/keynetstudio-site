const FALLBACK = "http://localhost:3000";

/**
 * Absolute site origin. Set NEXT_PUBLIC_SITE_URL at deploy time.
 * On Cloudflare Pages (CF_PAGES=1) a missing value fails the build instead of
 * silently baking http://localhost:3000 into metadata, sitemap and robots.
 */
export function siteUrl(): string {
  const raw = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (!raw && process.env.CF_PAGES === "1") {
    throw new Error(
      "NEXT_PUBLIC_SITE_URL is not set. Set it in the Cloudflare Pages environment variables " +
        "(for example https://<project>.pages.dev) so metadata, sitemap and robots use the real URL.",
    );
  }
  // A scheme-less value is returned as-is; layout's new URL() fails the build loudly.
  return (raw || FALLBACK).replace(/\/+$/, "");
}
