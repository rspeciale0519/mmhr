import { readFileSync } from "node:fs";
import { join } from "node:path";

import { describe, expect, test } from "vitest";

/*
 * Guards for the owner's polish items on /why-its-free (see why-its-free.css).
 * jsdom cannot lay out a page, so these read the stylesheet itself and check
 * the rules that carry each fix. The rendered sizes were measured in a real
 * browser at 1440, 1024 and 390px wide.
 */

const css = readFileSync(join(process.cwd(), "src/designs/cobalt/pages/why-its-free/why-its-free.css"), "utf8");

/** The declarations of the first rule whose selector list is exactly `selector`. */
function rule(selector: string): string {
  const escaped = selector.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const match = css.match(new RegExp(`(?:^|\\n)\\s*${escaped}\\s*\\{([^}]*)\\}`));
  if (!match) throw new Error(`No rule for ${selector}`);
  return match[1]!;
}

describe("why-its-free type scale (owner items 1, 3, 8, 10)", () => {
  test("no visible number uses tabular figures (they draw slashed zeros)", () => {
    expect(css).not.toMatch(/font-variant-numeric:\s*tabular-nums/);
  });

  test("no letter spacing is tighter than -0.04em", () => {
    const values = [...css.matchAll(/letter-spacing:\s*(-?[\d.]+)em/g)].map((found) => Number(found[1]));
    expect(values.length).toBeGreaterThan(0);
    for (const value of values) expect(value).toBeGreaterThanOrEqual(-0.04);
  });

  test("no hard-coded font size is below the 13px label floor", () => {
    const sizes = [...css.matchAll(/font-size:\s*([\d.]+)px/g)].map((found) => Number(found[1]));
    for (const size of sizes) expect(size).toBeGreaterThanOrEqual(13);
  });

  test("card titles use the one card title size, card text the 16px body size", () => {
    expect(rule(".co-wif-card h3")).toMatch(/font-size:\s*var\(--co-fs-card\)/);
    expect(rule(".co-fm-detail h3")).toMatch(/font-size:\s*var\(--co-fs-card\)/);
    expect(rule(".co-fm-what-head h3")).toMatch(/font-size:\s*var\(--co-fs-card\)/);
    expect(rule(".co-wif-card p")).toMatch(/font-size:\s*var\(--co-fs-body-sm\)/);
  });
});

describe("why-its-free layout fixes", () => {
  test("item 20: both columns under the diagram pin their last block to the bottom", () => {
    expect(rule(".co-fm-detail")).toMatch(/flex-direction:\s*column/);
    expect(rule(".co-fm-what")).toMatch(/flex-direction:\s*column/);
    expect(rule(".co-fm-ledger")).toMatch(/margin:\s*auto 0 0/);
    expect(rule(".co-fm-note")).toMatch(/margin:\s*auto 0 0/);
  });

  test("item 21: 'Try an input' reserves no empty lines before the first try", () => {
    expect(rule(".co-si-msg:has(> span:empty)")).toMatch(/min-height:\s*0/);
  });

  test("item 22: the ring behind 'does not do' is hidden at every width (the rows fill the page width)", () => {
    expect(rule('.co-wif-decor[data-tone="c"] .co-wif-ring')).toMatch(/display:\s*none/);
  });

  test("'does not do' rows span the full width, in two columns from 900px", () => {
    // No cap on the list's width any more (it used to stop at 820px).
    expect(rule(".co-wif-nots")).not.toMatch(/max-width/);
    expect(css).toMatch(
      /@media \(min-width: 900px\)\s*\{\s*\.co-wif-nots\s*\{\s*grid-template-columns:\s*repeat\(2, minmax\(0, 1fr\)\);/,
    );
  });

  test("'does not do': from 900px a last row alone in its line spans both columns (no empty cell)", () => {
    // Five rows fill 1 2 / 3 4 / 5; the fifth runs across both columns, so
    // the list ends in a full-width row instead of an empty right cell.
    // The span rule must sit inside the same 900px block as the two columns.
    expect(css).toMatch(
      /@media \(min-width: 900px\)\s*\{\s*\.co-wif-nots\s*\{[^}]*\}[^@]*\.co-wif-nots > li:nth-child\(odd\):last-child\s*\{\s*grid-column:\s*1 \/ -1;/,
    );
  });
});
