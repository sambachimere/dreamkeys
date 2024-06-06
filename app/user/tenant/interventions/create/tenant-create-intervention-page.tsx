"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

import { ChevronLeftIcon, MagnifyingGlassIcon } from "@heroicons/react/20/solid";
import { PlusIcon, TrashIcon } from "@heroicons/react/24/outline";

import { fromIncidentTypeToText } from "@/lib/utils";
import {
  Intervention,
  createInterventionByPropertyId,
  updateInterventionById,
  uploadInterventionFiles,
} from "@/services/client/intervention-service";
import { IncidentTypes } from "@/types/database/incident-types";
import { MediaWithDescription } from "@/types/database/media-with-description";
import { getIncidentIconByType } from "@/lib/intervention-utils";
import { cn } from "@/lib/utils";
import { SUPABASE_PUBLIC_STORAGE_URL } from "@/lib/supabase";
import { useToast } from "@/components/ui/use-toast";
import { Button } from "@/components/ui/button";

const INITIAL_INTERVENTION_FORM: Intervention["Insert"] = {
  property_id: 0,
  intervention_type: "",
  cause: "",
  intervention_medias: [],
};

type TmpMediaWithDescription = { file: File; description: string };

export const TenantCreateInterventionPage = ({ session, currentConfirmedApplication }) => {
  const router = useRouter();
  const { toast } = useToast();

  const [createInterventionForm, setCreateInterventionForm] = useState<Intervention["Insert"]>({
    ...INITIAL_INTERVENTION_FORM,
    property_id: currentConfirmedApplication?.property_id,
    tenant_file_id: currentConfirmedApplication?.tenant_file_id,
  });
  const [tmpInterventionMedias, setTmpInterventionMedias] = useState<TmpMediaWithDescription[]>([]);

  function handleLoadTmpInterventionMedias(e: React.ChangeEvent<HTMLInputElement>) {
    if (!e.target.files || e.target.files.length === 0) {
      return;
    }

    const files: TmpMediaWithDescription[] = Array.from(e.target.files).map((file) => ({
      file,
      description: "",
    }));

    setTmpInterventionMedias((prev) => [...prev, ...files]);
  }

  function handleDeleteTmpImageFile(index: number) {
    const _tmpPropertyImageFiles = tmpInterventionMedias.filter((_, i) => i !== index);
    setTmpInterventionMedias([..._tmpPropertyImageFiles]);
  }

  async function createIntervention() {
    if (
      !createInterventionForm?.cause ||
      !createInterventionForm?.intervention_type ||
      !currentConfirmedApplication.property_id
    ) {
      return;
    }

    try {
      const createdIntervention = await createInterventionByPropertyId({
        property_id: currentConfirmedApplication.property_id,
        intervention: createInterventionForm,
      });

      if (tmpInterventionMedias.length === 0) {
        resetForm();
        return;
      }

      const _interventionMedias = await Promise.all(
        tmpInterventionMedias.map(async (tmpFile) => {
          try {
            const uploadedFilePath = await uploadInterventionFiles(
              String(createdIntervention?.intervention_id),
              tmpFile.file,
              tmpFile.file.name,
            );
            return { filepath: uploadedFilePath || "", description: tmpFile.description || "" };
          } catch (e) {
            console.warn("Error uploading file:", e);
            return null; // Continue processing other files even if one fails.
          }
        }),
      );
      // ).filter(Boolean);

      if (createdIntervention && _interventionMedias.length > 0) {
        await updateInterventionById({
          intervention_id: createdIntervention.intervention_id,
          intervention: { intervention_medias: _interventionMedias },
        });
      }

      resetForm();

      toast({
        title: "Intervention créée",
        description: "Votre intervention a été créée avec succès",
      });

      router.push("/user/tenant/interventions");
    } catch (error) {
      console.error("Failed to create intervention:", error);
      toast({
        title: "Erreur",
        description: "Une erreur est survenue lors de la création de l'intervention",
        variant: "orange",
      });
    }
  }

  function resetForm() {
    setCreateInterventionForm({ ...INITIAL_INTERVENTION_FORM });
    setTmpInterventionMedias([]);
    router.refresh();
  }

  // async function createIntervention() {
  //   if (!createInterventionForm?.cause || !createInterventionForm?.intervention_type || !currentConfirmedApplication.property_id) {
  //     // // console.log("incomplete form");
  //     return;
  //   }

  //   const createdIntervention = await createInterventionByPropertyId({
  //     property_id: currentConfirmedApplication.property_id,
  //     intervention: createInterventionForm,
  //   });

  //   if (tmpInterventionMedias.length <= 0) {
  //     setCreateInterventionForm({ ...INITIAL_INTERVENTION_FORM });
  //     return;
  //   }

  //   // temp-error-type-fix?
  //   // const _interventionMedias: MediaWithDescription[] = await Promise.all(
  //   // const _interventionMedias: (MediaWithDescription | undefined)[] = await Promise.all(
  //   const _interventionMedias: any = await Promise.all(
  //     tmpInterventionMedias.map(async (tmpFile) => {
  //       // catch error and output only uploaded files
  //       try {
  //         const uploadedFilePath = await uploadInterventionFiles(
  //           String(createdIntervention?.intervention_id),
  //           tmpFile.file,
  //           tmpFile.file.name
  //         );

  //         const _property_media: MediaWithDescription = {
  //           filepath: uploadedFilePath || "",
  //           description: tmpFile.description || "",
  //         };

  //         return _property_media;
  //       } catch (e) {
  //         console.warn(e);
  //       }
  //     })
  //   );

  //   // temp-error-type-fix?
  //   if (!createdIntervention) return;
  //   await updateInterventionById({
  //     intervention_id: createdIntervention?.intervention_id,
  //     intervention: {
  //       intervention_medias: _interventionMedias,
  //     },
  //   }).then(() => {
  //     setCreateInterventionForm({ ...INITIAL_INTERVENTION_FORM });
  //     setTmpInterventionMedias([]);
  //     router.refresh();
  //   });
  // }

  function _IncidentIconByType(props: { incidentType: IncidentTypes }) {
    const _IncidentIcon = getIncidentIconByType({ incidentType: props.incidentType });
    return <_IncidentIcon className="h-full" />;
  }

  return (
    <div className="flex flex-col justify-center p-5 lg:p-10">
      <header className="mb-10 flex flex-wrap items-center justify-between gap-4 md:gap-8">
        <h2 className="text-2xl font-semibold md:text-3xl lg:text-4xl">Déclarer un incident</h2>

        <Link href="/user/tenant/interventions">
          <Button
            variant="outline"
            className="flex items-center rounded-xl border-black text-sm font-bold hover:border-pinkDK hover:text-pinkDK md:text-base"
          >
            Retour aux interventions
          </Button>
        </Link>
      </header>

      <div className="mb-8 flex flex-col gap-5">
        <h2 className="text-xl font-semibold">Quel est la nature de votre incident ?</h2>

        <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-5">
          {Object.values(IncidentTypes).map((incidentType: IncidentTypes) => (
            <div
              key={`incident-type-${incidentType}`}
              className={cn(
                "grid aspect-[4/2] h-full w-full cursor-pointer grid-rows-[2fr_1fr] items-center gap-4 p-4 text-center",
                "rounded border-dashed hover:border-pinkDK hover:text-pinkDK",
                createInterventionForm?.intervention_type === incidentType
                  ? "border-2 border-pinkDK text-pinkDK"
                  : "border border-gray-400",
              )}
              onClick={() =>
                setCreateInterventionForm((curr) => {
                  // const _incidentType = curr.intervention_type === incidentType ? null : incidentType;
                  const _incidentType = incidentType;
                  return { ...curr, intervention_type: _incidentType };
                })
              }
            >
              <div className="flex h-full max-h-14 w-full items-center justify-center sm:max-h-20">
                <_IncidentIconByType incidentType={incidentType} />
              </div>
              <p className="text-sm font-semibold md:text-base">{fromIncidentTypeToText(incidentType)}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="mb-8 flex flex-col gap-5">
        <h2 className="text-xl font-semibold">Décrivez nous votre incident </h2>
        <textarea
          value={createInterventionForm?.cause || ""}
          onChange={(e) => {
            setCreateInterventionForm((curr) => ({ ...curr, cause: e.target.value }));
          }}
          rows={5}
          className="rounded-lg border border-black"
        />
      </div>

      <div className="mb-8 flex flex-col gap-5">
        <h2 className="text-xl font-semibold">Ajouter des photos de votre incident </h2>

        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
          {tmpInterventionMedias.map((imageFile, i) => (
            <div key={`selected-property-image-${imageFile.file.name}`} className="group relative aspect-square w-full">
              <img
                src={URL.createObjectURL(imageFile.file)}
                alt={imageFile.file.name}
                className="aspect-square w-full object-cover object-center"
              />
              <div className="absolute left-0 top-0 flex h-full w-full items-center justify-center opacity-0 group-hover:bg-[rgba(0,0,0,0.5)] group-hover:opacity-100">
                <button type="button" onClick={() => handleDeleteTmpImageFile(i)}>
                  <TrashIcon className="w-7 text-white hover:text-greenDK" />
                </button>
              </div>
            </div>
          ))}

          <div className="flex aspect-square h-full w-full items-center justify-center border border-black font-semibold hover:text-pinkDK">
            <label
              className="flex h-full w-full cursor-pointer flex-col items-center justify-center gap-2 border p-10 text-center"
              htmlFor="type_update_input"
            >
              <PlusIcon className="w-7" />
              <span>Ajouter des medias</span>
            </label>
            <input
              style={{
                visibility: "hidden",
                position: "absolute",
              }}
              type="file"
              accept="image/*, application/pdf"
              multiple
              id="type_update_input"
              onChange={handleLoadTmpInterventionMedias}
            />
          </div>
        </div>
      </div>

      <footer>
        <button
          className="rounded bg-pinkDK px-4 py-2 font-bold text-white disabled:bg-gray-500"
          disabled={
            !createInterventionForm?.cause ||
            !createInterventionForm?.intervention_type ||
            !currentConfirmedApplication?.property_id
          }
          aria-disabled={
            !createInterventionForm?.cause ||
            !createInterventionForm?.intervention_type ||
            !currentConfirmedApplication?.property_id
          }
          onClick={createIntervention}
        >
          Créer une intervention
        </button>
      </footer>
    </div>
  );
};
