import { createServerSupabase } from "@/lib/supabase/server";

export async function requireAdminUser() {
  const supabase = await createServerSupabase();
  const {
    data: { user },
    error,
  } = await supabase.auth.getUser();

  if (error || !user) {
    return { supabase, user: null, isAdmin: false };
  }

  // Strictly read server-controlled app_metadata (never user_metadata)
  const role = user.app_metadata?.role;
  return { supabase, user, isAdmin: role === "admin" };
}
