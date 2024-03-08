import { getSession } from '@/services/server/auth-service';
import {
  getOwnerPropertiesWithApplications,
  getOwnerPropertiesWithApplicationsSummaries,
} from '@/services/server/application-service';
import { OwnerTenantSearchPropertyCardLegacy } from './owner-tenant-search-property-card-legacy';
import { getCurrentProfile } from '@/services/server/profile-service';

import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import Link from 'next/link';
import { OwnerTenantSearchPropertyCard } from './owner-tenant-search-property-card';
import { OwnerFooterNavigation } from '@/components/views/owner/owner-footer-navigation';

export default async function Page() {
  const session = await getSession();

  const profile = await getCurrentProfile({ userId: session.user.id });

  // const propertiesWithApplications = await getOwnerPropertiesWithApplications({ ownerId: session.user.id });
  // console.log("propertiesWithApplications", propertiesWithApplications);
  const propertiesWithApplicationsSummaries =
    await getOwnerPropertiesWithApplicationsSummaries({
      ownerId: session.user.id,
    });
  // console.log("propertiesWithApplicationsSummaries", propertiesWithApplicationsSummaries);

  return (
    <div className="text-blackDK">
      <div className="space-y-5 bg-[#EEFFF4] p-5 lg:p-10">
        <h1 className="border-blackDK border-b-2 pb-5 text-center text-2xl font-semibold sm:text-3xl md:w-fit md:text-4xl">
          Bonne nouvelle {profile.first_name}
        </h1>
        <div className="flex flex-col items-center justify-between gap-5 md:flex-row">
          <div className="flex h-full items-start gap-4">
            <div className="mt-1 h-4 w-4 rounded-full bg-[#FFCF00]" />
            <div className="space-y-2">
              <p className="text-sm font-semibold sm:text-base">
                183 Personnes ont déposé leur dossier locatif
              </p>
              <div className="-gap-2 flex items-center">
                <span className="border-blackDK inline-flex h-10 w-10 items-center justify-center rounded-full border bg-[#FA8388]">
                  <span className="text-md font-medium leading-none text-white">
                    WL
                  </span>
                </span>
                <AvatarItem />
                <AvatarItem />
                <AvatarItem />
                <AvatarItem />
                <AvatarItem />
                <AvatarItem />
              </div>
            </div>
          </div>
          <Link
            href=""
            className="inline-block rounded-full bg-[#21B86E] px-4 py-2 text-lg font-semibold text-white lg:text-xl xl:text-2xl"
          >
            Sélectionner le locataire
          </Link>
        </div>
      </div>
      <div className="p-5 lg:p-10">
        <header className="">
          <h2 className="text-2xl font-semibold sm:text-3xl md:text-4xl">
            Recherche de locataire
          </h2>
        </header>

        {/* Properties list */}
        <div className="flex flex-col gap-4 py-8">
          {propertiesWithApplicationsSummaries.length === 0 ? (
            <div className="border-pinkDK shadow-shadowDK mb-8 rounded-md border-l-8 p-4">
              <h2 className="text-md font-semibold">
                Aucunes candidatures en cours.
              </h2>
            </div>
          ) : (
            propertiesWithApplicationsSummaries.map(
              (propertyWithApplication) => (
                <OwnerTenantSearchPropertyCard
                  property={propertyWithApplication}
                  key={propertyWithApplication.property_id}
                />
                // TODO: delete if not needed anymore
                // <OwnerTenantSearchPropertyCardLegacy key={propertyWithApplication.property_id} property={propertyWithApplication} />
              ),
            )
          )}
        </div>
        <div className="mt-10 border-t py-10">
          <OwnerFooterNavigation />
        </div>
      </div>
    </div>
  );
}

function AvatarItem() {
  return (
    <Avatar className="border-blackDK -ml-2 h-10 w-10 border">
      <AvatarImage src="https://github.com/shadcn.png" alt="@shadcn" />
      <AvatarFallback>WL</AvatarFallback>
    </Avatar>
  );
}
