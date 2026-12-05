import { render, within } from "@testing-library/react";
import { expect, test } from "vitest";

import PrivacyPage from "@/app/(marketing)/(site)/privacy/page";

/**
 * Guards the privacy page copy: the draft notice stays, the three kinds of
 * data collected stay, and the wording matches the current product
 * (needs list and picks, not proposals sent for benchmarking).
 */
test("keeps the draft notice and the three kinds of data collected", () => {
  const { container } = render(<PrivacyPage />);

  expect(within(container).getByText("Draft pending legal review.")).toBeInTheDocument();
  expect(within(container).getByText("Registration details:")).toBeInTheDocument();
  expect(within(container).getByText("Evaluation data:")).toBeInTheDocument();
  expect(within(container).getByText("Usage data:")).toBeInTheDocument();
});

test("uses the current product wording and the word provider", () => {
  const { container } = render(<PrivacyPage />);
  const text = container.textContent ?? "";

  expect(text).toContain("your needs list answers, your picks");
  expect(text).toContain("We do not sell your contact details");
  expect(text).not.toMatch(/vendor|benchmark|organisation/i);
  expect(text).not.toContain("—");
});
