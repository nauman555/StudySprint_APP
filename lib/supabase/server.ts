import "server-only";
import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import { readSupabaseEnv } from "./env";

let client: SupabaseClient | undefined;

// Server-only client using the secret key. Importing this file from a
// client component fails the build (see the "server-only" import above).
export function getSupabase(): SupabaseClient {
  if (!client) {
    const { url, secretKey } = readSupabaseEnv(process.env);
    client = createClient(url, secretKey, {
      auth: { persistSession: false, autoRefreshToken: false },
    });
  }
  return client;
}
