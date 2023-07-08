import { SelectableCard } from "@/components/UI/SelectableCard";
import {
  INTIAL_PROPERTY_MANAGEMENT_TRANSFER_FORM_DATA,
  PropertyManagementTransferForm,
  PropertyManagerTypes,
  SelectableCardData,
  propertyManagerTypesData,
} from "@/utils/PropertyManagementTransferUtils";
import { ChangeEvent, useEffect, useState } from "react";
import { Loader } from "@/components/UI/Loader/Loader";
import { useTranslation } from "react-i18next";
import { usePropertiesStore } from "@/stores/PropertiesStore";

export type PropertyManagerInfosFormProps = {
  children?: React.ReactNode;
};

export function PropertyManagerInfosForm({}: PropertyManagerInfosFormProps) {
  const { t } = useTranslation();
  const [propertyManagementTransferForm, setPropertyManagementTransferForm] = usePropertiesStore((state) => [
    state.propertyManagementTransferForm,
    state.setPropertyManagementTransferForm,
  ]);

  function handleSelectableCardClick(propertyManagerType: SelectableCardData<PropertyManagerTypes>) {
    setPropertyManagementTransferForm({
      ...propertyManagementTransferForm,
      property_manager_type: propertyManagerType.id,
    });
  }

  function isCurrentSelectableCard(selectableCardData: SelectableCardData<PropertyManagerTypes>) {
    return propertyManagementTransferForm.property_manager_type
      ? selectableCardData.id === propertyManagementTransferForm.property_manager_type
      : selectableCardData.selected;
  }

  function handleChange(e: ChangeEvent<HTMLInputElement>) {
    const { name, value } = e.target;

    setPropertyManagementTransferForm({
      ...propertyManagementTransferForm,
      [name]: value,
    });
  }

  if (!propertyManagementTransferForm) {
    return <Loader />;
  }

  return (
    <div>
      <div className="py-10 space-y-5">
        <div className="flex items-center gap-3 text-xl sm:text-2xl text-greenDK">
          <div className="border border-greenDK h-10 sm:h-14 w-10 sm:w-14 rounded-full flex items-center justify-center">
            <p>1</p>
          </div>
          <p>Gestion actuelle de votre bien</p>
        </div>
        <p className="font-semibold sm:leading-none">
          Pour le bien que vous souhaitez confier à DreamKeys, est-ce que vous le gérez vous-même ou est-ce que vous passez par
          une agence ?
        </p>
        <div className="grid sm:grid-cols-2 gap-5 sm:gap-10">
          {propertyManagerTypesData.map((propertyManagerType) => (
            <>
              <SelectableCard
                key={propertyManagerType.id}
                handleOnCardClick={() => handleSelectableCardClick(propertyManagerType)}
                name={t(`PropertyManagerTypes_${propertyManagerType.name}`)}
                selected={isCurrentSelectableCard(propertyManagerType)}
                SVGWidth={propertyManagerType.SVGWidth}
              >
                {propertyManagerType.selected ? propertyManagerType.selectedSVG : propertyManagerType.SVG}
              </SelectableCard>
            </>
          ))}
        </div>
      </div>

      {propertyManagementTransferForm.property_manager_type === PropertyManagerTypes.AGENCY && (
        <div className="pb-10">
          <div className="shadow-shadowDK rounded-[8px]">
            <div className="p-10 space-y-5">
              <div className="flex flex-col sm:flex-row item-center gap-10">
                <div className="w-full space-y-2">
                  <label className="font-semibold">Nom de l'agence</label>
                  <input
                    type="text"
                    name="agency_name"
                    placeholder=""
                    value={propertyManagementTransferForm.agency_name}
                    onChange={handleChange}
                    className="rounded-full w-full border border-grayDK"
                  />
                </div>
                <div className="w-full space-y-2">
                  <label className="font-semibold">Adresse</label>
                  <input
                    type="text"
                    name="agency_address"
                    placeholder=""
                    value={propertyManagementTransferForm.agency_address}
                    onChange={handleChange}
                    className="rounded-full w-full border border-grayDK"
                  />
                </div>
              </div>
            </div>

            <hr />
            <div className="p-10 space-y-5">
              <div className="flex flex-col sm:flex-row item-center gap-10">
                <div className="w-full space-y-2">
                  <label className="font-semibold">Nom de votre interlocuteur au sein de l’agence</label>
                  <input
                    type="text"
                    name="agent_fullname"
                    placeholder="Charles Dupont"
                    value={propertyManagementTransferForm.agent_fullname}
                    onChange={handleChange}
                    className="rounded-full w-full border border-grayDK"
                  />
                </div>
                <div className="w-full space-y-2">
                  <label className="font-semibold">Numéro de sa ligne directe</label>
                  <input
                    type="tel"
                    name="agent_phone_number"
                    placeholder="0605040302"
                    value={propertyManagementTransferForm.agent_phone_number}
                    onChange={handleChange}
                    className="rounded-full w-full border border-grayDK"
                  />
                </div>
              </div>
              <div className="flex item-center gap-10">
                <div className="w-full space-y-2">
                  <label className="font-semibold">Email</label>
                  <input
                    type="text"
                    name="agent_email"
                    placeholder="charles.dupont@agency.com"
                    value={propertyManagementTransferForm.agent_email}
                    onChange={handleChange}
                    className="rounded-full w-full border border-grayDK"
                  />
                </div>
                <div className="hidden sm:w-full" />
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
