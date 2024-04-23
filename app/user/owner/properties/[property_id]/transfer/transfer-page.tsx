"use client";

import { ReactElement, useEffect, useState } from "react";
// import { useSession } from "@supabase/auth-helpers-react";
import Link from "next/link";
import { toast } from "react-hot-toast";

import { PropertyManagerInfosForm } from "@/components/views/properties/transfer/property-manager-infos-form";

import { MandatesTermination } from "@/components/views/properties/transfer/mandates-termination";
import { SendingDocuments } from "@/components/views/properties/transfer/sending-documents";
import { usePropertiesStore } from "@/stores/properties/properties-store";
import {
  updatePropertyDocuments,
  uploadPropertyDocumentMediaFile,
} from "@/services/client/properties-documents-service";
import { PropertiesWithAllRelations, updateProperties } from "@/services/client/properties-service";
import { trimPropertiesRelations } from "@/lib/properties/properties-utils";

export const TransferPage = ({ propertyId, session }) => {
  // const [fetchUserPropertyById, propertyManagementTransferForm, setPropertyManagementTransferForm] = usePropertiesStore(
  //   (state) => [state.fetchUserPropertyById, state.propertyManagementTransferForm, state.setPropertyManagementTransferForm]
  // );
  const [selectedProperty, propertyManagementTransferForm, propertyManagementTransferDocuments, fetchUserPropertyById] =
    usePropertiesStore((state) => [
      state.selectedProperty,
      state.propertyManagementTransferForm,
      state.propertyManagementTransferDocuments,
      state.fetchUserPropertyById,
    ]);

  const [onboardingStep, setOnboardingStep] = useState({ step: 1, maxSteps: 5 });

  useEffect(() => {
    if (!session) {
      return;
    }

    if (!propertyId) return;

    _initialLoad();
  }, [session, propertyId]);

  function _initialLoad() {
    fetchUserPropertyById({
      userId: session.user.id,
      propertyId: Number(propertyId),
    });
  }

  async function handleOnStepClick(step) {
    setOnboardingStep({ ...onboardingStep, step: step });

    await Promise.all([
      _updateProperty(), //
      _updatePropertyDocuments(),
    ]);

    _initialLoad();
  }

  async function handleSubmit(e: React.MouseEvent) {
    e.preventDefault();
    console.log("propertyManagementTransferForm: ", { propertyManagementTransferForm, selectedProperty });

    await Promise.all([
      _updateProperty(), //
      _updatePropertyDocuments(),
    ]);

    _initialLoad();

    setOnboardingStep((prevState) => ({ ...prevState, step: prevState.step + 1 }));
  }

  async function _updateProperty() {
    try {
      const _updatedProperty: PropertiesWithAllRelations = {
        ...selectedProperty,
        ...propertyManagementTransferForm,
      };

      await updateProperties({
        userId: session.user.id,
        property: trimPropertiesRelations(_updatedProperty),
      });

      toast.success("Vos informations ont bien été enregistrées");
    } catch (error) {
      console.error(error);
      toast.error("Une erreur est survenue lors de l'enregistrement de vos informations");
    }
  }

  async function _updatePropertyDocuments() {
    try {
      const uploadedFiles = await Promise.all(
        Object.entries(propertyManagementTransferDocuments).map(async ([key, file]) => {
          const _key = `${key}_path`;
          try {
            if (!file) {
              return { key: _key, filepath: "" };
            }

            const filepath = await uploadPropertyDocumentMediaFile(String(selectedProperty.property_id), _key, file);

            return {
              key: _key,
              filepath: filepath,
            };
          } catch (error) {
            console.error(error);
            toast.error(`Une erreur est survenue lors de l'enregistrement du document ${_key}`);

            return { key: _key, filepath: "" };
          }
        }),
      );

      const _updatedFilepaths: { [key: string]: string } = uploadedFiles.reduce((cumul, curr) => {
        return {
          ...cumul,
          [curr.key]: curr.filepath,
        };
      }, {});

      const _updatedPropertyDocuments = {
        ...selectedProperty.properties_documents[0],
        ..._updatedFilepaths,
      };

      await updatePropertyDocuments({
        userId: session.user.id,
        propertyDocuments: _updatedPropertyDocuments,
      });

      toast.success("Vos documents ont bien été enregistrés");
    } catch (error) {
      console.error(error);
      toast.error("Une erreur est survenue lors de l'enregistrement de vos documents");
    }
  }

  return (
    <div className="absolute mb-36 space-y-10">
      <div className="space-y-3">
        <div className="space-y-3 p-5">
          <Link href={`/user/owner/properties/${propertyId}`} className="text-grayDK">
            ← Revenir au détail de ma propriété
          </Link>
          <h1 className="text-3xl font-semibold sm:text-5xl">Transfert de gestion</h1>
        </div>

        <div className="sticky top-0 mx-5 flex items-center justify-around gap-5 overflow-x-scroll border bg-white p-5 md:w-fit 2xl:gap-7">
          <div className="flex cursor-pointer items-center gap-4" onClick={() => handleOnStepClick(1)}>
            <div
              className={`px-[14px] py-[5px] ${
                onboardingStep.step === 1 ? "bg-greenDK" : "bg-grayDK"
              } rounded-full text-lg text-white 2xl:text-xl`}
            >
              1
            </div>
            <p
              className={`hidden text-lg md:block 2xl:text-xl ${onboardingStep.step === 1 ? "text-greenDK" : "text-grayDK"}`}
            >
              Gestion actuelle de votre bien
            </p>
          </div>
          <div
            className="flex cursor-pointer items-center gap-4"
            // onClick={() => setOnboardingStep((prevState) => ({ ...prevState, step: 2 }))}
            onClick={() => handleOnStepClick(2)}
          >
            <div
              className={`px-[14px] py-[5px] ${
                onboardingStep.step === 2 || onboardingStep.step === 2 ? "bg-greenDK" : "bg-grayDK"
              } rounded-full text-lg text-white 2xl:text-xl`}
            >
              2
            </div>
            <p
              className={`hidden text-lg md:block 2xl:text-xl ${
                onboardingStep.step === 2 || onboardingStep.step === 2 ? "text-greenDK" : "text-grayDK"
              }`}
            >
              Résiliation du mandat
            </p>
          </div>
          <div
            className="flex cursor-pointer items-center gap-4"
            // onClick={() => setOnboardingStep((prevState) => ({ ...prevState, step: 3 }))}
            onClick={() => handleOnStepClick(3)}
          >
            <div
              className={`px-[14px] py-[5px] ${
                onboardingStep.step === 3 || onboardingStep.step === 3 ? "bg-greenDK" : "bg-grayDK"
              } rounded-full text-lg text-white 2xl:text-xl`}
            >
              3
            </div>
            <p
              className={`hidden text-lg md:block 2xl:text-xl ${
                onboardingStep.step === 3 || onboardingStep.step === 3 ? "text-greenDK" : "text-grayDK"
              }`}
            >
              Envoi des documents
            </p>
          </div>
        </div>

        <div className="m-5">
          {onboardingStep.step === 1 && <PropertyManagerInfosForm />}
          {onboardingStep.step === 2 && <MandatesTermination />}
          {onboardingStep.step === 3 && <SendingDocuments />}
        </div>
      </div>

      <div className="fixed bottom-0 left-0 z-50 flex h-20 w-full items-center gap-5 border-t bg-white pl-5 sm:pl-10 lg:left-60">
        {onboardingStep.step > 1 && (
          <button
            onClick={() => setOnboardingStep((prevState) => ({ ...prevState, step: prevState.step - 1 }))}
            className="rounded-full border border-grayDK px-4 py-2 text-grayDK"
          >
            Retour
          </button>
        )}
        <button onClick={handleSubmit} className="rounded-full bg-greenDK px-4 py-2 text-white">
          Enregistrer mes informations
        </button>
      </div>
    </div>
  );
};
