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
