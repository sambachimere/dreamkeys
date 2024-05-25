"use client";

import Link from "next/link";
import { ChevronRightIcon } from "@heroicons/react/20/solid";
import { Cog6ToothIcon } from "@heroicons/react/24/outline";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

export const PropertyLayout = ({ children, properties, property }) => {
  const pathname = usePathname();
  const numberOfProperties = properties?.length;

  function displayNumberOfRooms() {
    return property?.number_of_rooms > 1 ? `T${property?.number_of_rooms}` : `Studio`;
  }

  return (
    <div className="w-full p-4 text-blackDK">
      <div className="flex w-full flex-col justify-between md:flex-row md:items-center">
        <div className="flex flex-col gap-4">
          <h2 className="text-base sm:text-lg md:text-xl">Détails de ma propriété</h2>
          <div className="flex flex-wrap items-center ">
            {numberOfProperties > 1 && (
              <>
                <Link href="/user/owner/properties">
                  <p className="text-base font-semibold hover:underline sm:text-lg md:text-xl lg:text-2xl">
                    Tous mes biens
                  </p>
                </Link>
                <ChevronRightIcon className="h-7 w-7" />
              </>
            )}
            <h2 className="text-base font-semibold sm:text-lg md:text-xl lg:text-2xl">{property?.address}</h2>
          </div>
          <h3 className="text-base sm:text-lg md:text-xl lg:text-2xl">
            {property?.surface} m² - {displayNumberOfRooms()} - {property?.furnished ? "Meublé" : "Non meublé"} -{" "}
            {property?.rent}€ / mois
          </h3>
        </div>
        {/* {!property?.announcement_is_created && ( */}

        {!property?.published && (
          <div className="hidden w-60 flex-col items-center justify-center text-center text-grayDK md:flex">
            <Cog6ToothIcon className="h-9 w-9 shrink-0 text-grayDK" aria-hidden="true" />
            <h3 className="text-wrap text-lg">Annonce en cours de création par DreamKeys</h3>
          </div>
        )}
      </div>

      <div className="my-4 mt-8 flex border-b">
        <Link
          href={`/user/owner/properties/${property?.property_id}`}
          className={cn(
            "border-b px-2 py-2 text-sm font-medium transition-colors duration-300 sm:px-4 sm:text-base",
            pathname === `/user/owner/properties/${property.property_id}`
              ? "border-pinkDK text-pinkDK"
              : "border-transparent hover:border-gray-200",
          )}
        >
          Général
        </Link>
        <Link
          href={`/user/owner/properties/${property.property_id}/supporting-documents`}
          className={cn(
            "border-b px-2 py-2 text-sm font-medium transition-colors duration-300 sm:px-4 sm:text-base",
            pathname === `/user/owner/properties/${property.property_id}/supporting-documents`
              ? "border-pinkDK text-pinkDK"
              : "border-transparent hover:border-gray-200",
          )}
        >
          Justificatifs
        </Link>
        <Link
          href={`/user/owner/properties/${property.property_id}/finances`}
          className={cn(
            "border-b px-2 py-2 text-sm font-medium transition-colors duration-300 sm:px-4 sm:text-base",
            pathname === `/user/owner/properties/${property.property_id}/finances`
              ? "border-pinkDK text-pinkDK"
              : "border-transparent hover:border-gray-200",
          )}
        >
          Finances
        </Link>
        <Link
          href={`/user/owner/properties/${property.property_id}/documents`}
          className={cn(
            "border-b px-2 py-2 text-sm font-medium transition-colors duration-300 sm:px-4 sm:text-base",
            pathname === `/user/owner/properties/${property.property_id}/documents`
              ? "border-pinkDK text-pinkDK"
              : "border-transparent hover:border-gray-200",
          )}
        >
          Documents
        </Link>
      </div>

      {children}
    </div>
  );
};
