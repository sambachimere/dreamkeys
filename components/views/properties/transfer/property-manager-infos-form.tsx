import { SelectableCard } from '@/components/ui/custom/selectable-card-legacy';
import {
  INTIAL_PROPERTY_MANAGEMENT_TRANSFER_FORM_DATA,
  PropertyManagementTransferForm,
  PropertyManagerTypes,
  SelectableCardData,
  propertyManagerTypesData,
} from '@/lib/property-management-transfer-utils';
import { ChangeEvent, Fragment, useEffect, useState } from 'react';
import { Loader } from '@/components/ui/custom/loader/loader';
import { useTranslation } from 'react-i18next';
import { usePropertiesStore } from '@/stores/properties/properties-store';

export type PropertyManagerInfosFormProps = {
  children?: React.ReactNode;
};

export function PropertyManagerInfosForm({}: PropertyManagerInfosFormProps) {
  const { t } = useTranslation();
  const [propertyManagementTransferForm, setPropertyManagementTransferForm] =
    usePropertiesStore((state) => [
      state.propertyManagementTransferForm,
      state.setPropertyManagementTransferForm,
    ]);

  function handleSelectableCardClick(
    propertyManagerType: SelectableCardData<PropertyManagerTypes>,
  ) {
    setPropertyManagementTransferForm({
      ...propertyManagementTransferForm,
      property_manager_type: propertyManagerType.id,
    });
  }

  function isCurrentSelectableCard(
    selectableCardData: SelectableCardData<PropertyManagerTypes>,
  ) {
    return propertyManagementTransferForm.property_manager_type
      ? selectableCardData.id ===
          propertyManagementTransferForm.property_manager_type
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
    <div className="pb-20">
      <div className="space-y-5 py-5">
        <p className="text-greenDK text-xl underline sm:text-2xl md:hidden">
          Gestion actuelle de votre bien
        </p>
        <p className="font-semibold sm:leading-none">
          Pour le bien que vous souhaitez confier à DreamKeys, est-ce que vous
          le gérez vous-même ou est-ce que vous passez par une agence ?
        </p>
        <div className="grid gap-5 sm:grid-cols-2">
          {propertyManagerTypesData.map((propertyManagerType) => (
            <Fragment key={propertyManagerType.id}>
              <SelectableCard
                handleOnCardClick={() =>
                  handleSelectableCardClick(propertyManagerType)
                }
                // name={t(`PropertyManagerTypes_${propertyManagerType.name}`)}
                name={t(`${propertyManagerType.name}`)}
                selected={isCurrentSelectableCard(propertyManagerType)}
                SVGWidth={propertyManagerType.SVGWidth}
              >
                {propertyManagerType.selected
                  ? propertyManagerType.selectedSVG
                  : propertyManagerType.SVG}
              </SelectableCard>
            </Fragment>
          ))}
        </div>
      </div>

      {propertyManagementTransferForm.property_manager_type ===
        PropertyManagerTypes.AGENCY && (
        <div className="pb-10">
          <div className="shadow-shadowDK rounded-[8px]">
            <div className="space-y-5 p-10">
              <div className="item-center flex flex-col gap-10 sm:flex-row">
                <div className="w-full space-y-2">
                  <label className="font-semibold">Nom de l'agence</label>
                  <input
                    type="text"
                    name="agency_name"
                    placeholder=""
                    value={propertyManagementTransferForm.agency_name}
                    onChange={handleChange}
                    className="border-grayDK w-full rounded-full border"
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
                    className="border-grayDK w-full rounded-full border"
                  />
                </div>
              </div>
            </div>

            <hr />
            <div className="space-y-5 p-10">
              <div className="item-center flex flex-col gap-10 sm:flex-row">
                <div className="w-full space-y-2">
                  <label className="font-semibold">
                    Nom de votre interlocuteur au sein de l’agence
                  </label>
                  <input
                    type="text"
                    name="agent_fullname"
                    placeholder="Charles Dupont"
                    value={propertyManagementTransferForm.agent_fullname}
                    onChange={handleChange}
                    className="border-grayDK w-full rounded-full border"
                  />
                </div>
                <div className="w-full space-y-2">
                  <label className="font-semibold">
                    Numéro de sa ligne directe
                  </label>
                  <input
                    type="tel"
                    name="agent_phone_number"
                    placeholder="0605040302"
                    value={propertyManagementTransferForm.agent_phone_number}
                    onChange={handleChange}
                    className="border-grayDK w-full rounded-full border"
                  />
                </div>
              </div>
              <div className="item-center flex gap-10">
                <div className="w-full space-y-2">
                  <label className="font-semibold">Email</label>
                  <input
                    type="text"
                    name="agent_email"
                    placeholder="charles.dupont@agency.com"
                    value={propertyManagementTransferForm.agent_email}
                    onChange={handleChange}
                    className="border-grayDK w-full rounded-full border"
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
