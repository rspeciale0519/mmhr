import { describe, expect, test } from "vitest";

import { getPublicSitemapPaths } from "@/app/sitemap";

import { isPathInLaunch } from "./launch-surface";
import { LEGACY_MARKETING_REDIRECTS, legacyMarketingRedirect } from "./legacy-marketing-redirects";

const entries = Object.entries(LEGACY_MARKETING_REDIRECTS);

describe("legacy marketing redirects", () => {
  test.each(entries)("%s points at a page the launch surface serves (%s)", (_source, destination) => {
    // The `#questions` part of a destination is a section on the page, not a
    // separate path, so only the path before it is checked.
    const pathname = new URL(destination, "http://redirect.invalid").pathname;
    for (const candidate of ["A", "B"] as const) {
      expect(isPathInLaunch(pathname, candidate), `${pathname} (${candidate})`).toBe(true);
    }
    expect(getPublicSitemapPaths()).toContain(pathname);
  });

  test.each(entries)("the old address %s is not listed in the sitemap", (source) => {
    expect(getPublicSitemapPaths()).not.toContain(source);
  });

  test("matches exact old addresses, with or without one trailing slash", () => {
    expect(legacyMarketingRedirect("/faq")).toBe("/how-it-works#questions");
    expect(legacyMarketingRedirect("/faq/")).toBe("/how-it-works#questions");
    expect(legacyMarketingRedirect("/partners")).toBe("/contact");
  });

  test.each(["/", "/how-it-works", "/about/team", "/resources", "/blog", "/constructor", "/FAQ"])(
    "leaves %s alone",
    (pathname) => {
      expect(legacyMarketingRedirect(pathname)).toBeUndefined();
    },
  );
});
