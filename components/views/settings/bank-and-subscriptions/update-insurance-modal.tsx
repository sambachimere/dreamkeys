"use client";

import { useMemo, useState } from "react";
import { propertiesServiceClient } from "@/services/supabase/properties/properties-service-client";
import { PropertyMedia } from "@/types/database/Properties/property-medias/PropertyMedia";
import { MandatesWithAllRelations } from "@/services/supabase/mandates/mandates-service";
import { Modal } from "@/components/ui/custom/modals/modal";
import { XMarkIcon } from "@heroicons/react/24/solid";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { mandatesServiceClient } from "@/services/supabase/mandates/mandates-service-client";
import toast from "react-hot-toast";
import { ManagementOffers } from "@/types/database/mandates/management-offers";
import { RentalOffers } from "@/types/database/mandates/rental-offers";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { useTranslation } from "react-i18next";
import { cn } from "@/lib/utils";

export type UpdateInsuranceModalProps = {
  showModal: boolean;
  setShowModal: (value: boolean) => void;
  mandate: MandatesWithAllRelations;
};
export function UpdateInsuranceModal({ showModal, setShowModal, mandate }: UpdateInsuranceModalProps) {
  const { t } = useTranslation();

  const [hasInsurance, setHasInsurance] = useState(mandate.has_insurance || false);

  async function handleUpdateOffers() {
    console.log("Updating insurance to", hasInsurance);

    await mandatesServiceClient
      .updateMandateById({
        mandateId: mandate.id,
        mandate: {
          has_insurance: hasInsurance,
        },
      })
      .catch((error) => {
        console.error("Error updating IBAN", error);
        toast.error("Erreur lors de la mise à jour de votre souscription d'assurance");
        throw error;
      });

    toast.success("Votre souscription d'assurance a bien été mis à jour");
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

        <div className="flex w-full flex-col gap-4 border-b pb-4">
          <div className="flex flex-col gap-2">
            <p className="font-semibold">Couverture des loyer impayés :</p>
          </div>

          {/* Sorry for the slightly crazy code below 😂
           * but to explain it is a simple type casting trick needed because of the following constraints:
           * - mandate.has_insurance is a boolean
           * - but RadioGroup expects a string
           * - and onValueChange returns a string
           * so for 'defaultValue' we cast the boolean (true | false) to a number (0 | 1), then to a string ('0' | '1')
           * and for 'onValueChange' we cast the returned string ('0' | '1') to a number (0 | 1), then back to a boolean (false | true)
           * insuring type consistency between input and output of the RadioGroup without changing the mandate.has_insurance inherent type
           * - String(Number(Boolean(true | false))) === '1' | '0' <==> Boolean(Number(String('1' | '0'))) === true | false
           * - basic type casting trick, nothing fancy, just a bit verbose 😅
           */}
          <RadioGroup
            defaultValue={String(Number(mandate.has_insurance))}
            onValueChange={(e: "0" | "1") => setHasInsurance(Boolean(Number(e)))}
          >
            <div className={cn("group flex items-center gap-4 border-b py-2", hasInsurance ? "" : "text-gray-400")}>
              <RadioGroupItem value={"1"} id="has-insurance" />
              <Label htmlFor="has-insurance" className="flex cursor-pointer flex-col gap-2">
                <p
                  className={cn(
                    "w-fit border px-2 py-1",
                    hasInsurance ? "border-pinkDK text-pinkDK" : "border-gray-300",
                  )}
                >
                  {t("Assurer ce mandat")}
                </p>
                <p className="text-sm">Assurance loyer impayés 2.5% d'un mois de loyer</p>
              </Label>
            </div>

            <div className={cn("group flex items-center gap-4 border-b py-2", !hasInsurance ? "" : "text-gray-400")}>
              <RadioGroupItem value={"0"} id="has-no-insurance" />
              <Label htmlFor="has-no-insurance" className="flex cursor-pointer flex-col gap-2">
                <p
                  className={cn(
                    "w-fit border px-2 py-1",
                    !hasInsurance ? "border-pinkDK text-pinkDK" : "border-gray-300",
                  )}
                >
                  {t("Ne pas assurer ce mandat")}
                </p>
                <p className="text-sm">Aucune couverture contres les loyers impayés</p>
              </Label>
            </div>
          </RadioGroup>
        </div>

        <footer className="flex w-full items-end justify-end gap-2">
          <Button className="w-full sm:w-fit" onClick={() => setShowModal(false)}>
            Annuler
          </Button>
          <Button
            className="w-full bg-greenDK hover:bg-greenDK hover:bg-opacity-90 sm:w-fit"
            onClick={handleUpdateOffers}
          >
            Enregistrer les modifications
          </Button>
        </footer>
      </div>
    </Modal>
  );
}
