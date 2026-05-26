import { createClient as createSupabaseClient } 
from "@supabase/supabase-js";

const supabaseUrl =
  "https://qmznjzldmlfsvgfdbaou.supabase.co";

const supabaseAnonKey =
  "sb_publishable_dpczn1cyhF1RoVkkjsCtzQ_6nvGkZIg";

// patrón factory
export function createClient() {
  return createSupabaseClient(
    supabaseUrl,
    supabaseAnonKey
  );
}

// opcional: cliente singleton reutilizable
export const supabase =
  createSupabaseClient(
    supabaseUrl,
    supabaseAnonKey
  );