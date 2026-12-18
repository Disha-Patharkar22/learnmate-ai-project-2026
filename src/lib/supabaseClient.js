import { createClient } from '@supabase/supabase-js'

const rawSupabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY

const missingVars = []
if (!rawSupabaseUrl) missingVars.push('VITE_SUPABASE_URL')
if (!supabaseAnonKey) missingVars.push('VITE_SUPABASE_ANON_KEY')

if (missingVars.length > 0) {
  const errorMessage = `Missing Supabase environment variable(s): ${missingVars.join(', ')}. Please add them to your .env.local file.`
  console.error(errorMessage)
  throw new Error(errorMessage)
}

let supabaseUrl
try {
  const parsed = new URL(rawSupabaseUrl.trim())
  if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
    throw new Error('Unsupported protocol')
  }
  supabaseUrl = parsed.origin
} catch {
  const errorMessage =
    'Invalid VITE_SUPABASE_URL in .env.local. Expected a valid base Supabase project URL (e.g. https://<project-ref>.supabase.co).'
  console.error(errorMessage)
  throw new Error(errorMessage)
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    detectSessionInUrl: true,
    persistSession: true,
    autoRefreshToken: true,
  },
})
export default supabase
