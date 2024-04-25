"use client";

import Link from "next/link";
import { ChevronRightIcon } from "@heroicons/react/20/solid";
import { Cog6ToothIcon } from "@heroicons/react/24/outline";
import { usePathname } from "next/navigation";
import { classNames } from "@/lib/classNames";

export const PropertyLayout = ({ children, properties, property }) => {
  const pathname = usePathname();
  const numberOfProperties = properties?.length;

  function displayNumberOfRooms() {
    return property?.number_of_rooms > 1 ? `T${property?.number_of_rooms}` : `Studio`;
  }

  return (
    <div className="m-4 text-blackDK">
      <div>
        <div className="flex flex-col justify-between md:flex-row md:items-center">
          <div className="flex flex-col gap-2">
            <h2 className="text-2xl font-semibold md:text-3xl">Détails de ma propriété</h2>
            <div className="flex flex-wrap items-center">
              {numberOfProperties > 1 && (
                <>
                  <Link href="/user/owner/properties">
                    <p className="text-md text-[#24b47e] underline sm:text-2xl">Tous mes biens</p>
                  </Link>
                  <ChevronRightIcon className="h-7 w-7 text-[#24b47e]" />
                </>
              )}
              <h2 className="text-md text-greenDK sm:text-2xl">{property?.address}</h2>
            </div>
            <h3 className="tex-md sm:text-2xl">
              {property?.surface} m² - {displayNumberOfRooms()} - {property?.furnished ? "Meublé" : "Non meublé"} -{" "}
              {property?.rent}€ / mois
            </h3>
          </div>
          {/* {!property?.announcement_is_created && ( */}
          {!property?.published && (
            <div className="hidden md:block">
              <div className="flex w-52 flex-col items-center text-center text-grayDK">
                <Cog6ToothIcon className="h-9 w-9 shrink-0 text-grayDK" aria-hidden="true" />
                <h3 className="text-lg">Annonce en cours de création par DreamKeys</h3>
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="py-4">
        <div className="flex border-b">
          <Link
            href={`/user/owner/properties/${property?.property_id}`}
            className={classNames(
              "border-b px-2 py-2 text-sm transition-colors duration-300 sm:px-4 sm:text-lg",
              pathname === `/user/owner/properties/${property.property_id}`
                ? "border-greenDK text-greenDK"
                : "border-transparent hover:border-gray-200",
            )}
          >
            Général
          </Link>
          <Link
            href={`/user/owner/properties/${property.property_id}/supporting-documents`}
            className={classNames(
              "border-b px-2 py-2 text-sm transition-colors duration-300 sm:px-4 sm:text-lg",
              pathname === `/user/owner/properties/${property.property_id}/supporting-documents`
                ? "border-greenDK text-greenDK"
                : "border-transparent hover:border-gray-200",
            )}
          >
            Justificatifs
          </Link>
          <Link
            href={`/user/owner/properties/${property.property_id}/finances`}
            className={classNames(
              "border-b px-2 py-2 text-sm transition-colors duration-300 sm:px-4 sm:text-lg",
              pathname === `/user/owner/properties/${property.property_id}/finances`
                ? "border-greenDK text-greenDK"
                : "border-transparent hover:border-gray-200",
            )}
          >
            Finances
          </Link>
          <Link
            href={`/user/owner/properties/${property.property_id}/documents`}
            className={classNames(
              "border-b px-2 py-2 text-sm transition-colors duration-300 sm:px-4 sm:text-lg",
              pathname === `/user/owner/properties/${property.property_id}/documents`
                ? "border-greenDK text-greenDK"
                : "border-transparent hover:border-gray-200",
            )}
          >
            Documents
          </Link>
        </div>
      </div>
      {children}
    </div>
  );
};
