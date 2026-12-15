import { describe, expect, it } from "vitest";
import { barHeights, countByBox } from "./boxes";

describe("countByBox", () => {
  it("gives five zeros for an empty deck", () => {
    expect(countByBox([])).toEqual([0, 0, 0, 0, 0]);
  });

  it("counts how many cards are in each of boxes 1 to 5", () => {
    const boxes = [1, 1, 3, 5, 5, 5];
    expect(countByBox(boxes.map((box) => ({ box })))).toEqual([2, 0, 1, 0, 3]);
  });

  it("does not change its input", () => {
    const input = [{ box: 2 }, { box: 4 }];
    const snapshot = structuredClone(input);
    countByBox(input);
    expect(input).toEqual(snapshot);
  });
});

describe("barHeights", () => {
  it("scales each box against the fullest box, as a percentage", () => {
    expect(barHeights([4, 2, 1, 0, 4])).toEqual([100, 50, 25, 0, 100]);
  });

  it("gives empty bars when there are no cards", () => {
    expect(barHeights([0, 0, 0, 0, 0])).toEqual([0, 0, 0, 0, 0]);
  });
});
