"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";

import { PlusIcon } from "@heroicons/react/24/outline";
import { PlusCircleIcon } from "@heroicons/react/24/solid";

import { PropertyCard } from "@/components/views/properties/property-card";
import { usePropertiesStore } from "@/stores/PropertiesStore";

import PinkKey from "@/public/icons/pink-key.png";
import { OwnerFooterNavigation } from "@/components/views/owner/owner-footer-navigation";
import { Session } from "@supabase/supabase-js";
import { Profiles } from "@/services/client/profile-service";
import { PropertiesWithAllRelations } from "@/services/client/properties-service";

export type PropertiesPageProps = {
  session: Session;
  profile: Profiles["Row"];
  userProperties: PropertiesWithAllRelations[];
};
export const PropertiesPage = ({ session, profile, userProperties }: PropertiesPageProps) => {
  const [fetchUserProperties, isUserPropertiesLoading] = usePropertiesStore((state) => [
    state.fetchUserProperties,
    state.isUserPropertiesLoading,
  ]);
  const [openCreatePropertyModal, setOpenCreatePropertyModal] = useState(false);
  const [status, setStatus] = useState([
    {
      id: "toComplete",
      name: "À compléter",
      checked: false,
    },
  ]);
  const [displayStatus, setDisplayStatus] = useState(false);

  function handleStatusChange(e) {
    setStatus((prev) => {
      return prev.map((s) => {
        if (e.target.id === s.id) {
          return { ...s, checked: !s.checked };
        } else if (e.target.id === s.id) {
          return { ...s, checked: !s.checked };
        } else {
          return s;
        }
      });
    });
  }

  useEffect(() => {
    if (!session?.user?.id) {
      return;
    }

    retrieveUserProperties();
  }, [session]);

  // useEffect(() => {
  //   console.log("properties", userProperties);
  // }, [userProperties]);

  async function retrieveUserProperties() {
    if (!session?.user?.id) {
      console.warn("No active user");
      return;
    }

    fetchUserProperties({ userId: session?.user?.id });
  }

  return (
    <div className="p-5 text-blackDK lg:p-10">
      <header className="mb-8 flex items-center gap-2 font-semibold md:gap-4">
        <h2 className="text-2xl md:text-3xl lg:text-4xl">Information sur mes logements</h2>
        <Image src={PinkKey} alt="Clef rose icon" className="w-8" />
      </header>

      <div className="mb-6">
        <Link className="flex items-center gap-2" href={profile.current_create_property_page}>
          <PlusCircleIcon className="w-12 text-pinkDK" />
          <p className="text-left text-xl font-semibold">Confier un logement en location ou gestion à Dreamkeys</p>
        </Link>
      </div>

      <div className="grid w-full items-center gap-3 sm:grid-cols-2 sm:gap-8">
        {/* TODO: Search filter */}
        {/* <div className="flex items-center border border-gray-500 rounded-full overflow-hidden">
              <input
                className="w-full border-none outline-none focus:outline-none"
                type="text"
                placeholder="Rechercher par ID, adresse, surface, prix..."
              />
              <button className="p-2 h-full">
                <MagnifyingGlassIcon className="w-6" />
              </button>
            </div> */}

        {/* TODO: Filter by property status */}
        <div className="relative">
          {/* <button
                onClick={(e) => setDisplayStatus(!displayStatus)}
                className={`flex items-center py-2 px-4 border border-dashed border-grayDK rounded-full hover:bg-[#f0faf8] hover:text-greenDK hover:border-greenDK transition duration-300 ease-in-out ${
                  displayStatus ? "bg-[#f0faf8] text-greenDK border-greenDK" : ""
                }`}
              >
                Statut
                {displayStatus ? (
                  <ChevronUpIcon className="ml-1 h-5 w-5" aria-hidden="true" />
                ) : (
                  <ChevronDownIcon className="ml-1 h-5 w-5" aria-hidden="true" />
                )}
              </button> */}
          {displayStatus && (
            <div className="absolute space-y-2 rounded-[8px] bg-white p-4 shadow-shadowDK ">
              {status.map((flat) => (
                <div className="flex items-center space-x-2" key={flat.id}>
                  <input
                    id={flat.id}
                    type="checkbox"
                    checked={flat.checked}
                    onChange={(e) => handleStatusChange(e)}
                    style={{ appearance: "none" }}
                    className="cursor-pointer border-2 border-greenDK p-1 text-greenDK outline-none"
                  />
                  <label htmlFor={flat.id}>{flat.name}</label>
                </div>
              ))}
            </div>
          )}
        </div>
        {/* Filter */}
        {/* <div className="flex items-center gap-2">
            <label>Filtrer</label> */}

        {/* TODO implement filter & remake custom div based generic select component for better styling control */}
        {/* <select className="border-none outline-none focus:outline-none cursor-pointer text-greenDK [&>*]:text-black [&>*]:p-4">
              <option value="all-user-properties">Tous mes biens</option>
              <option value="all-user-properties">Tous mes biens</option>
              <option value="all-user-properties">Tous mes biens</option>
              <option value="all-user-properties">Tous mes biens</option>
            </select>
          </div> */}
      </div>

      {/* Properties list */}
      <div className="flex flex-col gap-4 py-8">
        {userProperties?.map((property) => (
          <PropertyCard key={property.property_id} property={property} profile={profile} />
        ))}
      </div>

      <div className="border-t py-10">
        <OwnerFooterNavigation />
      </div>
    </div>
  );
};
