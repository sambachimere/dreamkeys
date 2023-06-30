import { ReactElement, useState } from "react";
import { useRouter } from "next/router";
import Link from "next/link";

import { PropertyManagerInfosForm } from "@/components/Properties/Transfer/PropertyManagerInfosForm";
import {
  PropertyManagerTypes,
  fakeProperties,
  propertyManagerTypesData,
  agencyMandateCancellationStepsData,
  whenToContactPreviousAgencyData,
  INTIAL_PROPERTY_MANAGEMENT_TRANSFER_FORM_DATA,
  whenToTerminateCurrentMandateData,
} from "@/utils/PropertyManagementTransferUtils";
import { MandatesTermination } from "@/components/Properties/Transfer/MandatesTermination";
import { SendingDocuments } from "@/components/Properties/Transfer/SendingDocuments";
import OwnerBaseLayout from "@/components/UI/OwnerBaseLayout";
import { NextPageWithLayout } from "@/pages/_app";

type Props = {};

const TransferPage: NextPageWithLayout = ({}: Props) => {
  const router = useRouter();
  // Selectable cards data
  const [propertyManagerTypes, setPropertyManagerTypes] = useState(propertyManagerTypesData);
  const [agencyMandateCancellationSteps, setAgencyMandateCancellationSteps] = useState(agencyMandateCancellationStepsData);
  const [whenToContactPreviousAgency, setWhenToContactPreviousAgency] = useState(whenToContactPreviousAgencyData);
  const [whenToTerminateCurrentMandate, setWhenToTerminateCurrentMandate] = useState(whenToTerminateCurrentMandateData);

  const [currentPropertyManagementTransferForm, setCurrentPropertyManagementTransferForm] = useState({
    ...INTIAL_PROPERTY_MANAGEMENT_TRANSFER_FORM_DATA,
  });

  function handleOnSelectableCardClick(cardType, cardId) {
    switch (cardType) {
      case "propertyManagerType":
        setPropertyManagerTypes((prevState) => {
          const newState = prevState.map((propertyManagerType) => {
            if (propertyManagerType.id === cardId) {
              setCurrentPropertyManagementTransferForm((prevForm) => ({
                ...prevForm,
                property_manager_type: propertyManagerType.name,
              }));
            }
            return {
              ...propertyManagerType,
              selected: propertyManagerType.id === cardId ? !propertyManagerType.selected : false,
            };
          });
          return newState;
        });
        break;

      case "agencyMandateCancellationStep":
        setAgencyMandateCancellationSteps((prevState) => {
          const newState = prevState.map((agencyMandateCancellationStep) => {
            if (agencyMandateCancellationStep.id === cardId) {
              setCurrentPropertyManagementTransferForm((prevForm) => ({
                ...prevForm,
                agency_mandate_cancellation_step: agencyMandateCancellationStep.name,
              }));
            }

            return {
              ...agencyMandateCancellationStep,
              selected: agencyMandateCancellationStep.id === cardId ? !agencyMandateCancellationStep.selected : false,
            };
          });
          return newState;
        });
        break;

      case "whenToContactPreviousAgency":
        setWhenToContactPreviousAgency((prevState) => {
          const newState = prevState.map((whenToContact) => {
            if (whenToContact.id === cardId) {
              setCurrentPropertyManagementTransferForm((prevForm) => ({
                ...prevForm,
                when_to_contact_previous_agency: whenToContact.name,
              }));
            }

            return {
              ...whenToContact,
              selected: whenToContact.id === cardId ? !whenToContact.selected : false,
            };
          });
          return newState;
        });
        break;

      case "whenToTerminateCurrentMandate":
        setWhenToTerminateCurrentMandate((prevState) => {
          const newState = prevState.map((whenToTerminate) => {
            if (whenToTerminate.id === cardId) {
              setCurrentPropertyManagementTransferForm((prevForm) => ({
                ...prevForm,
                when_to_terminate_current_mandate: whenToTerminate.name,
              }));
            }

            return {
              ...whenToTerminate,
              selected: whenToTerminate.id === cardId ? !whenToTerminate.selected : false,
            };
          });
          return newState;
        });
        break;

      default:
        break;
    }
  }

  function handleChange(e) {
    const { name, value, id } = e.target;

    setCurrentPropertyManagementTransferForm((prevformData) => ({
      ...prevformData,
      [name]: value,
    }));
  }

  function handleSubmit(e) {
    e.preventDefault();

    // // console.log("currentPropertyManagementTransferForm: ", currentPropertyManagementTransferForm);
  }

  return (
    <div className="mb-36 space-y-10">
      <div className="space-y-3 m-5">
        <Link href={`/user/owner/properties/${router.query.property_id}`} className="text-grayDK">
          ← Revenir au détail de ma propriété
        </Link>
        <h1 className="text-3xl sm:text-5xl font-semibold">Transfert de gestion</h1>

        <PropertyManagerInfosForm
          propertyManagerTypes={propertyManagerTypes}
          currentPropertyManagementTransferForm={currentPropertyManagementTransferForm}
          handleChange={handleChange}
          handleOnSelectableCardClick={handleOnSelectableCardClick}
        />
        <hr />
        <MandatesTermination
          agencyMandateCancellationSteps={agencyMandateCancellationSteps}
          whenToContactPreviousAgency={whenToContactPreviousAgency}
          whenToTerminateCurrentMandate={whenToTerminateCurrentMandate}
          currentPropertyManagementTransferForm={currentPropertyManagementTransferForm}
          handleChange={handleChange}
          handleOnSelectableCardClick={handleOnSelectableCardClick}
        />
        <hr />
        <SendingDocuments />
      </div>

      <div className="z-50 fixed bottom-0 left-0 lg:left-72 bg-white border-t w-full h-20 sm:h-28 flex items-center pl-5 sm:pl-10">
        <button onClick={handleSubmit} className="px-4 py-2 bg-greenDK text-white rounded-full">
          Enregistrer mes informations
        </button>
      </div>
    </div>
  );
};

TransferPage.getLayout = function getLayout(page: ReactElement) {
  return <OwnerBaseLayout>{page}</OwnerBaseLayout>;
};

export default TransferPage;
