import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

// LearnSetu Supabase Project URL
const SUPABASE_URL = "https://tskvxircntgdsmfonpcq.supabase.co";

// अपनी Publishable Key केवल यहाँ एक बार डालें
const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_Ym09bs5Sx_U_SeYYKps_pA_MBGrKK9E";

// Check configuration
if (
  !SUPABASE_PUBLISHABLE_KEY ||
  SUPABASE_PUBLISHABLE_KEY === "PASTE_YOUR_PUBLISHABLE_KEY_HERE"
) {
  throw new Error("LearnSetu Supabase Publishable Key is missing.");
}

// Initialize Supabase
export const supabase = createClient(
  SUPABASE_URL,
  SUPABASE_PUBLISHABLE_KEY
);

// Make available globally
window.learnsetuSupabase = supabase;

console.log("LearnSetu Supabase connected successfully.");
