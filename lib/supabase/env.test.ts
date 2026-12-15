import { describe, expect, it } from "vitest";
import { readSupabaseEnv } from "./env";

describe("readSupabaseEnv", () => {
  it("returns the URL and secret key when both are set", () => {
    const env = {
      SUPABASE_URL: "https://example.supabase.co",
      SUPABASE_SECRET_KEY: "sb_secret_test",
    };

    expect(readSupabaseEnv(env)).toEqual({
      url: "https://example.supabase.co",
      secretKey: "sb_secret_test",
    });
  });

  it("names the missing variable in the error", () => {
    const env = { SUPABASE_URL: "https://example.supabase.co" };

    expect(() => readSupabaseEnv(env)).toThrow(
      "Missing environment variable: SUPABASE_SECRET_KEY",
    );
  });

  it("treats blank values as missing and lists every missing name", () => {
    const env = { SUPABASE_URL: "   ", SUPABASE_SECRET_KEY: "" };

    expect(() => readSupabaseEnv(env)).toThrow(
      "Missing environment variable: SUPABASE_URL, SUPABASE_SECRET_KEY",
    );
  });
});
