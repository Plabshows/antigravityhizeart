import { createClient } from 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js/+esm';

// IMPORTANT: Replace with your actual Supabase Anon Key.
// You can find this in your Supabase Dashboard -> Settings -> API
const supabaseUrl = 'https://omhjbjvjzkxjmqqionbs.supabase.co';
const supabaseKey = 'sb_publishable_nbqGkvXvIrKDKE0Mk3cIgg_RZA1exc9';

export const supabase = createClient(supabaseUrl, supabaseKey);
