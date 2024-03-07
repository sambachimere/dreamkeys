import { getSession } from '@/services/server/auth-service';
import { getCurrentProfile } from '@/services/server/profile-service';
import { getFeaturedProperties } from '@/services/server/properties-service';

import { HomePage } from './home-page';

export default async function Page() {
  const session = await getSession();
  const userProfile = await getCurrentProfile({ userId: session?.user?.id });
  const featuredProperties = await getFeaturedProperties();

  return (
    <HomePage
      userProfile={userProfile}
      featuredProperties={featuredProperties}
    />
  );
}
