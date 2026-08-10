import { createClient } from '@supabase/supabase-js';

const SUPABASE_URL = 'https://zjahxxgdnkfoxqpyfszx.supabase.co';
const SUPABASE_ANON_KEY = 'sb_publishable_DH0mYvyDWhgsvrQ66IQIAg_A_3sF2IN';

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);