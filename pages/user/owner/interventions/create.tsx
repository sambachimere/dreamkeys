import {
  Intervention,
  createInterventionByPropertyId,
  deleteInterventionById,
  deleteInterventionFile,
  downloadInterventionFile,
  getInterventionsByUserId,
  updateInterventionById,
  uploadInterventionFiles,
} from "@/services/InterventionService";
import { Properties, getUserProperties } from "@/services/PropertiesService";
import { useInterventionsStore } from "@/stores/InterventionsStore";
import { usePropertiesStore } from "@/stores/PropertiesStore";
import { IncidentTypes } from "@/types/database/IncidentTypes";
import { MediaWithDescription } from "@/types/database/MediaWithDescription";
import { getIncidentIconByType } from "@/utils/InterventionUtils";
import { classNames } from "@/utils/classNames";
import { SUPABASE_PUBLIC_STORAGE_URL } from "@/utils/supabase";
import { ChevronLeftIcon, MagnifyingGlassIcon } from "@heroicons/react/20/solid";
import {
  BoltIcon,
  ClipboardDocumentIcon,
  FireIcon,
  KeyIcon,
  PaintBrushIcon,
  PlusIcon,
  QuestionMarkCircleIcon,
  TrashIcon,
  WrenchScrewdriverIcon,
} from "@heroicons/react/24/outline";
import { useSession } from "@supabase/auth-helpers-react";
import type { NextPage } from "next";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";

const INITIAL_INTERVENTION_FORM: Intervention["Insert"] = {
  property_id: null,
  intervention_type: null,
  cause: null,
  intervention_medias: [],
};

type TmpMediaWithDescription = { file: File; description: string };

