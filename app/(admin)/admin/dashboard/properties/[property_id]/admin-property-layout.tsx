"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { toast } from "react-hot-toast";

import { ChevronRightIcon } from "@heroicons/react/20/solid";
import { ArchiveBoxIcon, Cog6ToothIcon } from "@heroicons/react/24/outline";

import { classNames } from "@/lib/classNames";
import { deleteProperties } from "@/services/client/properties-service";

export const AdminPropertyLayout = ({ children, property }) => {
  const pathname = usePathname();
  // const numberOfProperties = properties?.length;

  function displayNumberOfRooms() {
    return property?.number_of_rooms > 1 ? `T${property?.number_of_rooms}` : `Studio`;
  }

  async function handleDeleteProperty() {
    const response = confirm("Êtes-vous sûr de vouloir supprimer ce bien ?");

    if (!response) {
      return;
    }

    // temp-error-type-fix?
    if (!property) return;
    try {
      await deleteProperties({ propertyId: property.property_id });
      toast.success("Le bien a bien été supprimé");
    } catch (error) {
      console.error(error);
      toast.error("Une erreur est survenue lors de la suppression du bien");
    }
  }

  return (
    <div className="m-4">
      <header className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-3">
        <h2 className="text-2xl md:text-3xl">Détails de la propriété</h2>

        <div className="flex items-center gap-8">
          <button
            onClick={() => handleDeleteProperty()}
            className="flex items-center gap-2 font-semibold hover:text-red-500 border border-red-500 px-3 py-2"
          >
            <ArchiveBoxIcon className="w-7" />
            <p className="">Archiver la propriété</p>
          </button>
        </div>
      </header>

      <div className="flex flex-col md:flex-row justify-between items-center">
        <div>
          <div className="flex flex-wrap items-center py-3">
            <Link href="/admin/dashboard/properties">
              <p className="text-md sm:text-2xl text-[#24b47e] underline">Toutes les propriétés</p>
            </Link>
            <ChevronRightIcon className="w-7 h-7 text-[#24b47e]" />

            <h2 className="text-md sm:text-2xl text-greenDK">{property?.address}</h2>
          </div>
          <h3 className="tex-md sm:text-xl">
            {property?.surface} m² - {displayNumberOfRooms()} - {property?.furnished ? "Meublé" : "Non meublé"} - {property?.rent}
            € / mois
          </h3>
        </div>
      </div>

      <div className="py-4">
        <div className="flex border-b">
          <Link
            href={`/admin/dashboard/properties/${property?.property_id}`}
            className={classNames(
              "text-sm sm:text-lg py-2 px-2 sm:px-4 border-b transition-colors duration-300",
              pathname === `/admin/dashboard/properties/${property.property_id}`
                ? "border-greenDK text-greenDK"
                : "border-transparent hover:border-gray-200"
            )}
          >
            Général
          </Link>
          <Link
            href={`/admin/dashboard/properties/${property.property_id}/supporting-documents`}
            className={classNames(
              "text-sm sm:text-lg py-2 px-2 sm:px-4 border-b transition-colors duration-300",
              pathname === `/admin/dashboard/properties/${property.property_id}/supporting-documents`
                ? "border-greenDK text-greenDK"
                : "border-transparent hover:border-gray-200"
            )}
          >
            Justificatifs
          </Link>
          <Link
            href={`/admin/dashboard/properties/${property.property_id}/webpage`}
            className={classNames(
              "text-sm sm:text-lg py-2 px-2 sm:px-4 border-b transition-colors duration-300",
              pathname === `/admin/dashboard/properties/${property.property_id}/webpage`
                ? "border-greenDK text-greenDK"
                : "border-transparent hover:border-gray-200"
            )}
          >
            Page internet
          </Link>
          <Link
            href={`/admin/dashboard/properties/${property.property_id}/finances`}
            className={classNames(
              "text-sm sm:text-lg py-2 px-2 sm:px-4 border-b transition-colors duration-300",
              pathname === `/admin/dashboard/properties/${property.property_id}/finances`
                ? "border-greenDK text-greenDK"
                : "border-transparent hover:border-gray-200"
            )}
          >
            Finances
          </Link>
          <Link
            href={`/admin/dashboard/properties/${property.property_id}/documents`}
            className={classNames(
              "text-sm sm:text-lg py-2 px-2 sm:px-4 border-b transition-colors duration-300",
              pathname === `/admin/dashboard/properties/${property.property_id}/documents`
                ? "border-greenDK text-greenDK"
                : "border-transparent hover:border-gray-200"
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
