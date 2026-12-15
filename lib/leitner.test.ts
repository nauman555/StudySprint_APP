import { describe, expect, it } from "vitest";
import { nextBox, orderForStudy } from "./leitner";

describe("nextBox", () => {
  it.each([
    [1, 2],
    [2, 3],
    [3, 4],
    [4, 5],
    [5, 5],
  ])("moves a correct card from box %i to box %i", (box, expected) => {
    expect(nextBox(box, true)).toBe(expected);
  });

  it.each([1, 2, 3, 4, 5])("sends a missed card from box %i back to box 1", (box) => {
    expect(nextBox(box, false)).toBe(1);
  });
});

describe("orderForStudy", () => {
  const card = (id: string, box: number, created_at: string) => ({ id, box, created_at });

  it("orders by box ascending, oldest first within a box", () => {
    const a = card("A", 3, "2026-12-01T10:00:00Z");
    const b = card("B", 1, "2026-12-01T09:00:00Z");
    const c = card("C", 1, "2026-12-01T11:00:00Z");
    const d = card("D", 2, "2026-12-01T08:00:00Z");
    expect(orderForStudy([a, b, c, d]).map((x) => x.id)).toEqual(["B", "C", "D", "A"]);
  });

  it("given cards in boxes 3, 1, 2, the next card is the box-1 card", () => {
    const cards = [
      card("in box 3", 3, "2026-12-01T08:00:00Z"),
      card("in box 1", 1, "2026-12-01T09:00:00Z"),
      card("in box 2", 2, "2026-12-01T10:00:00Z"),
    ];
    expect(orderForStudy(cards)[0].id).toBe("in box 1");
  });

  it("breaks ties within the same box by created_at", () => {
    const newer = card("newer", 2, "2026-12-02T00:00:00Z");
    const older = card("older", 2, "2026-12-01T00:00:00Z");
    expect(orderForStudy([newer, older]).map((x) => x.id)).toEqual(["older", "newer"]);
  });

  it("returns an empty list for no cards", () => {
    expect(orderForStudy([])).toEqual([]);
  });

  it("does not change its input", () => {
    const input = [card("A", 3, "2026-12-01T10:00:00Z"), card("B", 1, "2026-12-01T09:00:00Z")];
    const snapshot = structuredClone(input);
    const result = orderForStudy(input);
    expect(input).toEqual(snapshot);
    expect(result).not.toBe(input);
  });

  it("keeps any extra card fields", () => {
    const full = { ...card("A", 1, "2026-12-01T10:00:00Z"), front: "hola", back: "hello" };
    expect(orderForStudy([full])).toEqual([full]);
  });
});
