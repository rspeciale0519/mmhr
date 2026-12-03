import { readFileSync } from "node:fs";
import { join } from "node:path";

import { describe, expect, test } from "vitest";

/*
 * Guards for the end of the six-step story on /how-it-works (see
 * how-it-works.css). jsdom cannot lay out a page, so these read the
 * stylesheet. Measured in a real browser at 1440x900, 1024x900, 1440x760
 * and 1280x1000: after a click on 01 to 06 (and Previous / Next) every
 * step's text top is within 0.5px of the stage top, and the story now ends
 * exactly where the stage and its buttons end (the empty band below both
 * columns was 30px at 900px tall and 102px at 1000px tall).
 */

const css = readFileSync(join(process.cwd(), "src/designs/cobalt/pages/how-it-works/how-it-works.css"), "utf8");

/** The declarations of the first rule whose selector is exactly `selector`. */
function rule(selector: string, source = css): string {
  const escaped = selector.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const match = source.match(new RegExp(`(?:^|\\n)\\s*${escaped}\\s*\\{([^}]*)\\}`));
  if (!match) throw new Error(`No rule for ${selector}`);
  return match[1]!;
}

describe("how-it-works: the last step of the story", () => {
  test("is exactly as tall as the sticky stage, its gap and its buttons (no 72vh floor)", () => {
    const story = css.slice(css.indexOf("@media (min-width: 761px) and (prefers-reduced-motion: no-preference) {"));
    const last = rule(".co-hiw-step:last-child", story);
    expect(last).toMatch(/min-height:\s*calc\(var\(--hiw-stage-h\) \+ var\(--hiw-gap\) \+ var\(--hiw-ctrl-h\)\)/);
    expect(last).not.toMatch(/vh/);
  });

  test("uses the same gap value as the sticky box, so the two heights always match", () => {
    expect(rule(".co-hiw-sticky")).toMatch(/gap:\s*var\(--hiw-gap\)/);
    expect(rule(".co-hiw-story")).toMatch(/--hiw-gap:\s*14px/);
  });
});
