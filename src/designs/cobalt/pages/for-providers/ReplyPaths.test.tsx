import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, test } from "vitest";

import { ReplyPaths, replyPaths } from "./ReplyPaths";

afterEach(cleanup);

describe("ReplyPaths", () => {
  test("starts on the web form, labelled an illustration, with no list repeating the facts beside it", () => {
    const { container } = render(<ReplyPaths />);
    expect(screen.getByText("Illustration")).toBeVisible();
    expect(screen.getByRole("button", { name: "Web form link" })).toHaveAttribute("aria-pressed", "true");
    expect(screen.getByRole("button", { name: "Email reply" })).toHaveAttribute("aria-pressed", "false");
    // The "Answering the RFP" list (Body.tsx) is the one place the points are written.
    expect(screen.queryByRole("list")).toBeNull();
    // The drawing is decorative; a visually hidden line describes it instead.
    expect(container.querySelector(".co-fp-win-in")).toHaveAttribute("aria-hidden", "true");
    expect(screen.getByText(replyPaths.form.description)).toHaveClass("sr-only");
  });

  test("switching to email swaps the preview and its hidden description", () => {
    const { container } = render(<ReplyPaths />);
    fireEvent.click(screen.getByRole("button", { name: "Email reply" }));
    expect(screen.getByRole("button", { name: "Email reply" })).toHaveAttribute("aria-pressed", "true");
    expect(container.querySelector(".co-fp-win-in")).toHaveAttribute("data-kind", "email");
    const description = screen.getByText(replyPaths.email.description);
    expect(description).toHaveClass("sr-only");
    expect(description).toHaveAttribute("aria-live", "polite");
    expect(screen.queryByText(replyPaths.form.description)).toBeNull();
  });

  test("publishes no fee amount, percentage, or range", () => {
    const { container } = render(<ReplyPaths />);
    fireEvent.click(screen.getByRole("button", { name: "Email reply" }));
    expect(container.textContent ?? "").not.toMatch(/\d\s*%|percent|\$\s*\d/i);
  });
});
