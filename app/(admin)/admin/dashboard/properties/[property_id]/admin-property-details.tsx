"use client";

import { useState, useEffect } from "react";
import { toast } from "react-hot-toast";
import Link from "next/link";

import { ChevronRightIcon } from "@heroicons/react/20/solid";
import { Cog6ToothIcon, PencilSquareIcon, TrashIcon, ArchiveBoxIcon } from "@heroicons/react/24/outline";

import { deleteProperties } from "@/services/client/PropertiesService";
import { Modal } from "@/components/UI/Modal/Modal";
import { UpdatePropertyForm } from "@/components/Properties/UpdatePropertyForm";
import { Tabs } from "@/components/UI/Tabs";
import { AdminPropertyGeneral } from "@/app/(admin)/components/admin-properties/admin-property-general";
import { AdminPropertyFinances } from "@/app/(admin)/components/admin-properties/admin-property-finance";
import { AdminPropertyDocuments } from "@/app/(admin)/components/admin-properties/admin-property-documents";
import { AdminSupportingDocuments } from "@/app/(admin)/components/admin-properties/admin-supporting-documents";
import { AdminPropertyWebpage } from "@/app/(admin)/components/admin-properties/admin-property-webpage";

export const AdminPropertyDetails = ({
  propertyId,
  session,
  property,
  validatedApplication,
  mandate,
  profile,
  signatories,
  payments,
}) => {
  const [showUpdatePropertyModal, setShowUpdatePropertyModal] = useState(false);
  // const [property, fetchPropertyById, userProperties] = usePropertiesStore((state) => [
  //   state.property,
  //   state.fetchPropertyById,
  //   state.userProperties,
  // ]);

  useEffect(() => {
    if (!session?.user?.id || !propertyId) {
      return;
    }

    // initialLoad();
  }, [session, propertyId]);

  useEffect(() => {
    async function initialLoad() {
      // await fetchPropertyById({ propertyId: Number(propertyId) });

      const queryParams = `propertyId=21`;

      const res = await fetch(`/api/admin/get-property?${queryParams}`, {
        method: "GET",
      });
      if (!res.ok) {
        console.log("Error fetching property", { res });
        throw Error(res.statusText);
      }

      const property = await res.json();

      console.log("property", property);
    }

    initialLoad();
  }, []);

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

  function displayNumberOfRooms() {
    return property.number_of_rooms === 1 ? "Studio" : `T${property?.number_of_rooms}`;
  }

  const tabsData = [
    {
      label: "Général",
      content: (
        <AdminPropertyGeneral
          propertyId={propertyId}
          property={property}
          validatedApplication={validatedApplication}
          mandate={mandate}
          profile={profile}
          signatories={signatories}
        />
      ),
    },
    {
      label: "Justificatifs",
      content: <AdminSupportingDocuments propertyId={propertyId} session={session} property={property} />,
    },
    {
      label: "Page internet",
      content: <AdminPropertyWebpage propertyId={propertyId} property={property} />,
    },
    {
      label: "Finances",
      content: (
        <AdminPropertyFinances
          session={session}
          profile={profile}
          property={property}
          payments={payments}
          validatedApplication={validatedApplication}
          mandate={mandate}
        />
      ),
    },
    {
      label: "Documents",
      content: <AdminPropertyDocuments session={session} property={property} />,
    },
  ];

  return (
    <div className="m-4">
      <header className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-3">
        <h2 className="text-2xl md:text-4xl">Détails de la propriété</h2>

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

      <div className="pt-4">
        <Tabs tabsData={tabsData} />
      </div>
    </div>
  );
};
