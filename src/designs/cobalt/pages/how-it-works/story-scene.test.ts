import { describe, expect, test } from "vitest";

import { SETTLE, activeStepAt, jumpTarget, radiusFor, sampleBoard, sceneAt, stillProgress, storyProgress } from "./story-scene";

/** The tagged providers (the five contenders) at one moment. */
const tags = (progress: number) => sceneAt(progress).providers.flatMap((p) => (p.tag ? [p.tag] : []));

describe("reading progress from the step positions", () => {
  // Three steps, 100px tall, one after another, starting 200px down. The
  // anchor (the sticky stage's top edge) is the line the steps line up with.
  const steps = [
    { top: 200, bottom: 300 },
    { top: 300, bottom: 400 },
    { top: 400, bottom: 500 },
  ];

  test("a step lined up with the anchor shows that step's settled picture", () => {
    expect(storyProgress(steps, 200)).toBeCloseTo(SETTLE);
    expect(storyProgress(steps, 300)).toBeCloseTo(1 + SETTLE);
    expect(storyProgress(steps, 400)).toBeCloseTo(2 + SETTLE);
    expect(SETTLE).toBe(stillProgress(0));
  });

  test("moves evenly with the scroll in between, with no jump at a step edge", () => {
    expect(storyProgress(steps, 250)).toBeCloseTo(0.5 + SETTLE);
    expect(storyProgress(steps, 299.9)).toBeCloseTo(storyProgress(steps, 300), 2);
    // The next step's change starts when its top is SETTLE of a step below the anchor.
    expect(storyProgress(steps, 220)).toBeCloseTo(1);
  });

  test("counts down to 0 before the first step and stops at the step count", () => {
    expect(storyProgress(steps, 150)).toBeCloseTo(SETTLE - 0.5);
    expect(storyProgress(steps, 100)).toBe(0);
    expect(storyProgress(steps, 520)).toBe(3);
    expect(storyProgress([], 100)).toBe(0);
  });

  test("names the active step, never past the last one", () => {
    expect(activeStepAt(0)).toBe(0);
    expect(activeStepAt(2.99)).toBe(2);
    expect(activeStepAt(6)).toBe(5);
    expect(activeStepAt(-1)).toBe(0);
  });
});

describe("the story scene", () => {
  test("starts with the needs outside and no providers", () => {
    const scene = sceneAt(0);
    expect(scene.needsPull).toBe(0);
    expect(scene.providers.every((p) => p.opacity === 0)).toBe(true);
  });

  test("step 01 pulls the needs in; step 02 shows providers scored and masked", () => {
    expect(sceneAt(stillProgress(0)).needsPull).toBe(1);
    const scene = sceneAt(stillProgress(1));
    expect(scene.needsOpacity).toBe(0);
    for (const provider of scene.providers) {
      expect(provider.opacity).toBeGreaterThan(0.9);
      // A higher score sits closer to the middle.
      expect(provider.radius).toBeCloseTo(radiusFor(provider.score));
    }
    expect(tags(stillProgress(1)).map((tag) => tag.name)).toEqual(Array(5).fill("Masked"));
  });

  test("step 03 picks exactly five contenders while every name is still masked", () => {
    expect(sceneAt(stillProgress(1)).providers.some((p) => p.picked > 0)).toBe(false);
    const scene = sceneAt(stillProgress(2));
    expect(scene.providers.filter((p) => p.picked > 0.9)).toHaveLength(5);
    // Pick first: the picks are chosen on fit, before any name is shown.
    expect(tags(stillProgress(2)).map((tag) => tag.name)).toEqual(Array(5).fill("Masked"));
    expect(tags(2.99).every((tag) => tag.name === "Masked")).toBe(true);
  });

  test("step 04, the advisor review, names only the five picks", () => {
    const scene = sceneAt(stillProgress(3));
    const picks = scene.providers.filter((p) => p.picked > 0.9);
    expect(picks.map((p) => p.tag?.name)).toEqual(["Provider A", "Provider B", "Provider C", "Provider D", "Provider E"]);
    // Providers that were not picked never get a name.
    expect(scene.providers.filter((p) => p.picked === 0).every((p) => p.tag === null)).toBe(true);
  });

  test("step 05 sends one RFP to each contender and no one else", () => {
    expect(sceneAt(4.3).providers.filter((p) => p.packet !== null)).toHaveLength(5);
    const sent = sceneAt(stillProgress(4)).providers;
    expect(sent.filter((p) => p.link > 0.9)).toHaveLength(5);
    expect(tags(stillProgress(4)).every((tag) => tag.note === "RFP sent")).toBe(true);
  });

  test("step 06 signs one provider directly", () => {
    const scene = sceneAt(stillProgress(5));
    expect(scene.providers.filter((p) => p.chosen > 0.9)).toHaveLength(1);
    const visibleTags = tags(stillProgress(5)).filter((tag) => tag.opacity > 0.5);
    expect(visibleTags).toEqual([expect.objectContaining({ note: "Signed direct" })]);
  });
});

describe("the step rail's jump target", () => {
  // Six steps on the page with different heights (a long step, a short
  // last one), starting at 1000px; the page is scrolled to 600px. The
  // anchor is the sticky stage's top edge, 96px down the window.
  const heights = [648, 700, 648, 820, 648, 600];
  const pageTops = heights.map((_, index) => 1000 + heights.slice(0, index).reduce((sum, h) => sum + h, 0));
  const scrollY = 600;
  const anchor = 96;
  const rects = (scroll: number) => pageTops.map((top, index) => ({ top: top - scroll, bottom: top - scroll + heights[index] }));

  test("puts the chosen step's top edge exactly level with the stage top", () => {
    for (let index = 0; index < 6; index += 1) {
      const target = jumpTarget(rects(scrollY), index, anchor, scrollY);
      expect(rects(target)[index].top).toBe(anchor);
    }
  });

  test("lands on the step's settled picture, inside the same step", () => {
    for (let index = 0; index < 6; index += 1) {
      const target = jumpTarget(rects(scrollY), index, anchor, scrollY);
      const progress = storyProgress(rects(target), anchor);
      expect(progress).toBeCloseTo(stillProgress(index));
      expect(activeStepAt(progress)).toBe(index);
      expect(sceneAt(progress)).toEqual(sceneAt(stillProgress(index)));
    }
  });

  test("never asks for a negative scroll, and stays put for a missing step", () => {
    expect(jumpTarget([{ top: 10, bottom: 100 }], 0, anchor, 0)).toBe(0);
    expect(jumpTarget(rects(scrollY), 9, anchor, scrollY)).toBe(scrollY);
  });
});

describe("the masking demo's sample board", () => {
  test("is the best sample fits, best first, the same as the story picture", () => {
    const board = sampleBoard(4);
    expect(board.map((row) => row.letter)).toEqual(["A", "B", "C", "D"]);
    const scores = board.map((row) => row.score);
    expect([...scores].sort((a, b) => b - a)).toEqual(scores);
    expect(scores).toEqual(sceneAt(0).providers.slice(0, 4).map((p) => p.score));
  });
});
