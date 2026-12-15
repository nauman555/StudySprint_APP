import { describe, expect, it } from "vitest";
import { countByBox } from "./boxes";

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
