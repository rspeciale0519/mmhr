"use client";

import { type FormEvent, useState } from "react";

type SubmissionState = "idle" | "submitting" | "success" | "invalid" | "consentRequired" | "rejected" | "unavailable";

const statusMessages: Record<Exclude<SubmissionState, "idle" | "submitting">, string> = {
  success: "Thanks. Your request was received. We will contact you soon.",
  invalid: "Check the form and try again.",
  consentRequired: "Please confirm your consent before sending.",
  rejected: "This request could not be accepted. Reload the page and try again.",
  unavailable: "We could not send your request. Please try again later.",
};

function newIdempotencyKey() {
  return globalThis.crypto.randomUUID();
}

export default function ContactForm() {
  const [state, setState] = useState<SubmissionState>("idle");

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const values = new FormData(form);

    if (values.get("consent") !== "on") {
      setState("consentRequired");
      return;
    }

    setState("submitting");
    try {
      const response = await fetch("/api/leads", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          fullName: String(values.get("fullName") ?? ""),
          company: String(values.get("company") ?? ""),
          workEmail: String(values.get("workEmail") ?? ""),
          directCompanyPhone: String(values.get("directCompanyPhone") ?? ""),
          source: "contact",
          consentAt: new Date().toISOString(),
          idempotencyKey: newIdempotencyKey(),
        }),
      });

      if (response.ok) {
        setState("success");
      } else if (response.status === 400) {
        setState("invalid");
      } else if (response.status === 403) {
        setState("rejected");
      } else {
        setState("unavailable");
      }
    } catch {
      setState("unavailable");
    }
  }

  const status = state === "idle" || state === "submitting" ? undefined : statusMessages[state];

  return (
    <form aria-describedby="contact-form-status" onSubmit={submit}>
      <div className="co-field">
        <label htmlFor="c-name">Full name</label>
        <input className="co-input" id="c-name" name="fullName" maxLength={200} required />
      </div>
      <div className="co-field">
        <label htmlFor="c-company">Company</label>
        <input className="co-input" id="c-company" name="company" maxLength={200} required />
      </div>
      <div className="co-field">
        <label htmlFor="c-email">Work email</label>
        <input
          className="co-input"
          id="c-email"
          name="workEmail"
          type="email"
          maxLength={320}
          required
        />
      </div>
      <div className="co-field">
        <label htmlFor="c-phone">Direct company phone</label>
        <input
          className="co-input"
          id="c-phone"
          name="directCompanyPhone"
          type="tel"
          inputMode="tel"
          maxLength={24}
          required
        />
      </div>
      {/* The sentence is one <span>, so it wraps as normal text beside the
          box, with the link and the full stop inline (.co-consent in
          src/designs/cobalt/styles.css also gives the box a 44px hit area).
          The label still wraps the box and names it with htmlFor. */}
      <label className="co-lbl co-consent" htmlFor="c-consent">
        <input id="c-consent" name="consent" type="checkbox" required />
        <span>
          I agree that MatchMaker HR may use these details to reply to my request. See our{" "}
          <a href="/privacy">privacy notice</a>.
        </span>
      </label>
      <button className="co-btn co-btn-p" type="submit" disabled={state === "submitting"}>
        {state === "submitting" ? "Sending..." : "Send"}
      </button>
      <p className="co-lbl" id="contact-form-status" role="status" aria-live="polite" style={{ marginTop: 14 }}>
        {status ?? "We use your details only to reply to your request."}
      </p>
    </form>
  );
}