const CreateInterventionPage: NextPage = () => {
  const session = useSession();
  const { t } = useTranslation();

  const [userProperties, fetchUserProperties] = usePropertiesStore((state) => [state.userProperties, state.fetchUserProperties]);
  const [userInterventions, fetchUserInterventions] = useInterventionsStore((state) => [
    state.userInterventions,
    state.fetchUserInterventions,
  ]);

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

  function initialFetches() {
    fetchUserProperties({ userId: session.user.id });
    fetchUserInterventions({ userId: session.user.id });
  }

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
    if (!createInterventionForm?.cause || !createInterventionForm?.intervention_type || !createInterventionForm?.property_id) {
      console.log("incomplete form");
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

    const _interventionMedias: MediaWithDescription[] = await Promise.all(
      tmpInterventionMedias.map(async (tmpFile) => {
        // catch error and output only uploaded files
        try {
          const uploadedFilePath = await uploadInterventionFiles(
            String(createdIntervention.intervention_id),
            tmpFile.file,
            tmpFile.file.name
          );

          const _property_media: MediaWithDescription = {
            filepath: uploadedFilePath || "",
            description: tmpFile.description,
          };

          return _property_media;
        } catch (e) {
          console.warn(e);
        }
      })
    );

    await updateInterventionById({
      intervention_id: createdIntervention.intervention_id,
      intervention: {
        intervention_medias: _interventionMedias,
      },
    }).then(() => {
      initialFetches();
      setCreateInterventionForm({ ...INITIAL_INTERVENTION_FORM });
      setTmpInterventionMedias([]);
    });
  }

  function _IncidentIconByType(props: { incidentType: IncidentTypes }) {
    const _IncidentIcon = getIncidentIconByType({ incidentType: props.incidentType });
    return <_IncidentIcon className="h-full" />;
  }

  return (
    <div className="flex flex-col justify-center p-4">
      <header className="flex flex-col gap-8 mb-6">
        <h2 className="text-4xl">Déclarer un incident</h2>

        <Link href="/user/owner/interventions" className="flex items-center text-grayDK hover:text-greenDK -translate-x-1">
          <ChevronLeftIcon className="w-6" />
          <p className="underline">Retour aux interventions</p>
        </Link>
      </header>

      <div className="flex flex-col gap-4 mb-8">
        <h2 className="text-2xl">Quel est le logement concerné ?</h2>
        <div className="w-full grid grid-cols-2 gap-8 items-center">
          {/* Search filter */}
          <div className="flex items-center border border-gray-500 rounded-full overflow-hidden">
            <input className="w-full border-none outline-none focus:outline-none" type="text" placeholder="Rechercher..." />
            <button className="p-2 h-full">
              <MagnifyingGlassIcon className="w-6" />
            </button>
          </div>

          {/* Filter */}
          <div className="flex items-center gap-2">
            <label>Filtrer</label>

            {/* TODO implement filter & remake custom div based generic select component for better styling control */}
            <select className="border-none outline-none focus:outline-none cursor-pointer text-greenDK [&>*]:text-black [&>*]:p-4">
              <option value="all-user-properties">Tous mes biens</option>
              <option value="all-user-properties">Tous mes biens</option>
              <option value="all-user-properties">Tous mes biens</option>
              <option value="all-user-properties">Tous mes biens</option>
            </select>
          </div>
        </div>

        <div className="flex flex-col gap-4">
          {/* LIST OF OWNER PROPERTIES */}
          {userProperties.map((property) => (
            <div
              key={`property-${property.property_id}`}
              className={classNames(
                "overflow-hidden rounded-lg bg-white shadow-shadowDK",
                "flex gap-4 p-4 border hover:border-greenDK cursor-pointer",
                createInterventionForm?.property_id === property.property_id ? "border-2 border-greenDK" : "",
                createInterventionForm?.property_id > 0 && createInterventionForm?.property_id !== property.property_id
                  ? "opacity-50"
                  : ""
              )}
              onClick={() => {
                setCreateInterventionForm((curr) => ({ ...curr, property_id: property.property_id }));
              }}
            >
              <div className="aspect-video h-[10rem] overflow-hidden flex justify-center">
                <img
                  className="h-full w-full object-cover"
                  src={`${SUPABASE_PUBLIC_STORAGE_URL}/properties/${property.property_medias[0]["image_filepath"]}`}
                  alt={property.address}
                />
              </div>
              <div className="flex flex-col gap-1">
                <p className="text-greenDK text-xl">{property.address}</p>
                <p className="text-lg">
                  {property.surface.toLocaleString("fr")} m² - {property.price.toLocaleString("fr")} €{" "}
                </p>
                <p className="text-lg text-grayDK">
                  {property.floor_nb}e {property.floor_nb ? "étage" : ""}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="flex flex-col gap-4 mb-8">
        <h2 className="text-2xl">Quel est la nature de votre incident ?</h2>

        <div className="grid grid-cols-5 gap-2">
          {Object.values(IncidentTypes).map((incidentType: IncidentTypes) => (
            <div
              key={`incident-type-${incidentType}`}
              className={classNames(
                "h-full w-full aspect-[4/3] grid grid-rows-[2fr_1fr] gap-4 items-center text-center cursor-pointer p-2 pt-4",
                "border-dashed rounded hover:border-greenDK hover:text-greenDK",
                createInterventionForm?.intervention_type === incidentType
                  ? "border-2 border-greenDK text-greenDK"
                  : "border border-gray-400"
              )}
              onClick={() => setCreateInterventionForm((curr) => ({ ...curr, intervention_type: incidentType }))}
            >
              <div className="flex justify-center items-center w-full h-full max-h-20">
                <_IncidentIconByType incidentType={incidentType} />
              </div>
              <p>{t(incidentType)}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="flex flex-col gap-6 mb-8">
        <h2 className="text-2xl">Décrivez nous votre incident </h2>
        <textarea
          value={createInterventionForm?.cause || ""}
          onChange={(e) => {
            setCreateInterventionForm((curr) => ({ ...curr, cause: e.target.value }));
          }}
        />
      </div>

      <div className="flex flex-col gap-6 mb-8">
        <h2 className="text-2xl">Ajouter des photos de votre incident </h2>

        <div className="grid grid-cols-4 gap-2">
          {tmpInterventionMedias.map((imageFile, i) => (
            <div key={`selected-property-image-${imageFile.file.name}`} className="relative w-full aspect-square group">
              <img src={URL.createObjectURL(imageFile.file)} alt={imageFile.file.name} className="w-full aspect-square" />
              <div className="absolute top-0 left-0 opacity-0 w-full h-full flex justify-center items-center group-hover:bg-[rgba(0,0,0,0.5)] group-hover:opacity-100">
                <button type="button" onClick={() => handleDeleteTmpImageFile(i)}>
                  <TrashIcon className="w-7 text-white hover:text-greenDK" />
                </button>
              </div>
            </div>
          ))}

          <div className="h-full w-full aspect-square flex justify-center items-center text-gray-500 hover:text-greenDK">
            <label
              className="w-full h-full flex flex-col justify-center items-center gap-2 border p-2 text-center cursor-pointer"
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
          className="bg-teal-500 hover:bg-teal-700 text-white font-bold py-2 px-4 rounded disabled:bg-gray-500"
          disabled={
            !createInterventionForm?.cause || !createInterventionForm?.intervention_type || !createInterventionForm?.property_id
          }
          onClick={createIntervention}
        >
          Create intervention
        </button>
      </footer>

      {/* LEGACY TO REMOVE */}
      <header className="flex justify-center">
        <h2>CreateInterventionPage</h2>
      </header>
      <hr className="my-4" />
      <div>
        <h2>Create an intervention</h2>

        <p>Selectionnez le logement concerne par l'intervention</p>

        <div className="flex space-x-2">
          {/* LIST OF OWNER PROPERTIES */}
          {userProperties.map((property) => (
            <div
              key={`property-${property.property_id}`}
              className={
                "flex flex-col p-4 border hover:border-teal-500 cursor-pointer " +
                (createInterventionForm?.property_id === property.property_id ? "border-4 border-teal-500" : "")
              }
              onClick={() => {
                setCreateInterventionForm((curr) => ({ ...curr, property_id: property.property_id }));
              }}
            >
              <div className="aspect-video h-[10rem] overflow-hidden flex justify-center">
                <img
                  src={`${SUPABASE_PUBLIC_STORAGE_URL}/properties/${property.property_medias[0]["image_filepath"]}`}
                  alt={property.address}
                />
              </div>
              <h3>{property.address}</h3>
            </div>
          ))}
        </div>

        <p>selected property id : {createInterventionForm?.property_id}</p>

        <p>Quel est la nature de votre incident ?</p>

        <div className="flex space-x-2">
          {Object.values(IncidentTypes).map((incidentType: IncidentTypes) => (
            <div
              key={`incident-type-${incidentType}`}
              className={
                "p-4 border hover:border-teal-400 cursor-pointer " +
                (createInterventionForm?.intervention_type === incidentType ? "border-4 border-teal-500" : "")
              }
              onClick={() => setCreateInterventionForm((curr) => ({ ...curr, intervention_type: incidentType }))}
            >
              {incidentType}
            </div>
          ))}
        </div>

        <p>selected incident type : {createInterventionForm?.intervention_type}</p>

        <div className="flex flex-col">
          <label htmlFor="cause">Description de l'incident</label>
          <textarea
            value={createInterventionForm?.cause || ""}
            onChange={(e) => {
              setCreateInterventionForm((curr) => ({ ...curr, cause: e.target.value }));
            }}
          />
        </div>
        <p>cause : {createInterventionForm?.cause}</p>

        <div className="flex flex-col">
          <div className="relative border p-4">
            <label className="button primary block" htmlFor="media_files">
              Upload medias
            </label>
            <input
              style={{
                visibility: "hidden",
                position: "absolute",
              }}
              id="media_files"
              className="absolute hidden top-0 left-0 w-full h-full border border-green-300"
              type="file"
              multiple
              onChange={handleLoadTmpInterventionMedias}
            />
          </div>

          <div className="flex space-x-2">
            {tmpInterventionMedias.map((media, index) => (
              <div key={`tmpInterventionMedia-${index}`} className="flex flex-col">
                <img className="aspect-square max-w-[5rem]" src={URL.createObjectURL(media.file)} alt={media.file.name} />
                <p>{media.file.name}</p>
                <input
                  type="text"
                  onChange={(e) => {
                    const newTmpMedias = [...tmpInterventionMedias];
                    newTmpMedias[index].description = e.target.value;
                    setTmpInterventionMedias(newTmpMedias);
                  }}
                  value={media.description}
                />
              </div>
            ))}
          </div>
        </div>

        <button
          className="bg-teal-500 hover:bg-teal-700 text-white font-bold py-2 px-4 rounded disabled:bg-gray-500"
          disabled={
            !createInterventionForm?.cause || !createInterventionForm?.intervention_type || !createInterventionForm?.property_id
          }
          onClick={createIntervention}
        >
          Create intervention
        </button>
      </div>
      <hr className="my-4" />
      <div>
        <header>
          <h2>Listes des interventions</h2>

          <div className="flex flex-col space-y-2">
            {userInterventions.map((intervention) => (
              <InterventionCard
                key={`intervention-${intervention.intervention_id}`}
                intervention={intervention}
                refetchCallback={() => {
                  console.log("[refetchCallback] re-fetchInterventionList()");
                  initialFetches();
                }}
              />
            ))}
          </div>
        </header>

        <div>
          <h3>Interventions a venir</h3>
        </div>

        <hr className="my-4" />

        <div>
          <h3>Interventions en cours</h3>
        </div>

        <hr className="my-4" />

        <div>
          <h3>Interventions terminees</h3>
        </div>
      </div>
    </div>
  );
};

type InterventionMediaURLMap = { [filepath: string]: string };

type InterventionCardProps = {
  intervention: Intervention["Row"];
  refetchCallback?: () => any;
  children?: React.ReactNode;
};
function InterventionCard({ intervention, refetchCallback }: InterventionCardProps) {
  const [tmpQuotationFile, setTmpQuotationFile] = useState<File>(null);
  const [tmpInterventionBillFile, setTmpInterventionBillFile] = useState<File>(null);
  const [quotationFileURL, setQuotationFileURL] = useState("");
  const [interventionBillFileURL, setInterventionBillFileURL] = useState("");
  const [interventionMediaURLMap, setInterventionMediaURLMap] = useState<InterventionMediaURLMap>({});

  useEffect(() => {
    fetchInterventionFiles();

    return () => {
      console.log("revokedObjectURLs");
      URL.revokeObjectURL(quotationFileURL);
      URL.revokeObjectURL(interventionBillFileURL);

      for (const filepath in interventionMediaURLMap) {
        URL.revokeObjectURL(interventionMediaURLMap[filepath]);
      }
    };
  }, [intervention]);

  async function handleTmpQuotationFileUpload(e: React.ChangeEvent<HTMLInputElement>) {
    console.log("handleTmpQuotationFileUpload", e);
    const files: FileList = e.target.files;

    if (!files || files.length === 0) {
      throw new Error("You must select an image to upload.");
    }

    setTmpQuotationFile(files[0]);
  }

  async function handleDeleteIntervention() {
    await deleteInterventionById({ interventionId: intervention.intervention_id }).then(() => {
      refetchCallback?.();
    });
  }

  async function uploadQuotationFile(intervention: Intervention["Row"]) {
    if (!tmpQuotationFile) {
      throw new Error("You must select an image to upload.");
    }

    const filePath = await uploadInterventionFiles(
      intervention.intervention_id.toString(), // toString instead of String(interventionId) to intentionally throw an error if interventionId is not a string
      tmpQuotationFile,
      "quotation.pdf"
    );

    const updatedIntervention: Intervention["Update"] = {
      ...intervention,
      quotation_path: filePath,
      quotation_status: true,
    };

    if ("properties" in updatedIntervention) {
      delete updatedIntervention.properties;
    }

    await updateInterventionById({
      intervention_id: intervention.intervention_id,
      intervention: updatedIntervention,
    });
    setTmpQuotationFile(null);
    refetchCallback?.();
  }

  async function handleTmpInterventionBillFileUpload(e: React.ChangeEvent<HTMLInputElement>) {
    console.log("handleTmpInterventionBillFileUpload", e);
    const files: FileList = e.target.files;

    if (!files || files.length === 0) {
      throw new Error("You must select an image to upload.");
    }

    setTmpInterventionBillFile(files[0]);
  }

  async function uploadInterventionBillFile(intervention: Intervention["Row"]) {
    if (!tmpInterventionBillFile) {
      throw new Error("You must select an image to upload.");
    }

    const filePath = await uploadInterventionFiles(
      intervention.intervention_id.toString(), // toString instead of String(interventionId) to intentionally throw an error if interventionId is not a string
      tmpInterventionBillFile,
      "intervention_bill.pdf"
    );

    const updatedIntervention: Intervention["Update"] = {
      ...intervention,
      intervention_bill_path: filePath,
      intervention_bill_status: true,
    };

    if ("properties" in updatedIntervention) {
      delete updatedIntervention.properties;
    }

    await updateInterventionById({
      intervention_id: intervention.intervention_id,
      intervention: updatedIntervention,
    });
    setTmpInterventionBillFile(null);
    refetchCallback?.();
  }

  async function deleteQuotationFile(intervention: Intervention["Row"]) {
    if (!quotationFileURL) {
      throw new Error("No image to delete.");
    }

    await deleteInterventionFile(intervention.quotation_path);

    const updatedIntervention: Intervention["Update"] = {
      ...intervention,
      quotation_path: null,
      quotation_status: null,
    };

    if ("properties" in updatedIntervention) {
      delete updatedIntervention.properties;
    }

    await updateInterventionById({
      intervention_id: intervention.intervention_id,
      intervention: updatedIntervention,
    });
    setQuotationFileURL("");
    refetchCallback?.();
  }

  async function deleteInterventionBillFile(intervention: Intervention["Row"]) {
    if (!interventionBillFileURL) {
      throw new Error("No image to delete.");
    }

    await deleteInterventionFile(intervention.intervention_bill_path);

    const updatedIntervention: Intervention["Update"] = {
      ...intervention,
      intervention_bill_path: null,
      intervention_bill_status: null,
    };

    if ("properties" in updatedIntervention) {
      delete updatedIntervention.properties;
    }

    await updateInterventionById({
      intervention_id: intervention.intervention_id,
      intervention: updatedIntervention,
    });
    setInterventionBillFileURL("");
    refetchCallback?.();
  }

  async function getInterventionFile(filename: string) {
    const blob = await downloadInterventionFile(filename);
    const file = new Blob([blob], { type: "application/pdf" });
    const fileURL = URL.createObjectURL(file);

    console.log("[getInterventionFile]", { filename, blob, fileURL });
    return fileURL;
  }

  async function fetchInterventionFiles() {
    async function _fetchFixedFiles() {
      return await Promise.all([
        intervention.quotation_path && getInterventionFile(intervention.quotation_path),
        intervention.intervention_bill_path && getInterventionFile(intervention.intervention_bill_path),
      ]);
    }

    async function _fetchInterventionMediaFiles() {
      const _interventionMediaURLs: { filepath: string; url: string }[] = await Promise.all(
        intervention.intervention_medias.map(async (media: MediaWithDescription) => {
          return {
            filepath: media.filepath,
            url: await getInterventionFile(media.filepath),
          };
        })
      );

      return _interventionMediaURLs.reduce((acc, curr) => {
        acc[curr.filepath] = curr.url;
        return acc;
      }, {} as InterventionMediaURLMap);
    }

    const [[_quotationFileURL, _interventionBillFileURL], _interventionMediaURLMap] = await Promise.all([
      await _fetchFixedFiles(),
      await _fetchInterventionMediaFiles(),
    ]);

    setQuotationFileURL(_quotationFileURL);
    setInterventionBillFileURL(_interventionBillFileURL);
    setInterventionMediaURLMap(_interventionMediaURLMap);
  }

  return (
    <div className="border p-4">
      <div className="grid grid-cols-4 mb-4">
        {/* base info */}
        <p>intervention_id : {intervention.intervention_id}</p>
        <p>property_id : {intervention.property_id}</p>
        <p>intervention_type : {intervention.intervention_type}</p>
        <p>cause : {intervention.cause}</p>
        <p>created_at : {intervention.created_at}</p>
      </div>
      <div className="grid grid-cols-4">
        <div>
          <p>declaration : OK</p>
          <p>review_status : {intervention.review_status ?? "null"}</p>
        </div>

        <div>
          <p>quotation_path : {intervention.quotation_path ?? "null"}</p>
          <p>quotation_status : {String(intervention.quotation_status)}</p>
          <p>quotation_owner_validation : {String(intervention.quotation_owner_validation)}</p>

          <div className="border m-2 p-2 flex flex-col">
            <p>Upload quotation pdf</p>
            <input id="quotation_file" type="file" accept="application/pdf" onChange={handleTmpQuotationFileUpload} />

            <div className="max-w-[5rem]">
              {tmpQuotationFile && <embed src={URL.createObjectURL(tmpQuotationFile)} type="application/pdf" />}
            </div>

            <button
              className="bg-teal-500 hover:bg-teal-700 text-white font-bold py-2 px-4 rounded disabled:bg-gray-500"
              disabled={!tmpQuotationFile}
              onClick={() => uploadQuotationFile(intervention)}
            >
              Upload quotation file
            </button>

            <p>uploaded quotation pdf :</p>
            {quotationFileURL && <embed src={quotationFileURL} type="application/pdf" />}
            <button
              className="bg-red-500 hover:bg-red-700 text-white font-bold py-2 px-4 rounded disabled:bg-gray-500"
              disabled={!quotationFileURL}
              onClick={() => deleteQuotationFile(intervention)}
            >
              Delete quotation pdf
            </button>
          </div>
        </div>

        <div>
          <p>intervention_datetime : {intervention.intervention_datetime ?? "null"}</p>
          <p>intervention_status : {String(intervention.intervention_status)}</p>
        </div>

        <div>
          <p>intervention_bill_path : {intervention.intervention_bill_path ?? "null"}</p>
          <p>intervention_bill_status : {String(intervention.intervention_bill_status)}</p>
          <p>intervention_bill_owner_validation : {String(intervention.intervention_bill_owner_validation)}</p>
          <p>payment_status : {String(intervention.payment_status)}</p>
          <p>payment_id : {intervention.payment_id ?? "null"}</p>

          <div className="border m-2 p-2 flex flex-col">
            <p>Upload intervention bill pdf</p>
            <input
              id="intervention_bile_file"
              type="file"
              accept="application/pdf"
              onChange={handleTmpInterventionBillFileUpload}
            />

            <div className="max-w-[5rem]">
              {tmpInterventionBillFile && <embed src={URL.createObjectURL(tmpInterventionBillFile)} type="application/pdf" />}
            </div>

            <button
              className="bg-teal-500 hover:bg-teal-700 text-white font-bold py-2 px-4 rounded disabled:bg-gray-500"
              disabled={!tmpInterventionBillFile}
              onClick={() => uploadInterventionBillFile(intervention)}
            >
              Upload intervention bill file
            </button>

            <p>uploaded intervention bill pdf : {interventionBillFileURL}</p>
            {interventionBillFileURL && <embed src={interventionBillFileURL} type="application/pdf" />}
            <button
              className="bg-red-500 hover:bg-red-700 text-white font-bold py-2 px-4 rounded disabled:bg-gray-500"
              disabled={!interventionBillFileURL}
              onClick={() => deleteInterventionBillFile(intervention)}
            >
              Delete intervention bill pdf
            </button>
          </div>
        </div>
      </div>
      <div>
        <p>Interventions medias</p>

        <div className="flex space-x-2">
          {intervention.intervention_medias.map((media: MediaWithDescription) => (
            <div key={`intervention_medias-${media.description}-${media.filepath}`}>
              <img className="aspect-square max-w-[10rem]" src={interventionMediaURLMap[media.filepath]} alt={media.filepath} />
              <p>{media.description}</p>
            </div>
          ))}
        </div>
      </div>
      <footer>
        <button className="bg-red-700" onClick={handleDeleteIntervention}>
          Delete
        </button>
      </footer>
    </div>
  );
}

export default CreateInterventionPage;
