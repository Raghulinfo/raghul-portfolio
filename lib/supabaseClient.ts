import { createClient } from '@supabase/supabase-js'

// TEMPORARY: Hard-code your Supabase credentials
const supabaseUrl = 'https://fotsuuasajpkmrtgeqnr.supabase.co'
const supabaseAnonKey = 'sb_publishable_HEG5nUf4dBcxrx_uETcb7Q_Mj-2ewrK'

export const supabase = createClient(supabaseUrl, supabaseAnonKey)