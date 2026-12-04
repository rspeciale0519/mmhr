import { readFileSync } from "node:fs";
import { join } from "node:path";

import { cleanup, render } from "@testing-library/react";
import { afterEach, describe, expect, test } from "vitest";

import { CobaltBody } from "./Body";
import { HomeFacts } from "./HomeFacts";

/**
 * Guards for the three numbers on the home page (one needs list, up to five
 * contenders, one approved RFP). The owner asked to move them from a
 * separate strip under the hero into the hero's left column, under the
 * buttons, so that column no longer ends far above the tall demo card.
 * jsdom cannot lay out a page, so the layout checks read home.css itself;
 * the sizes in home.css were measured in a real browser.
 */

afterEach(cleanup);

const css = readFileSync(join(process.cwd(), "src/designs/cobalt/landing/home.css"), "utf8");

describe("home: the three numbers", () => {
  test("each number has its real value for screen readers and rolls toward it", () => {
    const { container } = render(<HomeFacts />);
    const items = [...container.querySelectorAll("li")];
    expect(items.map((item) => item.querySelector("p")?.textContent?.split(" ")[0])).toEqual(["1", "5", "1"]);
    // Each rolling column starts at 0 and ends on the real value.
    const columns = [...container.querySelectorAll(".co-odo-col")];
    expect(columns.map((column) => column.lastElementChild?.textContent)).toEqual(["1", "5", "1"]);
    expect(columns.map((column) => column.firstElementChild?.textContent)).toEqual(["0", "0", "0"]);
    expect(container.querySelector(".co-odo")).toHaveAttribute("aria-hidden", "true");
    expect(container.querySelector("ul")).toHaveAttribute("aria-label", "MatchMaker HR at a glance");
  });

  test("sit in the hero's text column under the buttons, and nowhere else on the page", () => {
    const { container } = render(<CobaltBody />);
    const lists = container.querySelectorAll(".co-home-facts");
    expect(lists).toHaveLength(1);
    const column = container.querySelector(".co-hero .co-board-wrap > :first-child");
    expect(lists[0]?.parentElement).toBe(column);
    // Lede, then the buttons, then the numbers.
    expect(lists[0]?.previousElementSibling).toHaveClass("co-ctas");
  });

  test("count up on page load when on screen, and on scroll when below it", () => {
    // On screen at load: the scroll watcher leaves data-co-reveal empty.
    expect(css).toMatch(/\.co-home-facts\[data-co-reveal=""\] \.co-odo-col \{\s*animation: co-home-odo/);
    // Below the screen: the digits wait, then roll when the list arrives.
    expect(css).toMatch(/\[data-co-reveal="in"\] \.co-odo-col \{\s*transition: transform/);
  });

  test("the text column is sticky only in windows tall enough to show all of it", () => {
    expect(css).toContain(
      "@media (min-width: 601px) and (min-height: 1040px), (min-width: 820px) and (min-height: 780px),\n  (min-width: 1200px) and (min-height: 740px) {\n  .co-hero .co-board-wrap > :first-child {\n    position: sticky;",
    );
  });
});
