import { AccordionItem } from "../motion/Accordion";
import { RevealGroup } from "../motion/Reveal";
import { JsonLd } from "./JsonLd";

/** One question and its answer, both as plain text. */
export type QuestionAndAnswer = {
  readonly question: string;
  readonly answer: string;
};

/**
 * A list of questions as expandable rows, plus the matching FAQPage
 * structured data for search and answer engines.
 *
 * Why plain strings: the structured data must say exactly what the visitor
 * can read on the page (search engines check this), so the same strings feed
 * both the visible text and the JSON-LD. Keep each answer short, direct, and
 * true; start with the answer itself, then add one supporting sentence.
 *
 * Rows (AccordionItem, ../motion/Accordion.tsx): each question is a button
 * inside an <h3>; the first row starts open, the rest open on click. Every
 * answer stays in the HTML even while closed (`hidden="until-found"`), so
 * search engines read it and find-in-page finds and opens it. Without
 * JavaScript all answers are open. The rows rise in one after another when
 * the list scrolls into view.
 *
 * Use at most one of these per page: a page should describe one FAQPage.
 * Put it inside a <PageSection> so it has a section heading, as the
 * section's only content. The heading row then sits on top like every other
 * section (heading left, intro right), and the questions sit below it.
 *
 * Two columns (900px wide and up): the list is split in half with
 * `splitIntoColumns` below. The first half goes in the left column, the
 * second half in the right, so the reading order (and the Tab order, which
 * follows the HTML) runs down the left column and then down the right. Each
 * column is its own stack, so opening a question only pushes down the
 * questions under it in the same column; the other column does not move.
 * Below 900px the two columns simply stack, which reads as one list.
 *
 * Styles: `.co-qa` and `.co-qa-col` in src/designs/cobalt/pages.css, rows
 * in motion/motion-kit.css.
 */
export function QuestionsAndAnswers({ items }: { items: readonly QuestionAndAnswer[] }) {
  return (
    <>
      {/* The outer box only places the two columns side by side (pages.css).
          Each column is a RevealGroup, so its rows rise in one after
          another when it scrolls into view. An empty column (a list of one)
          is left out. */}
      <div className="co-qa">
        {splitIntoColumns(items).map((column, columnIndex) =>
          column.length === 0 ? null : (
            <RevealGroup className="co-qa-col" stagger={60} key={columnIndex}>
              {column.map((item, rowIndex) => (
                <AccordionItem
                  className="co-qa-item"
                  key={item.question}
                  title={item.question}
                  // Only the very first question (top of the left column)
                  // starts open, as before the split.
                  defaultOpen={columnIndex === 0 && rowIndex === 0}
                >
                  <p>{item.answer}</p>
                </AccordionItem>
              ))}
            </RevealGroup>
          ),
        )}
      </div>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: items.map((item) => ({
            "@type": "Question",
            name: item.question,
            acceptedAnswer: { "@type": "Answer", text: item.answer },
          })),
        }}
      />
    </>
  );
}

/**
 * Splits the questions into a left and a right column, keeping their order.
 *
 * The left column gets the first half and the right column the second half.
 * With an odd count the left column gets the extra one, so it is never the
 * shorter column: 7 questions become 4 + 3, 6 become 3 + 3, 1 becomes 1 + 0.
 */
export function splitIntoColumns<T>(items: readonly T[]): [T[], T[]] {
  const leftCount = Math.ceil(items.length / 2);
  return [items.slice(0, leftCount), items.slice(leftCount)];
}
