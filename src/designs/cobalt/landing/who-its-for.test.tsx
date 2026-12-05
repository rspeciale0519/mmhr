import { readFileSync } from "node:fs";
import { join } from "node:path";

import { cleanup, render } from "@testing-library/react";
import { afterEach, describe, expect, test } from "vitest";

import { CobaltBody } from "./Body";
import { buyerSituations } from "./home-content";

/*
 * Guards for the "Who it's for" layout on the home page (owner's spacing
 * fix): the heading uses the shared section heading row, and the four
 * cards sit in one row of four on wide screens. jsdom cannot lay out a
 * page, so the layout checks read home.css itself. The rendered sizes were
 * measured in a real browser at 1440, 1280, 1100, 1024 and 390px wide.
 */

afterEach(cleanup);

const css = readFileSync(join(process.cwd(), "src/designs/cobalt/landing/home.css"), "utf8");

/** The declarations of the first rule whose selector is exactly `selector`. */
function rule(selector: string, source = css): string {
  const escaped = selector.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const match = source.match(new RegExp(`(?:^|\\n)\\s*${escaped}\\s*\\{([^}]*)\\}`));
  if (!match) throw new Error(`No rule for ${selector}`);
  return match[1]!;
}

/** The text inside the first `@media <query> { ... }` block (one level of nesting). */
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

describe("home: who it's for", () => {
  test("uses the shared heading row: the heading, then the intro beside it", () => {
    const { container } = render(<CobaltBody />);
    const section = container.querySelector("#who-its-for");
    const row = section?.querySelector(":scope > .co-sech");
    expect(row).not.toBeNull();
    expect(row?.querySelector("h2")?.textContent).toBe("Built for the moment you choose an HRIS.");
    expect(row?.querySelector("p")?.textContent).toContain("MatchMaker HR is for companies choosing HR software");
    // The cards come after the heading row, not beside it in a side column.
    const list = section?.querySelector(":scope > .co-home-who-list");
    expect(list?.children).toHaveLength(buyerSituations.length);
    expect(row?.compareDocumentPosition(list!)).toBe(Node.DOCUMENT_POSITION_FOLLOWING);
  });

  test("four cards across on wide screens, two by two below 1280px, one column on phones", () => {
    expect(rule(".co-home-who-list")).toMatch(/grid-template-columns:\s*repeat\(4, minmax\(0, 1fr\)\)/);
    expect(rule(".co-home-who-list", media("(max-width: 1279px)"))).toMatch(
      /grid-template-columns:\s*repeat\(2, minmax\(0, 1fr\)\)/,
    );
    expect(rule(".co-home-who-list", media("(max-width: 600px)"))).toMatch(/grid-template-columns:\s*minmax\(0, 1fr\)/);
  });

  test("cards in one row are equally tall, and the section itself is no longer a two-column grid", () => {
    expect(rule(".co-home-who-card")).toMatch(/height:\s*100%/);
    expect(rule(".co-home-who")).not.toMatch(/grid-template-columns/);
  });
});
