import { createClient } from '@/lib/supabase/server';
import { getProfileByUserId } from '@/services/server/profile-service';
import { UserTypes } from '@/types/database/user-types';
import { redirect } from 'next/navigation';

export type UserLayoutProps = {
  children?: React.ReactNode; // will be a page or nested layout
};
export default async function UserLayout({ children }: UserLayoutProps) {
  const supabase = createClient();
  const { data } = await supabase.auth.getUser();

  console.log('[UserLayout] getUser() data', data);

  const user = await getProfileByUserId({ userId: data.user?.id });

  // if user is not logged in, redirect to login page
  if (!user) {
    return redirect('/sign-in');
  }

  console.log('USER', user);
  console.log('USER CHECK user.first_connection', user.first_connection);
  console.log('USER CHECK', user.onboarding_completed);

  // if is first login, redirect to onboarding page
  if (user.first_connection || !user.onboarding_completed) {
    console.log('YO');
    if (!user.type) {
      return redirect("/onboarding");
    }

    if (user.type === UserTypes.OWNER) {
      console.log('YA');
      return redirect('/onboarding/owner');
    } else if (user.type === UserTypes.TENANT) {
      console.log('YI');
      return redirect('/onboarding/tenant');
    }
  }

  console.log('YU');
  // else let the user through
  return <div className="user-layout">{children}</div>;
}
