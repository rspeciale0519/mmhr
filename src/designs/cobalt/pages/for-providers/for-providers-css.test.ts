import { readFileSync } from "node:fs";
import { join } from "node:path";

import { describe, expect, test } from "vitest";

/*
 * Guards for the "Answering the RFP" balance fix on /for-providers (see
 * for-providers.css). jsdom cannot lay out a page, so these read the
 * stylesheet itself. Measured in a real browser, in both the web form and
 * the email view, after the steps list under the picture was removed (the
 * facts list beside it already says the same things): at 1024px wide both
 * columns are 456px tall (the picture grew from 436 to meet the facts); at
 * 1440px both are 436px tall (the facts grew from 377, about 12px per row).
 */

const css = readFileSync(join(process.cwd(), "src/designs/cobalt/pages/for-providers/for-providers.css"), "utf8");

/** The text inside the first `@media <query> { ... }` block. */
function media(query: string): string {
  const start = css.indexOf(`@media ${query} {`);
  if (start < 0) throw new Error(`No @media ${query}`);
  let depth = 0;
  for (let index = css.indexOf("{", start); index < css.length; index += 1) {
    if (css[index] === "{") depth += 1;
    if (css[index] === "}" && --depth === 0) return css.slice(start, index + 1);
  }
  throw new Error(`Unclosed @media ${query}`);
}

/** The declarations of the first rule whose selector is exactly `selector`. */
function rule(selector: string, source: string): string {
  const escaped = selector.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const match = source.match(new RegExp(`(?:^|\\n)\\s*${escaped}\\s*\\{([^}]*)\\}`));
  if (!match) throw new Error(`No rule for ${selector}`);
  return match[1]!;
}

describe("for-providers: answering the RFP, two columns that end level", () => {
  const wide = media("(min-width: 901px)");

  test("both columns stretch to the taller one", () => {
    expect(rule(".co-fp-answer", wide)).toMatch(/align-items:\s*stretch/);
  });

  test("the reply column fills the row and its picture grows to meet taller facts", () => {
    expect(rule(".co-fp-reply", wide)).toMatch(/flex-direction:\s*column/);
    expect(rule(".co-fp-reply", wide)).toMatch(/height:\s*100%/);
    expect(rule(".co-fp-win-tilt", wide)).toMatch(/flex:\s*1 1 auto/);
  });

  test("the facts keep their own heights and only share leftover room, each fact centred in its row", () => {
    expect(rule(".co-fp-facts", wide)).toMatch(/flex-direction:\s*column/);
    // 1 1 auto, not 1 1 0: rows are never forced to equal (stretched) heights.
    expect(rule(".co-fp-facts li", wide)).toMatch(/flex:\s*1 1 auto/);
    expect(rule(".co-fp-facts li", wide)).toMatch(/align-content:\s*center/);
  });

  test("the steps list under the picture is gone, so its points are written only once", () => {
    expect(css).not.toContain(".co-fp-reply-steps");
  });
});
