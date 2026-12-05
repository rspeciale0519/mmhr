import { render, screen } from "@testing-library/react";
import { expect, test } from "vitest";

import ContactPage from "@/app/(marketing)/(site)/contact/page";

test("renders the public registration fields and explicit consent", () => {
  const { container } = render(<ContactPage />);
  const form = container.querySelector("form");

  expect(form).not.toHaveAttribute("action");
  expect(screen.getByLabelText("Full name")).toBeRequired();
  expect(screen.getByLabelText("Company")).toBeRequired();
  expect(screen.getByLabelText("Work email")).toBeRequired();
  expect(screen.getByLabelText("Direct company phone")).toBeRequired();
  expect(screen.getByLabelText(/I agree that MatchMaker HR/)).toBeRequired();
  expect(screen.getByText(/We use your details only to reply/i)).toBeInTheDocument();
});

test("lays out the form and side column with the contact classes, not inline spacing", () => {
  const { container } = render(<ContactPage />);
  const section = container.querySelector("section.co-cg");
  expect(section).toHaveClass("co-contact");
  expect(section?.getAttribute("style")).toBeNull();
  // The form card comes first, then the side column with its three cards.
  expect(section?.children[0]).toHaveClass("co-card");
  expect(section?.children[1]?.tagName).toBe("ASIDE");
  expect(section?.querySelectorAll("aside .co-side-note")).toHaveLength(3);
});

test("describes reasons to get in touch that exist in the product today", () => {
  const { container } = render(<ContactPage />);
  const text = container.textContent ?? "";

  // The buyer-facing word is "provider", and the old benchmarking service
  // (telling buyers what comparable companies paid) is not offered.
  expect(text).not.toMatch(/vendor/i);
  expect(text).not.toMatch(/benchmark|second opinion|comparable companies/i);
  // How MMHR is paid, in the approved wording, with no fee amount.
  expect(text).toContain("Providers pay MMHR a referral fee, and it is never an input to rank.");
  expect(text).not.toMatch(/\d+\s*%|\$\s*\d/);
});

test("types the small card labels in sentence case and leaves the look to .co-lbl", () => {
  const { container } = render(<ContactPage />);
  const labels = [...container.querySelectorAll("aside .co-side-note .co-lbl")].map((el) => el.textContent ?? "");

  expect(labels).toHaveLength(3);
  for (const label of labels) {
    // Not typed in capital letters: only the first letter is a capital.
    expect(label).not.toBe(label.toUpperCase());
    expect(label[0]).toBe(label[0]?.toUpperCase());
  }
});
