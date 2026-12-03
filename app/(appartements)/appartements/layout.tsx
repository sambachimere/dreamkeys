import { getSession } from "@/services/server/auth-service";
import { AppartmentsLayout } from "./appartments-layout";
import { getProfileByUserId } from "@/services/server/profile-service";

export default async function AppartmentLayout({ children }: { children: React.ReactNode }) {
  const session = await getSession();
  const userProfile = session?.user?.id ? await getProfileByUserId({ userId: session.user.id }) : null;

  return (
    <div>
      <AppartmentsLayout userProfile={userProfile}>{children}</AppartmentsLayout>
    </div>
  );
}
