import type { SupabaseClient } from '@supabase/supabase-js';

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

/** Accounts are optional: without these settings progress stays in the browser. */
export const accountsEnabled = Boolean(url && anonKey);

let client: Promise<SupabaseClient> | null = null;

/** Loaded only when configured and needed, which keeps it off other pages. */
export function getSupabase(): Promise<SupabaseClient> | null {
  if (!url || !anonKey) return null;
  client ??= import('@supabase/supabase-js').then(({ createClient }) => createClient(url, anonKey));
  return client;
}
