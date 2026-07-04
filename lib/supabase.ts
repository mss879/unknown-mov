import { createClient, type SupabaseClient } from "@supabase/supabase-js";

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

export const isSupabaseConfigured = Boolean(url && anonKey);

/**
 * Catalog reads are cached and revalidated on an interval so the site stays
 * static-fast. Mutations (POST/PATCH/RPC) are never cached.
 */
const CATALOG_REVALIDATE_SECONDS = 300;

let cachedReadClient: SupabaseClient | null = null;
let cachedWriteClient: SupabaseClient | null = null;

function buildClient(cacheReads: boolean): SupabaseClient | null {
  if (!url || !anonKey) return null;
  return createClient(url, anonKey, {
    auth: { persistSession: false, autoRefreshToken: false },
    global: {
      fetch: (input, init) => {
        const method = init?.method ?? "GET";
        if (cacheReads && method === "GET") {
          return fetch(input, {
            ...init,
            next: { revalidate: CATALOG_REVALIDATE_SECONDS, tags: ["catalog"] },
          });
        }
        return fetch(input, { ...init, cache: "no-store" });
      },
    },
  });
}

/** Client for public catalog reads (drops, products, notes). ISR-cached. */
export function getSupabase(): SupabaseClient | null {
  if (!cachedReadClient) cachedReadClient = buildClient(true);
  return cachedReadClient;
}

/** Client for form submissions and checkout. Never cached. */
export function getSupabaseWriter(): SupabaseClient | null {
  if (!cachedWriteClient) cachedWriteClient = buildClient(false);
  return cachedWriteClient;
}
