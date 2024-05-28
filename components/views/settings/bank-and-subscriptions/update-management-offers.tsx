"use client";

import { useMemo, useState } from "react";
import { propertiesServiceClient } from "@/services/supabase/properties/properties-service-client";
import { PropertyMedia } from "@/types/database/Properties/property-medias/PropertyMedia";
import { MandatesWithAllRelations } from "@/services/supabase/mandates/mandates-service";
import { Modal } from "@/components/ui/custom/modals/modal";
import { XMarkIcon } from "@heroicons/react/24/solid";
import { Button } from "@/components/ui/button";
import { mandatesServiceClient } from "@/services/supabase/mandates/mandates-service-client";
import toast from "react-hot-toast";
import { ManagementOffers } from "@/types/database/mandates/management-offers";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { useTranslation } from "react-i18next";
import { cn } from "@/lib/utils";

const MANAGEMENT_OFFERS_RADIO_ITEMS: {
  id: ManagementOffers;
  title: string;
  label: string;
}[] = [
  {
    id: null,
    title: "_ManagementOffers_Title_NONE",
    label: "_ManagementOffers_NONE",
  },
  {
    id: "STANDARD",
    title: "_ManagementOffers_Title_STANDARD",
    label: "_ManagementOffers_STANDARD",
  },
  {
    id: "PREMIUM",
    title: "_ManagementOffers_Title_PREMIUM",
    label: "_ManagementOffers_PREMIUM",
  },
];

export type UpdateManagementOffersModalProps = {
  showModal: boolean;
  setShowModal: (value: boolean) => void;
  mandate: MandatesWithAllRelations;
};
export function UpdateManagementOffersModal({ showModal, setShowModal, mandate }: UpdateManagementOffersModalProps) {
  const { t } = useTranslation();

  const currentMandateManagementOfferIndex = useMemo(
    () => MANAGEMENT_OFFERS_RADIO_ITEMS.findIndex((i) => i.id === mandate.management_offer),
    [mandate.management_offer],
  );

  const [selectedManagementOffer, setSelectedManagementOffer] = useState<ManagementOffers>(mandate.management_offer);

  async function handleUpdateOffers() {
    console.log("Updating offers to", selectedManagementOffer);

    await mandatesServiceClient
      .updateMandateById({
        mandateId: mandate.id,
        mandate: {
          management_offer: selectedManagementOffer,
        },
      })
      .catch((error) => {
        console.error("Error updating IBAN", error);
        toast.error("Erreur lors de la mise à jour de votre offre de gestion locative");
        throw error;
      });

    toast.success("Votre offre de gestion locative a bien été mis à jour");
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
            <p className="font-semibold">Votre offre de gestion locative :</p>
          </div>

          <RadioGroup
            defaultValue={mandate.management_offer}
            onValueChange={(e: ManagementOffers) => setSelectedManagementOffer(e)}
          >
            {MANAGEMENT_OFFERS_RADIO_ITEMS.map((item, index) => {
              const _item_id = `management-offers-radio-item-${item.id}`;
              const _isSelected = selectedManagementOffer === item.id;

              return (
                <div
                  key={_item_id}
                  className={cn("group flex items-center gap-4 border-b py-2", _isSelected ? "" : "text-gray-400")}
                  aria-checked={_isSelected}
                >
                  <RadioGroupItem value={item.id} id={_item_id} disabled={index < currentMandateManagementOfferIndex} />
                  <Label htmlFor={_item_id} className="flex cursor-pointer flex-col gap-2">
                    <p
                      className={cn(
                        "w-fit border px-2 py-1",
                        _isSelected ? "border-pinkDK text-pinkDK" : "border-gray-300",
                      )}
                    >
                      {t(item.title)}
                    </p>
                    <p className="text-sm">{t(item.label)}</p>
                  </Label>
                </div>
              );
            })}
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
