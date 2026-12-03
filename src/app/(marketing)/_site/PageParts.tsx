import Link from "next/link";

/**
 * Standard page opening: eyebrow, headline, lede.
 *
 * `co-pagehead-site` (src/designs/cobalt/pages.css) gives it the same
 * spacing as the PageHero on the menu pages: the same distance under the
 * menu, 22px between the headline and the lede, and the section gap before
 * the page's first content.
 */
export function PageHero({
  eyebrow,
  title,
  lede,
}: {
  eyebrow: string;
  title: string;
  lede: string;
}) {
  return (
    <section className="co-pagehead co-pagehead-site">
      <div>
        <span className="co-lbl">{eyebrow}</span>
        <h1 className="co-pt" style={{ marginTop: 10 }}>{title}</h1>
        <p className="co-ps">{lede}</p>
      </div>
    </section>
  );
}

/**
 * Section heading used inside pages. Its size comes from the shared type
 * scale (styles.css), never a pixel size written here:
 * - size "section" (the default): the section heading style, the same as
 *   every other page's h2 (.co-section-title, 60px on a desktop);
 * - size "card": the card title style (.co-card-title, 20 to 22px), for a
 *   heading at the top of a card or a narrow side column, such as the
 *   contact form card and the column beside it on /contact.
 */
export function SectionHead({
  eyebrow,
  title,
  sub,
  size = "section",
}: {
  eyebrow?: string;
  title: string;
  sub?: string;
  size?: "section" | "card";
}) {
  return (
    <div style={{ marginBottom: 24 }}>
      {eyebrow ? <div className="co-lbl">{eyebrow}</div> : null}
      <h2 className={size === "card" ? "co-card-title" : "co-section-title"}>{title}</h2>
      {sub ? <p className="co-ps">{sub}</p> : null}
    </div>
  );
}

/** Closing call to action. Every page ends on the same ask. */
export function CTA({
  title = "See what you should actually be paying",
  body = "Free to you. Providers pay us under commission or referral arrangements.",
  primary = { label: "Get started", href: "/sign-up" },
  secondary,
}: {
  title?: string;
  body?: string;
  primary?: { label: string; href: string };
  secondary?: { label: string; href: string };
}) {
  return (
    <section className="co-final">
      {/* .co-final h2 (styles.css) sets the shared closing size, the same
          as every other page's closing heading. */}
      <h2>{title}</h2>
      <div>
        <p>{body}</p>
        <div className="co-ctas">
          <Link className="co-btn co-btn-p" href={primary.href}>
            {primary.label}
          </Link>
          {secondary ? (
            <Link className="co-btn co-btn-g" href={secondary.href}>
              {secondary.label}
            </Link>
          ) : null}
        </div>
      </div>
    </section>
  );
}

/** Placeholder-content notice. Used wherever figures are illustrative. */
export function PlaceholderNote({ children }: { children: React.ReactNode }) {
  return (
    <p className="co-lbl" style={{ marginTop: 18 }}>
      {children}
    </p>
  );
}
