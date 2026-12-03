import { readFileSync } from "node:fs";
import { join } from "node:path";

import { describe, expect, test } from "vitest";

/*
 * Guards for the "Answering the RFP" balance fix on /for-providers (see
 * for-providers.css). jsdom cannot lay out a page, so these read the
 * stylesheet itself. Measured in a real browser: at 1440 and 1024px wide
 * the facts list and the reply picture are both 574px tall (they were 376
 * and 455 against 574), in both the web form and the email view.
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

  test("the facts share the height evenly, each fact centred in its row", () => {
    expect(rule(".co-fp-facts", wide)).toMatch(/flex-direction:\s*column/);
    expect(rule(".co-fp-facts li", wide)).toMatch(/flex:\s*1 1 0/);
    expect(rule(".co-fp-facts li", wide)).toMatch(/align-content:\s*center/);
  });

  test("the steps under the picture keep room for four lines, so switching paths never moves the facts", () => {
    expect(rule(".co-fp-reply-steps", wide)).toMatch(/min-height:\s*calc\(4lh \+ 3 \* 8px\)/);
    expect(rule(".co-fp-reply-steps", wide)).toMatch(/align-content:\s*start/);
  });
});
