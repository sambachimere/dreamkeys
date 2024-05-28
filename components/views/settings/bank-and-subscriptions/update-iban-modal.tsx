"use client";

import { useState } from "react";
import { propertiesServiceClient } from "@/services/supabase/properties/properties-service-client";
import { PropertyMedia } from "@/types/database/Properties/property-medias/PropertyMedia";
import { MandatesWithAllRelations } from "@/services/supabase/mandates/mandates-service";
import { Modal } from "@/components/ui/custom/modals/modal";
import { XMarkIcon } from "@heroicons/react/24/solid";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { mandatesServiceClient } from "@/services/supabase/mandates/mandates-service-client";
import toast from "react-hot-toast";

export type UpdateIBANModalProps = {
  showModal: boolean;
  setShowModal: (value: boolean) => void;
  mandate: MandatesWithAllRelations;
};
export function UpdateIBANModal({ showModal, setShowModal, mandate }: UpdateIBANModalProps) {
  const [iban, setIban] = useState(mandate.iban || "");

  async function handleUpdateIBAN() {
    console.log("Updating IBAN to", iban);

    await mandatesServiceClient
      .updateMandateById({
        mandateId: mandate.id,
        mandate: {
          iban: iban,
        },
      })
      .catch((error) => {
        console.error("Error updating IBAN", error);
        toast.error("Erreur lors de la mise à jour de votre IBAN");
        throw error;
      });

    toast.success("Votre IBAN a bien été mis à jour");
    setShowModal(false);
    window.location.reload();
  }

  return (
    <Modal showModal={showModal} setShowModal={setShowModal}>
      <div className="flex min-w-[50vw] flex-col items-center justify-start gap-4 rounded-xl bg-white p-5">
        <header className="relative flex w-full items-center justify-center">
          <p className="text-lg font-semibold">
            Mandat n°<span className="text-pinkDK">{mandate.id}</span>
          </p>

          <button className="group absolute right-1 top-1 p-1" onClick={() => setShowModal(false)}>
            <XMarkIcon className="h-4 w-4 text-gray-400 group-hover:text-pinkDK" />
          </button>
        </header>

        <div className="flex w-full flex-col gap-2">
          <p className="font-semibold">Détails du mandat</p>

          <div className="flex gap-4 border-b pb-4">
            <img
              src={propertiesServiceClient.getPropertyMediaSrc(
                mandate.properties.property_photos?.[0] as PropertyMedia,
              )}
              alt={mandate.properties.address}
              className="aspect-square h-24 w-24 min-w-24 rounded-md object-cover"
            />

            <div className="flex flex-col justify-center">
              <p className="font-semibold">{mandate.properties.address}</p>
              <p>
                {mandate.properties.surface}m² <span className="font-bold">-</span> {mandate.properties.rent}€
              </p>
            </div>
          </div>
        </div>

        <div className="flex w-full flex-col gap-4">
          <div className="flex flex-col gap-2">
            <p className="text-sm">Votre IBAN actuel est le suivant :</p>
            <p className="font-semibold text-gray-600">{mandate.iban || "Aucun IBAN pour le moment"}</p>
          </div>

          <div className="flex flex-col gap-2">
            <p className="text-sm">Modifier mon IBAN</p>
            <Input
              type="text"
              placeholder="Saisissez votre IBAN"
              className="w-full rounded-md border border-black p-2"
              value={iban}
              onChange={(e) => setIban(e.target.value)}
            />
          </div>
        </div>

        <footer className="flex w-full items-end justify-end">
          <Button className="w-full sm:w-fit" onClick={handleUpdateIBAN}>
            Enregistrer les modifications
          </Button>
        </footer>
      </div>
    </Modal>
  );
}
