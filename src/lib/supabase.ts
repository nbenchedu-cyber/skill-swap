import { createClient, type SupabaseClient } from "@supabase/supabase-js";

const url = (process.env.SUPABASE_URL || "").trim();
const anonKey = (process.env.SUPABASE_ANON_KEY || "").trim();

export const isSupabaseConfigured = Boolean(
  url &&
  anonKey &&
  url.startsWith("http") &&
  !url.includes("your-project") &&
  anonKey !== "REPLACE_WITH_YOUR_ANON_KEY"
);

export const supabase: SupabaseClient | null = isSupabaseConfigured
  ? createClient(url, anonKey, {
      auth: {
        persistSession: true,
        autoRefreshToken: true,
        detectSessionInUrl: true,
      },
    })
  : null;
