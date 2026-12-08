import { createClient } from '@supabase/supabase-js'

// Öffentliche Werte: Der Publishable Key ist dafür gedacht, im Browser zu stehen.
// Geschützt werden die Daten über Row Level Security in Supabase, nicht über diesen Schlüssel.
// Geheime Schlüssel (service_role, secret) gehören NIE hierher.
const url = import.meta.env.VITE_SUPABASE_URL ?? 'https://jmcgmjkfcvxyhhxtnjtz.supabase.co'
const key = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY ?? 'sb_publishable_84KFVhpY9qnyGjcrQeeh1g_BOic89qm'

export const supabase = createClient(url, key, {
  auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true },
})
