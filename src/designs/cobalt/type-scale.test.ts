import { readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

import { describe, expect, test } from "vitest";

/**
 * Guards the shared type and spacing scale at the top of styles.css.
 *
 * jsdom cannot lay out a page, so instead this test reads the CSS text,
 * works out what each clamp() size comes to on a phone (390px wide) and a
 * desktop (1440px wide), and checks the site's floors and caps: body text
 * at least 16px, labels at least 13px, the largest heading at most 6rem,
 * and no letter spacing tighter than -0.04em in the shared stylesheets.
 */
const here = path.dirname(fileURLToPath(import.meta.url));
const read = (file: string) => readFileSync(path.join(here, file), "utf8");
const styles = read("styles.css");

const ROOT_PX = 16;
const PHONE = 390;
const DESKTOP = 1440;

/** The raw value of a custom property defined in styles.css. */
function token(name: string): string {
  const match = styles.match(new RegExp(`${name}:\\s*([^;]+);`));
  if (!match) throw new Error(`${name} is not defined in styles.css`);
  return match[1]!.trim();
}

/** One length ("2.4rem", "4vw", "16px") in px at a given window width. */
function lengthPx(part: string, width: number): number {
  const value = Number.parseFloat(part);
  if (part.endsWith("rem")) return value * ROOT_PX;
  if (part.endsWith("vw")) return (value * width) / 100;
  if (part.endsWith("px")) return value;
  throw new Error(`Unknown unit in ${part}`);
}

/** A token's size in px at a window width: a plain length, a var() of
 * another token, or clamp(min, a + b, max). */
function sizePx(name: string, width: number): number {
  const value = token(name);
  const alias = value.match(/^var\((--[\w-]+)\)$/);
  if (alias) return sizePx(alias[1]!, width);
  const clamp = value.match(/^clamp\(([^,]+),([^,]+),([^)]+)\)$/);
  if (!clamp) return lengthPx(value, width);
  const [min, preferred, max] = clamp.slice(1).map((part) => part.trim());
  const middle = preferred!.split("+").reduce((sum, part) => sum + lengthPx(part.trim(), width), 0);
  return Math.min(Math.max(middle, lengthPx(min!, width)), lengthPx(max!, width));
}

describe("the shared type scale", () => {
  test.each([PHONE, DESKTOP])("keeps reading sizes at or above the floors at %ipx", (width) => {
    expect(sizePx("--co-fs-body", width)).toBeGreaterThanOrEqual(16);
    expect(sizePx("--co-fs-body-sm", width)).toBeGreaterThanOrEqual(16);
    expect(sizePx("--co-fs-lede", width)).toBeGreaterThanOrEqual(16);
    expect(sizePx("--co-fs-label", width)).toBeGreaterThanOrEqual(13);
  });

  test("caps the largest heading at 6rem and steps the headings down in order", () => {
    for (const width of [PHONE, DESKTOP]) {
      const display = sizePx("--co-fs-display", width);
      const title = sizePx("--co-fs-title", width);
      const section = sizePx("--co-fs-section", width);
      const card = sizePx("--co-fs-card", width);
      expect(display).toBeLessThanOrEqual(6 * ROOT_PX);
      expect(display).toBeGreaterThanOrEqual(title);
      expect(title).toBeGreaterThan(section);
      expect(section).toBeGreaterThan(card);
    }
    // Every page's closing heading is one size: the page-title step.
    expect(sizePx("--co-fs-closing", DESKTOP)).toBe(sizePx("--co-fs-title", DESKTOP));
    // The approved desktop sizes.
    expect(Math.round(sizePx("--co-fs-display", DESKTOP))).toBe(96);
    expect(Math.round(sizePx("--co-fs-section", DESKTOP))).toBe(60);
    expect(Math.round(sizePx("--co-fs-card", DESKTOP))).toBe(22);
    expect(Math.round(sizePx("--co-fs-card", PHONE))).toBe(20);
  });

  test("leaves more space above a section heading than below it", () => {
    for (const width of [PHONE, DESKTOP]) {
      expect(sizePx("--co-gap-section", width)).toBeGreaterThan(2 * sizePx("--co-gap-heading", width));
    }
    expect(Math.round(sizePx("--co-gap-section", DESKTOP))).toBe(120);
    expect(Math.round(sizePx("--co-gap-section", PHONE))).toBe(72);
  });

  test("never tracks type tighter than -0.04em in the shared stylesheets", () => {
    for (const file of ["styles.css", "pages.css", "motion.css", "motion/motion-kit.css"]) {
      const tight = [...read(file).matchAll(/letter-spacing:\s*(-?[\d.]+)em/g)]
        .map((match) => Number(match[1]))
        .filter((em) => em < -0.04);
      expect({ file, tight }).toEqual({ file, tight: [] });
    }
    expect(token("--co-track-display")).toBe("-0.04em");
  });

  test("never sets tabular figures in the shared stylesheets", () => {
    // In Mona Sans, tabular figures are monospaced with slashed zeros; the
    // site uses the normal display figures on every visible number.
    for (const file of ["styles.css", "pages.css", "motion.css", "motion/motion-kit.css"]) {
      // Comments are removed first: styles.css warns against it by name.
      const rules = read(file).replace(/\/\*[\s\S]*?\*\//g, "");
      expect({ file, tabular: /font-variant-numeric:\s*tabular-nums/.test(rules) }).toEqual({ file, tabular: false });
    }
  });
});
