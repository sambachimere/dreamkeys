"use client";

import { useState, useEffect } from "react";
import { toast } from "react-hot-toast";
import { deleteProperties } from "@/services/client/PropertiesService";
import { usePropertiesStore } from "@/stores/PropertiesStore";
import Link from "next/link";
import { ChevronRightIcon } from "@heroicons/react/20/solid";
import { Cog6ToothIcon, PencilSquareIcon, TrashIcon } from "@heroicons/react/24/outline";
import { Modal } from "@/components/UI/Modal/Modal";
import { UpdatePropertyForm } from "@/components/Properties/UpdatePropertyForm";
import { Tabs } from "@/components/UI/Tabs";
import { PropertyGeneral } from "@/components/Properties/PropertyGeneral";
import { PropertyFinances } from "@/components/Properties/PropertyFinance";
import { PropertyDocuments } from "@/components/Properties/PropertyDocuments";
import { SupportingDocuments } from "@/components/Properties/SupportingDocuments";

export const PropertyDetails = ({ propertyId, session, validatedApplication, allPaymentsByProperty }) => {
  const [selectedProperty, fetchUserPropertyById, userProperties] = usePropertiesStore((state) => [
    state.selectedProperty,
    state.fetchUserPropertyById,
    state.userProperties,
  ]);

  useEffect(() => {
    if (!session?.user?.id || !propertyId) {
      return;
    }

    initialLoad();
  }, [session, propertyId]);

  async function initialLoad() {
    await fetchUserPropertyById({ userId: session?.user?.id, propertyId: Number(propertyId) });
  }

  async function handleDeleteProperty() {
    const response = confirm("Êtes-vous sûr de vouloir supprimer ce bien ?");

    if (!response) {
      return;
    }

    // temp-error-type-fix?
    if (!selectedProperty) return;
    try {
      await deleteProperties({ propertyId: selectedProperty.property_id });
      toast.success("Le bien a bien été supprimé");
    } catch (error) {
      console.error(error);
      toast.error("Une erreur est survenue lors de la suppression du bien");
    }
  }

  function displayNumberOfRooms() {
    return selectedProperty?.number_of_rooms > 1 ? `T${selectedProperty?.number_of_rooms}` : `Studio`;
  }

  const tabsData = [
    {
      label: "Général",
      content: <PropertyGeneral propertyId={propertyId} validatedApplication={validatedApplication} />,
    },
    {
      label: "Justificatifs",
      content: <SupportingDocuments propertyId={propertyId} session={session} />,
    },
    {
      label: "Finances",
      content: <PropertyFinances session={session} allPaymentsByProperty={allPaymentsByProperty} />,
    },
    {
      label: "Documents",
      content: <PropertyDocuments session={session} />,
    },
  ];

  return (
    <div className="m-4">
      <header className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-3">
        <h2 className="text-2xl md:text-4xl">Détails de ma propriété</h2>
      </header>

      <div className="flex flex-col md:flex-row justify-between items-center">
        <div>
          <div className="flex flex-wrap items-center py-3">
            {userProperties?.length > 1 && (
              <>
                <Link href="/user/owner/properties">
                  <p className="text-md sm:text-2xl text-[#24b47e] underline">Tous mes biens</p>
                </Link>
                <ChevronRightIcon className="w-7 h-7 text-[#24b47e]" />
              </>
            )}
            <h2 className="text-md sm:text-2xl text-greenDK">{selectedProperty?.address}</h2>
          </div>
          <h3 className="tex-md sm:text-2xl">
            {selectedProperty?.surface} m² - {displayNumberOfRooms()} - {selectedProperty?.furnished ? "Meublé" : "Non meublé"} -{" "}
            {selectedProperty?.rent}€ / mois
          </h3>
        </div>
        {/* {!selectedProperty?.announcement_is_created && ( */}
        {!selectedProperty?.published && (
          <div className="hidden md:block">
            <div className="flex flex-col items-center text-grayDK w-52 text-center">
              <Cog6ToothIcon className="h-9 w-9 shrink-0 text-grayDK" aria-hidden="true" />
              <h3 className="text-lg">Annonce en cours de création par DreamKeys</h3>
            </div>
          </div>
        )}
      </div>

      <div className="pt-4">
        <Tabs tabsData={tabsData} />
      </div>
    </div>
  );
};
