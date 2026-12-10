import { createClient } from '@supabase/supabase-js'

const url = import.meta.env.VITE_SUPABASE_URL
const key = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY

// If the two settings are missing, the website still works.
// It just cannot save to the database (we keep the email option as a backup).
export const supabase = url && key ? createClient(url, key) : null