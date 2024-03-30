import { getSession } from "@/services/server/auth-service";
import { CreatePropertyLayout } from "./create-property-layout";
import { getProfileByUserId } from "@/services/server/profile-service";

export default async function Layout({ children }: { children: React.ReactNode }) {
  const session = await getSession();

  const profile = await getProfileByUserId({ userId: session.user.id });

  return <CreatePropertyLayout profile={profile}>{children}</CreatePropertyLayout>;
}
