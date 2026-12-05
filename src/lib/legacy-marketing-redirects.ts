/**
 * Old marketing addresses and the new page each one now points to.
 *
 * The previous site design had pages such as `/about`, `/faq` and
 * `/broker-model`. Those pages are gone, but people may still have them
 * bookmarked or find them in old search results. Instead of showing a
 * "not found" page, the proxy (src/proxy.ts) sends each old address to the
 * closest page on the current site with a permanent (308) redirect, which
 * also tells search engines to replace the old address with the new one.
 *
 * Each key is an exact old address. Only that exact address redirects:
 * anything below it, such as `/about/team`, still gets the normal
 * "not found" page. Every destination must be a page the launch surface
 * serves (src/lib/launch-surface.ts); a test checks that.
 *
 * This file has no framework imports so the proxy and tests can share it.
 */
export const LEGACY_MARKETING_REDIRECTS: Readonly<Record<string, string>> = {
  "/about": "/",
  "/services": "/how-it-works",
  "/platform": "/how-it-works",
  "/broker-model": "/why-its-free",
  "/transparency": "/why-its-free",
  // The old FAQ page; the buyer questions now live in this section.
  "/faq": "/how-it-works#questions",
  "/partners": "/contact",
  "/partners/brokers-consultants": "/contact",
  "/partners/pe-vc": "/contact",
  "/partners/software-vendors": "/for-providers",
  "/resources/hris-landscape-report": "/resources",
  "/resources/partner-finder": "/resources",
  "/resources/requirements-builder": "/resources",
};

/**
 * Returns the new address for an old marketing address, or `undefined` when
 * the path is not one of the old addresses. A single trailing slash is
 * ignored, so `/about/` and `/about` give the same answer.
 */
export function legacyMarketingRedirect(pathname: string): string | undefined {
  const path = pathname.length > 1 && pathname.endsWith("/") ? pathname.slice(0, -1) : pathname;
  // `Object.hasOwn` keeps names such as "constructor" from matching.
  return Object.hasOwn(LEGACY_MARKETING_REDIRECTS, path) ? LEGACY_MARKETING_REDIRECTS[path] : undefined;
}
