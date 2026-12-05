import { CobaltPageTransition } from "@/designs/cobalt/chrome/PageTransition";
import { getMarketingPageMetadata } from "@/lib/site-metadata";
import { PageHero, SectionHead } from "../../_site/PageParts";
import ContactForm from "./contact-form";

export const metadata = getMarketingPageMetadata(
  "/contact",
  "Contact — MatchMaker HR",
  "Talk to an MMHR advisor, ask how matching and the RFP work, or ask how MMHR is paid.",
);

/**
 * The three side cards ("What people contact us about"). Each one is a
 * reason to get in touch that exists in the product today.
 * - `k` is the small label above the card title. Type it in sentence case:
 *   `.co-lbl` (styles.css) decides how it looks, the same as every other
 *   small label on the Cobalt pages.
 * - `h` is the card title and `p` the one or two sentences under it.
 * Copy rules: say "provider", never state a fee amount, and only reuse
 * facts the site already states (how-it-works/journey.ts and
 * why-its-free/Body.tsx hold the approved wording).
 */
const REASONS = [
  {
    k: "How matching works",
    h: "You have a question about matching",
    p: "Ask what the needs list covers or how matching works. MMHR scores every matching option on fit against your needs list and hides the provider names.",
  },
  {
    k: "Starting out",
    h: "You are early and scoping",
    p: "An MMHR advisor can walk you through your requirements first: what you must have, what would be nice, and any customization you need.",
  },
  {
    k: "How MMHR is paid",
    h: "You want to check our incentives",
    p: "Ask how MMHR is paid, or about the CBIZ Centrally HR affiliation. Providers pay MMHR a referral fee, and it is never an input to rank.",
  },
];

export default function ContactPage() {
  return (
    <CobaltPageTransition>
      <PageHero
        eyebrow="Contact"
        title="Talk to an advisor."
        lede="Ask us a question before you start. An MMHR advisor will reply."
      />

      {/* `co-contact` (styles.css): shared card padding, the side column's
          title level with the form's title, and the same space above the
          footer as on every other page. */}
      <section className="co-cg co-contact">
        <div className="co-gl co-card">
          {/* Headings of a card and a narrow column: the card title size. */}
          <SectionHead size="card" title="Send us a note" />
          <ContactForm />
        </div>
        <aside>
          <SectionHead size="card" title="What people contact us about" />
          {REASONS.map((r) => (
            <article className="co-gl co-side-note" key={r.k}>
              <span className="co-lbl">{r.k}</span>
              <b>{r.h}</b>
              <p>{r.p}</p>
            </article>
          ))}
        </aside>
      </section>
    </CobaltPageTransition>
  );
}
