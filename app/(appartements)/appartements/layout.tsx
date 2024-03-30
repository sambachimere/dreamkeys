import { getSession } from "@/services/server/auth-service";
import { AppartmentsLayout } from "./appartments-layout";
import { getProfileByUserId } from "@/services/client/profile-service";

export default async function AppartmentLayout({ children }: { children: React.ReactNode }) {
  const session = await getSession();
  // console.log("AppartmentLayout -> session", session);

  const userProfile = await getProfileByUserId({ userId: session?.user?.id });
  // console.log("AppartmentLayout -> userProfile", userProfile);

  return (
    <div>
      <link rel="stylesheet" href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css" />

      <AppartmentsLayout children={children} userProfile={userProfile} />
    </div>
  );
}
