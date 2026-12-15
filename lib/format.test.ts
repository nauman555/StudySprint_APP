import { describe, expect, it } from "vitest";
import { boxCountsLabel, cardCountLabel, deleteDeckPrompt } from "./format";

describe("cardCountLabel", () => {
  it.each([
    [0, "0 cards"],
    [1, "1 card"],
    [12, "12 cards"],
  ])("labels %i as %s", (count, label) => {
    expect(cardCountLabel(count)).toBe(label);
  });
});

describe("deleteDeckPrompt", () => {
  it("asks if you are sure and says how many cards go with the deck", () => {
    expect(deleteDeckPrompt("Spanish", 12)).toBe(
      'Are you sure you want to delete "Spanish"? Its 12 cards will be deleted too.',
    );
  });

  it("uses the singular for one card", () => {
    expect(deleteDeckPrompt("Spanish", 1)).toBe(
      'Are you sure you want to delete "Spanish"? Its 1 card will be deleted too.',
    );
  });

  it("only asks the question when the deck has no cards", () => {
    expect(deleteDeckPrompt("Spanish", 0)).toBe('Are you sure you want to delete "Spanish"?');
  });
});

describe("boxCountsLabel", () => {
  it("reads out the number of cards in each box", () => {
    expect(boxCountsLabel([3, 0, 1, 0, 2])).toBe(
      "Box 1: 3 cards, Box 2: 0 cards, Box 3: 1 card, Box 4: 0 cards, Box 5: 2 cards",
    );
  });
});
