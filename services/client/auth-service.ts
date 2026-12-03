import { createClient } from '@/lib/supabase/client';

export async function getSession() {
  const supabase = createClient();
  try {
    const { data } = await supabase.auth.getSession();
    return data.session;
  } catch (error) {
    console.error('[AuthService] getSession() Error', error);
    return null;
  }
}
