import { readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

import { describe, expect, test } from "vitest";

/**
 * Guards the space above the footer and the page-end spacing of /contact,
 * /privacy and /terms (styles.css and pages.css).
 *
 * jsdom cannot lay out a page, so this test reads the CSS text and works
 * out the gap from the last thing on a page down to the footer's first line
 * at a phone width (390px) and a desktop width (1440px):
 *
 *   --co-gap-page-end (under the page's last block)
 *   + the footer's top margin
 *   + the 1px rule
 *   + the footer's top padding
 *
 * It should be 137px on a desktop, as before, and close to the 72px
 * section gap on a phone (it used to stay at 137px there).
 */
const here = path.dirname(fileURLToPath(import.meta.url));
const styles = readFileSync(path.join(here, "styles.css"), "utf8");
const pages = readFileSync(path.join(here, "pages.css"), "utf8");

const ROOT_PX = 16;
const PHONE = 390;
const DESKTOP = 1440;

/** The declarations of the first rule whose selector is exactly `selector`. */
function rule(css: string, selector: string): string {
  const escaped = selector.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const match = css.match(new RegExp(`(?:^|\\n)${escaped} \\{([^}]*)\\}`));
  if (!match) throw new Error(`No rule for ${selector}`);
  return match[1]!;
}

/** One declaration's value inside a rule's text. */
function prop(body: string, name: string): string {
  const match = body.match(new RegExp(`(?:^|\\s)${name}:\\s*([^;]+);`));
  if (!match) throw new Error(`No ${name} in rule`);
  return match[1]!.trim();
}

/** One length ("2.4rem", "4vw", "16px") in px at a window width. */
function lengthPx(part: string, width: number): number {
  const value = Number.parseFloat(part);
  if (part.endsWith("rem")) return value * ROOT_PX;
  if (part.endsWith("vw")) return (value * width) / 100;
  if (part.endsWith("px")) return value;
  throw new Error(`Unknown unit in ${part}`);
}

/** A value in px: a length, var(--token), clamp(min, a + b, max), or
 * calc(var(--token) - length). Tokens come from the .co block of styles.css. */
function px(value: string, width: number): number {
  const v = value.trim();
  const alias = v.match(/^var\((--[\w-]+)\)$/);
  if (alias) return px(prop(rule(styles, ".co"), alias[1]!), width);
  const minus = v.match(/^calc\((.+) - ([^)]+)\)$/);
  if (minus) return px(minus[1]!, width) - lengthPx(minus[2]!.trim(), width);
  const clamp = v.match(/^clamp\(([^,]+),([^,]+),([^)]+)\)$/);
  if (clamp) {
    const [min, preferred, max] = clamp.slice(1).map((part) => part.trim());
    const middle = preferred!.split("+").reduce((sum, part) => sum + lengthPx(part.trim(), width), 0);
    return Math.min(Math.max(middle, lengthPx(min!, width)), lengthPx(max!, width));
  }
  return lengthPx(v, width);
}

/** Last content -> footer's first line, in px, at a window width. */
function footerGap(width: number): number {
  const foot = rule(styles, ".co-foot");
  const paddingTop = prop(foot, "padding").split(" ")[0]!;
  return (
    px("var(--co-gap-page-end)", width) +
    px(prop(foot, "margin-top"), width) +
    1 +
    px(paddingTop, width)
  );
}

describe("the space above the footer", () => {
  test("is 137px on a desktop and about the section gap on a phone", () => {
    expect(Math.round(footerGap(DESKTOP))).toBe(137);
    const phone = footerGap(PHONE);
    expect(phone).toBeGreaterThanOrEqual(72);
    expect(phone).toBeLessThanOrEqual(80);
  });

  test("never goes below zero margin between the two widths", () => {
    for (let width = PHONE; width <= DESKTOP; width += 10) {
      expect(px(prop(rule(styles, ".co-foot"), "margin-top"), width)).toBeGreaterThanOrEqual(0);
    }
  });

  test("starts from the same page-end space on every page", () => {
    // The closing band, the /contact columns and the legal text all end
    // with --co-gap-page-end, so the footer sits the same distance below.
    expect(prop(rule(styles, ".co-final"), "padding")).toContain("var(--co-gap-page-end)");
    expect(prop(rule(styles, ".co-cg.co-contact"), "padding-bottom")).toBe("var(--co-gap-page-end)");
    expect(prop(rule(styles, ".co-prose"), "padding-bottom")).toBe("var(--co-gap-page-end)");
  });
});

describe("the opening of /contact, /privacy and /terms", () => {
  test("uses the same top space as the menu pages' PageHero, then the section gap", () => {
    expect(prop(rule(pages, ".co-page-hero"), "padding")).toBe("var(--co-gap-pagetop) 0 0");
    expect(prop(rule(pages, ".co-pagehead.co-pagehead-site"), "padding")).toBe(
      "var(--co-gap-pagetop) 0 var(--co-gap-section)",
    );
    // 22px from the title to the sentence under it, as on the menu pages.
    expect(prop(rule(pages, ".co-pagehead-site .co-ps"), "margin-top")).toBe(
      prop(rule(pages, ".co-page-hero .co-lede"), "margin-top"),
    );
  });
});
