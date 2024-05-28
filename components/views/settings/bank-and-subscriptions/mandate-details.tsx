"use client";

import Image from "next/image";
import { useState } from "react";
import { propertiesServiceClient } from "@/services/supabase/properties/properties-service-client";
import { PropertyMedia } from "@/types/database/Properties/property-medias/PropertyMedia";
import { useTranslation } from "react-i18next";
import { MandatesWithAllRelations } from "@/services/supabase/mandates/mandates-service";
import ProprietyCreationInProgress from "@/public/images/propriety-creation-in-progress.png";
import { UpdateIBANModal } from "@/components/views/settings/bank-and-subscriptions/update-iban-modal";
import { UpdateRentalOffersModal } from "@/components/views/settings/bank-and-subscriptions/update-rental-offers";
import { UpdateManagementOffersModal } from "@/components/views/settings/bank-and-subscriptions/update-management-offers";
import { UpdateInsuranceModal } from "@/components/views/settings/bank-and-subscriptions/update-insurance-modal";

export type MandateDetailsProps = {
  mandate: MandatesWithAllRelations;
};
export function MandateDetails({ mandate }: MandateDetailsProps) {
  const property = mandate.properties;
  const { t } = useTranslation();

  const [showUpdateIbanModal, setShowUpdateIbanModal] = useState(false);
  const [showUpdateRentalOffersModal, setShowUpdateRentalOffersModal] = useState(false);
  const [showUpdateManagementOffersModal, setShowUpdateManagementOffersModal] = useState(false);
  const [showUpdateInsuranceModal, setShowUpdateInsuranceModal] = useState(false);

  function handleShowUpdateIbanModal() {
    setShowUpdateIbanModal(true);
  }

  function handleShowRentalOffersModal() {
    setShowUpdateRentalOffersModal(true);
  }

  function handleShowManagementOffersModal() {
    setShowUpdateManagementOffersModal(true);
  }

  function handleShowInsuranceModal() {
    setShowUpdateInsuranceModal(true);
  }

  return (
    <div className="mandate-details overflow-hidden rounded-xl border">
      <header className="border-b bg-cardLightGrayDK p-3 px-4">
        <p className="text-lg font-semibold">
          Mandat n°<span className="text-pinkDK">{mandate.id}</span>
        </p>
      </header>

      <div className="flex gap-4 border-b p-3 px-4">
        {property.property_photos?.length > 0 ? (
          <img
            src={propertiesServiceClient.getPropertyMediaSrc(property.property_photos?.[0] as PropertyMedia)}
            alt={property.address}
            className="aspect-square h-24 w-24 min-w-24 rounded-md object-cover"
          />
        ) : (
          <Image
            src={ProprietyCreationInProgress}
            alt="Image logement en cours de création"
            className="h-24 w-24 min-w-24 object-contain"
          />
        )}

        <div className="flex flex-col">
          <p className="font-semibold">{property.address}</p>
          <p>
            {property.surface}m² <span className="font-bold">-</span> {property.rent}€
          </p>
        </div>
      </div>

      <div className="iban flex items-center justify-between border-b p-3 px-4">
        <div className="w-full">
          <p className="font-semibold">IBAN</p>
          {mandate.iban ? (
            <p>{mandate.iban}</p>
          ) : (
            <p className="italic text-pinkDK">{"Aucun IBAN renseigné pour le moment"}</p>
          )}
        </div>

        <button
          onClick={handleShowUpdateIbanModal}
          className="px-4 text-sm underline underline-offset-2 hover:text-pinkDK"
        >
          Modifier
        </button>
      </div>

      <div className="iban flex items-center justify-between border-b p-3 px-4">
        <div className="w-full">
          <p className="font-semibold">Recherche de locataire</p>
          <p>{t(`_RentalOffers_${mandate.rental_offer || "NA"}`)}</p>
        </div>

        <button
          onClick={handleShowRentalOffersModal}
          className="px-4 text-sm underline underline-offset-2 hover:text-pinkDK"
        >
          Modifier
        </button>
      </div>

      <div className="iban flex items-center justify-between border-b p-3 px-4">
        <div className="w-full">
          <p className="font-semibold">Gestion locative</p>
          <p>{t(`_ManagementOffers_${mandate.management_offer || "NA"}`)}</p>
        </div>

        <button
          onClick={handleShowManagementOffersModal}
          className="px-4 text-sm underline underline-offset-2 hover:text-pinkDK"
        >
          Modifier
        </button>
      </div>

      <div className="iban flex items-center justify-between p-3 px-4">
        <div className="w-full">
          <p className="font-semibold">Assurance loyers impayés</p>
          <p>{mandate.has_insurance ? "Mandat assuré" : "Mandat non assuré"}</p>
        </div>

        <button
          onClick={handleShowInsuranceModal}
          className="px-4 text-sm underline underline-offset-2 hover:text-pinkDK"
        >
          Modifier
        </button>
      </div>

      <UpdateIBANModal showModal={showUpdateIbanModal} setShowModal={setShowUpdateIbanModal} mandate={mandate} />
      <UpdateRentalOffersModal
        showModal={showUpdateRentalOffersModal}
        setShowModal={setShowUpdateRentalOffersModal}
        mandate={mandate}
      />
      <UpdateManagementOffersModal
        showModal={showUpdateManagementOffersModal}
        setShowModal={setShowUpdateManagementOffersModal}
        mandate={mandate}
      />
      <UpdateInsuranceModal
        showModal={showUpdateInsuranceModal}
        setShowModal={setShowUpdateInsuranceModal}
        mandate={mandate}
      />
    </div>
  );
}
