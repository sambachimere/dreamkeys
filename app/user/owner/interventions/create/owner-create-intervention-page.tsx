"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { useRouter } from "next/navigation";

import { fromIncidentTypeToText } from "@/lib/utils";
import {
  Intervention,
  createInterventionByPropertyId,
  updateInterventionById,
  uploadInterventionFiles,
} from "@/services/client/intervention-service";
import { usePropertiesStore } from "@/stores/properties/properties-store";
import { IncidentTypes } from "@/types/database/incident-types";
import { MediaWithDescription } from "@/types/database/media-with-description";
import { getIncidentIconByType } from "@/lib/intervention-utils";
import { cn } from "@/lib/utils";
import { SUPABASE_PUBLIC_STORAGE_URL } from "@/lib/supabase";
import { ChevronLeftIcon, MagnifyingGlassIcon } from "@heroicons/react/20/solid";
import { Cog6ToothIcon, PlusIcon, TrashIcon } from "@heroicons/react/24/outline";

// temp-error-type-fix?
// const INITIAL_INTERVENTION_FORM: Intervention["Insert"] = {
const INITIAL_INTERVENTION_FORM: Intervention["Insert"] = {
  // property_id: null,
  // intervention_type: null,
  // cause: null,
  property_id: 0,
  intervention_type: "",
  cause: "",
  intervention_medias: [],
};

type TmpMediaWithDescription = { file: File; description: string };

