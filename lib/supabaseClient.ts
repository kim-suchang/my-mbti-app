import { createClient } from "@supabase/supabase-js";

const SUPABASE_PROJECT_ID = "ddalkphezdxhpdidvqut";
const SUPABASE_URL = `https://${SUPABASE_PROJECT_ID}.supabase.co`;
const SUPABASE_PUBLISHABLE_KEY =
  "sb_publishable_PtUk9MeSuuFl-i40oTzPuA_PlS_ah0g";

export const supabase = createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY);
