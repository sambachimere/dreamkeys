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

      <div className="mb-8 flex flex-col gap-4">
        <h2 className="text-lg font-semibold text-darkBlueDK">Quelle est la nature de votre incident ?</h2>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-5">
          {Object.values(IncidentTypes).map((incidentType: IncidentTypes) => {
            const active = createInterventionForm?.intervention_type === incidentType;
            return (
              <button
                type="button"
                aria-pressed={active}
                key={`incident-type-${incidentType}`}
                className={cn(
                  "flex min-h-[120px] w-full cursor-pointer flex-col items-center justify-center gap-3 rounded-2xl border p-4 text-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-darkBlueDK",
                  active
                    ? "border-darkBlueDK bg-darkBlueDK text-white shadow-sm"
                    : "border-stone-200 bg-white text-darkBlueDK hover:border-darkBlueDK hover:bg-[#F7F5F2]/70",
                )}
                onClick={() =>
                  setCreateInterventionForm((curr) => ({
                    ...curr,
                    intervention_type: incidentType,
                  }))
                }
              >
                <div className="flex h-10 w-10 items-center justify-center">
                  <_IncidentIconByType incidentType={incidentType} />
                </div>
                <span className="text-sm font-semibold leading-snug">{fromIncidentTypeToText(incidentType)}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="mb-8 flex flex-col gap-3">
        <label htmlFor="tenant-incident-cause" className="text-lg font-semibold text-darkBlueDK">
          Décrivez-nous votre incident
        </label>
        <textarea
          id="tenant-incident-cause"
          value={createInterventionForm?.cause || ""}
          onChange={(e) => {
            setCreateInterventionForm((curr) => ({ ...curr, cause: e.target.value }));
          }}
          rows={5}
          placeholder="Précisez la pièce concernée, la date d'apparition et toute information utile pour l'artisan…"
          className="rounded-2xl border border-stone-200 bg-white p-4 text-base text-darkBlueDK placeholder:text-slate-400 focus:border-darkBlueDK focus:outline-none md:text-sm"
        />
      </div>

      <div className="mb-8 flex flex-col gap-4">
        <h2 className="text-lg font-semibold text-darkBlueDK">Ajouter des photos de votre incident</h2>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {tmpInterventionMedias.map((imageFile, i) => (
            <div key={`selected-property-image-${imageFile.file.name}`} className="group relative aspect-square w-full overflow-hidden rounded-2xl">
              <img
                src={URL.createObjectURL(imageFile.file)}
                alt={imageFile.file.name}
                className="aspect-square w-full object-cover object-center"
              />
              <div className="absolute left-0 top-0 flex h-full w-full items-center justify-center opacity-0 transition-opacity group-hover:bg-black/50 group-hover:opacity-100">
                <button type="button" aria-label="Supprimer le média" onClick={() => handleDeleteTmpImageFile(i)}>
                  <TrashIcon className="w-7 text-white hover:text-pinkDK" />
                </button>
              </div>
            </div>
          ))}

          <div className="flex aspect-square h-full w-full items-center justify-center rounded-2xl border border-dashed border-stone-300 bg-[#F7F5F2]/60 font-semibold text-darkBlueDK transition-colors hover:border-darkBlueDK">
            <label
              className="flex h-full w-full cursor-pointer flex-col items-center justify-center gap-2 p-6 text-center text-sm"
              htmlFor="type_update_input"
            >
              <PlusIcon className="w-6 text-slate-500" />
              <span>Ajouter des médias</span>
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
