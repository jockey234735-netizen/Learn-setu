import { createClient } from 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm';

const SUPABASE_URL = 'https://tskvxircntgdsmfonpcq.supabase.co
';
const SUPABASE_PUBLISHABLE_KEY = 'sb_publishable_Ym09bs5Sx_U_SeYYKps_pA_MBGrKK9E';

export const supabase = createClient(
  SUPABASE_URL,
  SUPABASE_PUBLISHABLE_KEY
);