export const CreateInterventionPage = ({ session, propertiesImages }) => {
  const router = useRouter();

  const { t } = useTranslation();

  const [userProperties, fetchUserProperties] = usePropertiesStore((state) => [
    state.userProperties,
    state.fetchUserProperties,
  ]);
  const [propertiesCoverImages, setPropertiesCoverImages] = useState([]);
  const [createInterventionForm, setCreateInterventionForm] = useState<Intervention["Insert"]>({
    ...INITIAL_INTERVENTION_FORM,
  });
  const [tmpInterventionMedias, setTmpInterventionMedias] = useState<TmpMediaWithDescription[]>([]);

  useEffect(() => {
    if (!session) {
      return;
    }

    initialFetches();
  }, [session?.user?.id]);

  useEffect(() => {
    if (userProperties.length === 1) {
      setCreateInterventionForm((curr) => {
        const _propertyId = userProperties[0].property_id;
        return { ...curr, property_id: _propertyId };
      });
    }
  }, [userProperties]);

  useEffect(() => {
    console.log("createInterventionForm: ", createInterventionForm);
  }, [createInterventionForm]);

  function initialFetches() {
    fetchUserProperties({ userId: session.user.id });
  }

  // async function fetchPropertiesCoverImages() {
  //   const _propertiesCoverImages = await Promise.all(
  //     userProperties.map(async (property) => {
  //       const _propertyCoverImage = await getPropertyMediaSrc(property.property_medias);
  //       return _propertyCoverImage;
  //     })
  //   );

  //   setPropertiesCoverImages(_propertiesCoverImages);
  // }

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
      !createInterventionForm?.property_id
    ) {
      // // console.log("incomplete form");
      return;
    }

    const createdIntervention = await createInterventionByPropertyId({
      property_id: createInterventionForm.property_id,
      intervention: createInterventionForm,
    });

    if (tmpInterventionMedias.length <= 0) {
      initialFetches();
      setCreateInterventionForm({ ...INITIAL_INTERVENTION_FORM });
      return;
    }

    // temp-error-type-fix?
    // const _interventionMedias: MediaWithDescription[] = await Promise.all(
    // const _interventionMedias: (MediaWithDescription | undefined)[] = await Promise.all(
    const _interventionMedias: any = await Promise.all(
      tmpInterventionMedias.map(async (tmpFile) => {
        // catch error and output only uploaded files
        try {
          const uploadedFilePath = await uploadInterventionFiles(
            String(createdIntervention?.intervention_id),
            tmpFile.file,
            tmpFile.file.name,
          );

          const _property_media: MediaWithDescription = {
            filepath: uploadedFilePath || "",
            description: tmpFile.description || "",
          };

          return _property_media;
        } catch (e) {
          console.warn(e);
        }
      }),
    );

    // temp-error-type-fix?
    if (!createdIntervention) return;
    await updateInterventionById({
      intervention_id: createdIntervention?.intervention_id,
      intervention: {
        intervention_medias: _interventionMedias,
      },
    }).then(() => {
      initialFetches();
      setCreateInterventionForm({ ...INITIAL_INTERVENTION_FORM });
      setTmpInterventionMedias([]);

      router.push("/user/owner/interventions");
    });
  }

  function _IncidentIconByType(props: { incidentType: IncidentTypes }) {
    const _IncidentIcon = getIncidentIconByType({ incidentType: props.incidentType });
    return <_IncidentIcon className="h-full" />;
  }

  return (
    <div className="flex flex-col justify-center p-4">
      <header className="mb-6 flex flex-col gap-8">
        <h2 className="text-4xl">Déclarer un incident</h2>

        <Link
          href="/user/owner/interventions"
          className="flex -translate-x-1 items-center text-grayDK hover:text-greenDK"
        >
          <ChevronLeftIcon className="w-6" />
          <p className="underline">Retour aux interventions</p>
        </Link>
      </header>

      {userProperties.length > 1 ? (
        <div className="mb-8 flex flex-col gap-4">
          <h2 className="text-2xl">Quel est le logement concerné ?</h2>
          <div className="grid w-full items-center gap-8 sm:grid-cols-2">
            {/* Search filter */}
            {/* <div className="flex items-center border border-gray-500 rounded-full overflow-hidden">
            <input className="w-full border-none outline-none focus:outline-none" type="text" placeholder="Rechercher..." />
            <button className="p-2 h-full">
              <MagnifyingGlassIcon className="w-6" />
            </button>
          </div> */}

            {/* Filter */}
            {/* <div className="flex items-center gap-2">
            <label>Filtrer</label>

            <select className="border-none outline-none focus:outline-none cursor-pointer text-greenDK [&>*]:text-black [&>*]:p-4">
              <option value="all-user-properties">Tous mes biens</option>
              <option value="all-user-properties">Tous mes biens</option>
              <option value="all-user-properties">Tous mes biens</option>
              <option value="all-user-properties">Tous mes biens</option>
            </select>
          </div> */}
          </div>

          <div className="flex flex-col gap-4">
            {/* LIST OF OWNER PROPERTIES */}
            {userProperties.map((property) => (
              <div
                key={`property-${property.property_id}`}
                className={cn(
                  "overflow-hidden rounded-lg bg-white shadow-shadowDK",
                  "flex cursor-pointer gap-4 border p-4 hover:border-greenDK",
                  createInterventionForm?.property_id === property.property_id ? "border-2 border-greenDK" : "",
                  createInterventionForm?.property_id > 0 &&
                    createInterventionForm?.property_id !== property.property_id
                    ? "opacity-50"
                    : "",
                )}
                onClick={() => {
                  setCreateInterventionForm((curr) => {
                    // temp-error-type-fix?
                    // const _propertyId = curr.property_id === property.property_id ? null : property.property_id;
                    const _propertyId = property.property_id;
                    return { ...curr, property_id: _propertyId };
                  });
                }}
              >
                {/* {property.property_medias?.[0]?.["image_filepath"] ? ( */}
                {propertiesImages[property.property_id][0]?.url ? (
                  <div className="flex aspect-video h-[10rem] justify-center overflow-hidden">
                    <Image
                      // src={`${SUPABASE_PUBLIC_STORAGE_URL}/properties/${property.property_medias?.[0]?.["image_filepath"]}`}
                      src={propertiesImages[property.property_id][0].url}
                      alt={property.address}
                      width={400}
                      height={300}
                      className="h-full w-full object-cover"
                    />
                  </div>
                ) : (
                  <div className="flex w-full flex-col items-center border p-7 text-center text-grayDK sm:w-1/5">
                    <Cog6ToothIcon className="h-9 w-9 shrink-0 text-grayDK" aria-hidden="true" />
                    <h3 className="text-xl">Annonce en cours de création par DreamKeys</h3>
                  </div>
                )}

                <div className="flex flex-col gap-1">
                  <p className="text-xl text-greenDK">{property.address}</p>
                  <p className="text-lg">
                    {/* temp-error-type-fix? */}
                    {property.surface.toLocaleString("fr")} m² - {property.rent && property.rent.toLocaleString("fr")} €{" "}
                  </p>
                  <p className="text-lg text-grayDK">
                    {property.floor_nb}e {property.floor_nb ? "étage" : ""}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : null}

      <div className="mb-8 flex flex-col gap-4">
        <h2 className="text-2xl">Quel est la nature de votre incident ?</h2>

        <div className="grid grid-cols-2 gap-2 sm:grid-cols-5">
          {Object.values(IncidentTypes).map((incidentType: IncidentTypes) => (
            <div
              key={`incident-type-${incidentType}`}
              className={cn(
                "grid aspect-[4/3] h-full w-full cursor-pointer grid-rows-[2fr_1fr] items-center gap-4 p-2 pt-4 text-center",
                "rounded border-dashed hover:border-greenDK hover:text-greenDK",
                createInterventionForm?.intervention_type === incidentType
                  ? "border-2 border-greenDK text-greenDK"
                  : "border border-gray-400",
              )}
              onClick={() =>
                setCreateInterventionForm((curr) => {
                  // temp-error-type-fix?
                  // const _incidentType = curr.intervention_type === incidentType ? null : incidentType;
                  const _incidentType = incidentType;
                  return { ...curr, intervention_type: _incidentType };
                })
              }
            >
              <div className="flex h-full max-h-14 w-full items-center justify-center sm:max-h-20">
                <_IncidentIconByType incidentType={incidentType} />
              </div>
              {/* <p>{t(incidentType)}</p> */}
              <p>{fromIncidentTypeToText(incidentType)}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="mb-8 flex flex-col gap-6">
        <h2 className="text-2xl">Décrivez nous votre incident </h2>
        <textarea
          value={createInterventionForm?.cause || ""}
          onChange={(e) => {
            setCreateInterventionForm((curr) => ({ ...curr, cause: e.target.value }));
          }}
          rows={5}
        />
      </div>

      <div className="mb-8 flex flex-col gap-6">
        <h2 className="text-2xl">Ajouter des photos de votre incident </h2>

        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
          {tmpInterventionMedias.map((imageFile, i) => (
            <div key={`selected-property-image-${imageFile.file.name}`} className="group relative aspect-square w-full">
              <img
                src={URL.createObjectURL(imageFile.file)}
                alt={imageFile.file.name}
                className="aspect-square w-full"
              />
              <div className="absolute left-0 top-0 flex h-full w-full items-center justify-center opacity-0 group-hover:bg-[rgba(0,0,0,0.5)] group-hover:opacity-100">
                <button type="button" onClick={() => handleDeleteTmpImageFile(i)}>
                  <TrashIcon className="w-7 text-white hover:text-greenDK" />
                </button>
              </div>
            </div>
          ))}

          <div className="flex aspect-square h-full w-full items-center justify-center text-gray-500 hover:text-greenDK">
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
          className="rounded bg-greenDK px-4 py-2 font-bold text-white disabled:bg-gray-500"
          disabled={
            !createInterventionForm?.cause ||
            !createInterventionForm?.intervention_type ||
            !createInterventionForm?.property_id
          }
          aria-disabled={
            !createInterventionForm?.cause ||
            !createInterventionForm?.intervention_type ||
            !createInterventionForm?.property_id
          }
          onClick={createIntervention}
        >
          Créer une intervention
        </button>
      </footer>
    </div>
  );
};
