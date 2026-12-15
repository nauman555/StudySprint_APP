import { describe, expect, it } from "vitest";
import { validateCardInput, validateDeckInput } from "./validation";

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

describe("validateCardInput", () => {
  it("trims front and back and returns the clean values", () => {
    expect(validateCardInput({ front: "  hola ", back: "\thello  " })).toEqual({
      ok: true,
      value: { front: "hola", back: "hello" },
    });
  });

  it.each([
    ["empty", ""],
    ["whitespace-only", "  \t "],
  ])("rejects an %s front as required", (_label, front) => {
    expect(validateCardInput({ front, back: "hello" })).toEqual({
      ok: false,
      errors: { front: "Front is required" },
    });
  });

  it.each([
    ["empty", ""],
    ["whitespace-only", "  \t "],
  ])("rejects an %s back as required", (_label, back) => {
    expect(validateCardInput({ front: "hola", back })).toEqual({
      ok: false,
      errors: { back: "Back is required" },
    });
  });

  it("reports both errors when front and back are both empty", () => {
    expect(validateCardInput({ front: "", back: " " })).toEqual({
      ok: false,
      errors: { front: "Front is required", back: "Back is required" },
    });
  });

  it("treats missing (non-string) fields as required", () => {
    expect(validateCardInput({ front: null, back: undefined })).toEqual({
      ok: false,
      errors: { front: "Front is required", back: "Back is required" },
    });
  });

  it("accepts a front and back of exactly 200 characters", () => {
    const text = "a".repeat(200);
    expect(validateCardInput({ front: text, back: text })).toEqual({
      ok: true,
      value: { front: text, back: text },
    });
  });

  it("rejects a 201-character front", () => {
    expect(validateCardInput({ front: "a".repeat(201), back: "hello" })).toEqual({
      ok: false,
      errors: { front: "Front must be 200 characters or fewer" },
    });
  });

  it("rejects a 201-character back", () => {
    expect(validateCardInput({ front: "hola", back: "a".repeat(201) })).toEqual({
      ok: false,
      errors: { back: "Back must be 200 characters or fewer" },
    });
  });

  it("reports both length errors at once", () => {
    const long = "a".repeat(201);
    expect(validateCardInput({ front: long, back: long })).toEqual({
      ok: false,
      errors: {
        front: "Front must be 200 characters or fewer",
        back: "Back must be 200 characters or fewer",
      },
    });
  });

  it("measures the length after trimming", () => {
    const text = "a".repeat(200);
    expect(validateCardInput({ front: `  ${text} `, back: ` ${text}\n` })).toEqual({
      ok: true,
      value: { front: text, back: text },
    });
  });
});
