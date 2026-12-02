import { Reveal } from "../motion/Reveal";
import { SplitText } from "../motion/SplitText";

/**
 * One titled section of a public page: an <h2>, an optional short intro
 * beside it, and the section's content below.
 *
 * `id` is required. It becomes the section's anchor (so other pages can link
 * to `/how-it-works#masking`, for example) and names the heading that labels
 * the section for screen readers. Use short, lowercase, hyphenated ids that
 * stay stable, because links and search results may point at them.
 *
 * Example:
 *   <PageSection id="masking" title="Names stay masked" intro="Until you review requirements.">
 *     <p>...</p>
 *   </PageSection>
 *
 * Styles: `.co-page-sec` in src/designs/cobalt/pages.css (the shared
 * section gap above it). The heading row is `.co-sech` from styles.css: the
 * heading uses the shared section size (--co-fs-section), and the intro
 * sits on the right, starting level with the heading's last line (it only
 * ever grows downward). Put plain text in `.co-page-copy` for a readable
 * line length. A section whose content is <QuestionsAndAnswers> keeps this
 * same heading row on top; the questions then fill the full width below it,
 * in two columns on wide screens (QuestionsAndAnswers.tsx, pages.css).
 *
 * Motion: when the section scrolls into view its heading rises word by word
 * (SplitText) and the intro fades up just after. The content (`children`)
 * is left alone: give it its own Reveal / RevealGroup from ../motion.
 */
export function PageSection({
  id,
  title,
  intro,
  children,
}: {
  id: string;
  title: string;
  intro?: React.ReactNode;
  children?: React.ReactNode;
}) {
  const headingId = `${id}-title`;
  return (
    <section className="co-page-sec" id={id} aria-labelledby={headingId}>
      <div className="co-sech">
        <SplitText as="h2" id={headingId} text={title} />
        {intro ? (
          <Reveal as="p" variant="rise" delay={180}>
            {intro}
          </Reveal>
        ) : null}
      </div>
      {children}
    </section>
  );
}
