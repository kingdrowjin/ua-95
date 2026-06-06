import { createClient } from '@supabase/supabase-js'

const url = import.meta.env.VITE_SUPABASE_URL
const key = import.meta.env.VITE_SUPABASE_ANON_KEY

// If env vars are missing, the whole site still works — public pages fall back
// to the static content in src/data/content.js, and the admin shows a setup notice.
export const isSupabaseConfigured = Boolean(url && key && !url.includes('YOUR-PROJECT'))

export const supabase = isSupabaseConfigured ? createClient(url, key) : null
