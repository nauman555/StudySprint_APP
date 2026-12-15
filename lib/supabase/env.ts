export type SupabaseEnv = { url: string; secretKey: string };

const REQUIRED = ["SUPABASE_URL", "SUPABASE_SECRET_KEY"] as const;

export function readSupabaseEnv(
  env: Record<string, string | undefined>,
): SupabaseEnv {
  const missing = REQUIRED.filter((name) => !env[name]?.trim());
  if (missing.length > 0) {
    throw new Error(`Missing environment variable: ${missing.join(", ")}`);
  }
  return {
    url: env.SUPABASE_URL as string,
    secretKey: env.SUPABASE_SECRET_KEY as string,
  };
}
