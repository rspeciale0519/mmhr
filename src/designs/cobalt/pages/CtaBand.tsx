import Link from "next/link";

import { Magnetic } from "../motion/pointer";
import { Reveal } from "../motion/Reveal";
import { SplitText } from "../motion/SplitText";

/**
 * The closing call to action at the bottom of a public page: a large
 * heading on the left, one sentence and one button on the right.
 *
 * The button defaults to the buyer sign-up ("Start your needs list" ->
 * /sign-up), the main action of the site. Pass `action` to point somewhere
 * else, for example providers to /contact.
 *
 * Example:
 *   <CtaBand
 *     title="Start with your needs list."
 *     body="Free for buyers. You sign directly with the provider you choose."
 *   />
 *
 * Styles: `.co-final` from styles.css, the same closing band the home page
 * uses, so every page ends at one size (--co-fs-closing) with the shared
 * section gap above it. The sentence and button start level with the
 * heading's last line, so there is no empty area above the button; on a
 * phone they sit under the heading. `.co-page-final` is only a hook.
 *
 * Motion: the heading rises word by word as the band scrolls into view, the
 * sentence and button follow, and the button leans toward the mouse.
 */
export function CtaBand({
  title,
  body,
  action = { href: "/sign-up", label: "Start your needs list" },
}: {
  title: string;
  body: string;
  action?: { href: string; label: string };
}) {
  return (
    <section className="co-final co-page-final">
      <SplitText as="h2" text={title} stagger={60} />
      <Reveal delay={260}>
        <p>{body}</p>
        <Magnetic>
          <Link className="co-btn co-btn-p" href={action.href}>{action.label}</Link>
        </Magnetic>
      </Reveal>
    </section>
  );
}
