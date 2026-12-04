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

import { formatCurrency, formatSurface } from "@/lib/formatters";

export type MandateDetailsProps = {
  mandate: MandatesWithAllRelations;
};
export function MandateDetails({ mandate }: MandateDetailsProps) {
  const property = mandate?.properties;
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
    <div className="mandate-details overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-surface">
      <header className="border-b border-slate-100 bg-slate-50/70 px-5 py-3.5">
        <p className="text-base font-semibold text-darkBlueDK tabular-nums">
          Mandat n°<span className="text-pinkDK">{mandate.id}</span>
        </p>
      </header>

      <div className="flex items-center gap-4 border-b border-slate-100 px-5 py-4">
        {property?.property_photos?.length > 0 ? (
          <img
            src={propertiesServiceClient.getPropertyMediaSrc(property.property_photos[0] as PropertyMedia)}
            alt={property?.address || "Bien sous mandat"}
            className="aspect-square h-20 w-20 min-w-20 rounded-xl object-cover"
          />
        ) : (
          <Image
            src={ProprietyCreationInProgress}
            alt="Logement en cours de création"
            className="h-20 w-20 min-w-20 rounded-xl object-contain"
          />
        )}

        <div className="flex flex-col gap-1">
          <p className="font-semibold text-darkBlueDK">{property?.address || "Adresse en cours de renseignement"}</p>
          <p className="text-sm text-slate-600 tabular-nums">
            {formatSurface(property?.surface)} <span className="mx-1 text-slate-300">·</span>{" "}
            {formatCurrency(property?.rent)}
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
