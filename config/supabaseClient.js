import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.IUN_NETWORK_SUPABASE_URL
const supabaseKey = process.env.IUN_NETWORK_SUPABASE_ANON_KEY

const supabase = createClient(supabaseUrl, supabaseKey)

export default supabase