import { createBrowserClient } from '@supabase/ssr'

/**
 * Whether the per-session Supabase env was injected (.env.local). Generated
 * apps must degrade gracefully when it is absent — a static site without a
 * database must not crash because auth infrastructure isn't wired. Mirrors
 * the early-return guard in utils/supabase/middleware.ts.
 */
export function isSupabaseConfigured(): boolean {
  return Boolean(
    process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
  )
}

export function createClient() {
  return createBrowserClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL || '',
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '',
    {
      db: {
        schema: process.env.NEXT_PUBLIC_SUPABASE_SCHEMA || 'public',
      }
    }
  )
}
