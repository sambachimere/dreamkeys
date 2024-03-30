import { getSession } from '@/services/server/auth-service';
import { getProfileByUserId } from '@/services/server/profile-service';
import { getFeaturedProperties } from '@/services/server/properties-service';

import { HomePage } from './home-page';

export default async function Page() {
  const session = await getSession();
  const [userProfile, featuredProperties] = await Promise.all([
    getProfileByUserId({ userId: session?.user?.id }),
    getFeaturedProperties(),
  ]);

  return (
    <HomePage
      userProfile={userProfile}
      featuredProperties={featuredProperties}
    />
  );
}
