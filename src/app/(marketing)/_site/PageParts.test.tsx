import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, expect, test } from "vitest";

import { CTA, PageHero, SectionHead } from "./PageParts";

afterEach(cleanup);

/**
 * The page parts take every heading size from the shared type scale
 * (classes in src/designs/cobalt/styles.css), never an inline pixel size,
 * so /contact, /privacy and /terms match the other pages.
 */
test("the page title uses the shared page title style, with no inline size", () => {
  render(<PageHero eyebrow="Legal" lede="Lede." title="Terms of use" />);
  const title = screen.getByRole("heading", { level: 1, name: "Terms of use" });
  expect(title).toHaveClass("co-pt");
  expect(title.style.fontSize).toBe("");
});

test("the page opening uses the menu pages' spacing (co-pagehead-site in pages.css)", () => {
  const { container } = render(<PageHero eyebrow="Legal" lede="Lede." title="Privacy policy" />);
  const head = container.querySelector("section");
  expect(head).toHaveClass("co-pagehead", "co-pagehead-site");
  // The spacing comes from the stylesheet, not inline padding.
  expect(head?.getAttribute("style")).toBeNull();
});

test("a section heading uses the section style by default, or the card title style on request", () => {
  render(
    <>
      <SectionHead title="A section" />
      <SectionHead size="card" title="A card" />
    </>,
  );
  const section = screen.getByRole("heading", { level: 2, name: "A section" });
  const card = screen.getByRole("heading", { level: 2, name: "A card" });
  expect(section).toHaveClass("co-section-title");
  expect(card).toHaveClass("co-card-title");
  expect(section.style.fontSize).toBe("");
  expect(card.style.fontSize).toBe("");
});

test("the closing heading has no inline size (the .co-final style sets it)", () => {
  render(<CTA />);
  expect(screen.getByRole("heading", { level: 2 }).style.fontSize).toBe("");
});
