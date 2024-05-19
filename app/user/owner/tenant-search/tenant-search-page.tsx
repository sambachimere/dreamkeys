"use client";

import Link from "next/link";
import { AvatarItem } from "@/components/ui/custom/avatar-item";
import { TenantSearchPropertyCard } from "@/components/views/tenant-search/tenant-search-property-card";
import { getApplicationsStatusesCountMap } from "@/lib/applications/applications-utils";
import { Profiles } from "@/services/client/profile-service";
import { PropertiesWithAllRelations } from "@/services/client/properties-service";

export type TenantSearchPageProps = {
  profile: Profiles["Row"];
  properties: PropertiesWithAllRelations[];
};
export function TenantSearchPage({ profile, properties }: TenantSearchPageProps) {
  return (
    <div className="tenant-search-page text-blackDK">
      {/* TODO */}
      {/* <div className="space-y-5 bg-[#EEFFF4] p-5 lg:p-10">
        <h1 className="border-b-2 border-blackDK pb-5 text-center text-2xl font-semibold sm:text-3xl md:w-fit md:text-4xl">
          Bonne nouvelle {profile.first_name}
        </h1>
        <div className="flex flex-col items-center justify-between gap-5 md:flex-row">
          <div className="flex h-full items-start gap-4">
            <div className="mt-1 h-4 w-4 rounded-full bg-[#FFCF00]" />
            <div className="space-y-2">
              <p className="text-sm font-semibold sm:text-base">183 Personnes ont déposé leur dossier locatif</p>
              <div className="-gap-2 flex items-center">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-blackDK bg-[#FA8388]">
                  <span className="text-md font-medium leading-none text-white">WL</span>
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
            href="#"
            className="inline-block rounded-full bg-[#21B86E] px-6 py-2 text-lg font-semibold text-white lg:text-xl"
          >
            Sélectionner le locataire
          </Link>
        </div>
      </div> */}

      <div className="p-5 lg:p-10">
        <header className="">
          <h2 className="text-2xl font-semibold sm:text-3xl md:text-4xl">Recherche de locataire</h2>
        </header>

        <div className="flex flex-col gap-4 py-8">
          {properties.length === 0 ? (
            <div className="mb-8 rounded-md border-l-8 border-pinkDK p-4 shadow-shadowDK">
              <h2 className="text-md font-semibold">Aucunes candidatures en cours.</h2>
            </div>
          ) : (
            properties
              .filter((property) => {
                const statusCountMap = getApplicationsStatusesCountMap(property.applications);

                return (
                  property.applications.length > 0 &&
                  (statusCountMap.PENDING > 0 || statusCountMap.VALIDATED > 0 || statusCountMap.CONFIRMED > 0)
                );
              })
              .map((property) => <TenantSearchPropertyCard key={property.property_id} property={property} />)
          )}
        </div>
      </div>
    </div>
  );
}
