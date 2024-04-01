import { createClient } from '@/lib/supabase/client';
import { cookies } from 'next/headers';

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
