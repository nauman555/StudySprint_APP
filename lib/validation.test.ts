import { describe, expect, it } from "vitest";
import { validateDeckInput } from "./validation";

describe("validateDeckInput", () => {
  it("trims the name and returns the clean value", () => {
    expect(validateDeckInput({ name: "  Spanish  " })).toEqual({
      ok: true,
      value: { name: "Spanish" },
    });
  });

  it.each([
    ["empty", ""],
    ["whitespace-only", "   \t "],
  ])("rejects an %s name as required", (_label, name) => {
    expect(validateDeckInput({ name })).toEqual({
      ok: false,
      errors: { name: "Deck name is required" },
    });
  });

  it("accepts a name of exactly 100 characters", () => {
    const name = "a".repeat(100);
    expect(validateDeckInput({ name })).toEqual({ ok: true, value: { name } });
  });

  it("rejects a name of 101 characters", () => {
    expect(validateDeckInput({ name: "a".repeat(101) })).toEqual({
      ok: false,
      errors: { name: "Deck name must be 100 characters or fewer" },
    });
  });

  it("treats a missing (non-string) name as required", () => {
    expect(validateDeckInput({ name: null })).toEqual({
      ok: false,
      errors: { name: "Deck name is required" },
    });
  });

  it("measures the length after trimming", () => {
    const name = "a".repeat(100);
    expect(validateDeckInput({ name: `  ${name}  ` })).toEqual({
      ok: true,
      value: { name },
    });
  });
});
