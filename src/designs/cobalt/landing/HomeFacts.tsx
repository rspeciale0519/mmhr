import { RevealGroup } from "../motion";
import { homeFacts } from "./home-content";

/**
 * One rolling digit. It is a column of digits stacked on top of each other
 * (for 5: 0, 1, 2, 3, 4, 5) inside a window one digit tall. home.css slides
 * the column up so the last digit, the real value, sits in the window.
 *
 * The column starts at its first digit and slides to the last one, so the
 * number visibly counts and settles (home.css, "Movement"):
 * - if the list is on screen when the page loads, the roll plays right
 *   after the hero's buttons appear;
 * - if the list is still below the screen, it waits and rolls when it
 *   scrolls into view (RevealGroup sets `data-co-reveal="in"` on the list).
 * With reduced motion, no JavaScript, or once the roll has played, the
 * column simply shows the value.
 *
 * `index` staggers the three numbers so they land one after another.
 */
function Odometer({ from, value, index }: { from: number; value: number; index: number }) {
  // Count up (0..5) or down (9..0) from `from` to `value`, one step at a time.
  const step = value >= from ? 1 : -1;
  const digits = Array.from({ length: Math.abs(value - from) + 1 }, (_, i) => from + i * step);

  return (
    <span className="co-odo" aria-hidden="true">
      <span
        className="co-odo-col"
        style={{ ["--co-odo-steps" as string]: digits.length - 1, ["--i" as string]: index }}
      >
        {digits.map((digit, position) => (
          <span key={position}>{digit}</span>
        ))}
      </span>
    </span>
  );
}

/**
 * The three numbers in the hero's left column, under the two buttons: one
 * needs list, up to five contenders, one approved RFP. They are rules of
 * the service, so a skimmer gets the whole offer at a glance.
 *
 * Layout (home.css, "Three numbers in the hero"): a compact list, one row
 * per number, the big digit on the left and its sentence beside it, with a
 * thin line between rows. On phones it sits in the same place: under the
 * buttons and above the demo card.
 *
 * The digits are decoration (aria-hidden); each item also carries the number
 * as visually hidden text, so screen readers read "1 needs list to answer...".
 * The list itself is named "MatchMaker HR at a glance" for screen readers.
 */
export function HomeFacts() {
  return (
    <RevealGroup aria-label="MatchMaker HR at a glance" as="ul" className="co-home-facts" stagger={90}>
      {homeFacts.map((fact, index) => (
        <li key={fact.label}>
          <Odometer from={fact.from} value={fact.value} index={index} />
          <p>
            <span className="co-home-vh">{fact.value} </span>
            {fact.label}
          </p>
        </li>
      ))}
    </RevealGroup>
  );
}
