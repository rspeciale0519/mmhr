import { render, within } from "@testing-library/react";
import { expect, test } from "vitest";

import TermsPage from "@/app/(marketing)/(site)/terms/page";

/**
 * Guards the terms page copy: the draft notice stays, and the description
 * of the service matches what the product does today (one needs list,
 * matches scored on fit with names masked, an advisor review, one approved
 * RFP; providers pay a referral fee; buyers pay nothing).
 */
test("keeps the draft notice in place", () => {
  const { container } = render(<TermsPage />);
  expect(within(container).getByText("Draft pending legal review.")).toBeInTheDocument();
});

test("describes the current service and how MMHR is paid, in provider wording", () => {
  const { container } = render(<TermsPage />);
  const text = container.textContent ?? "";

  expect(text).toContain("one approved RFP");
  expect(text).toContain("Use of all of it is free to buyers.");
  expect(text).toContain("The provider you sign with pays MMHR a referral fee.");
  expect(text).toContain("Customers do not pay MMHR a fee or subscription.");
  expect(within(container).getByRole("heading", { name: "Provider data" })).toBeInTheDocument();

  // Old broker and benchmarking claims, British spelling and "vendor" are gone.
  expect(text).not.toMatch(/vendor|brokerage|benchmark|on a schedule|organisation|labelled/i);
  expect(text).not.toContain("—");
});
