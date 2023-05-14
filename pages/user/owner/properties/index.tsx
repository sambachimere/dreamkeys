import { AuthGuard } from "@/layouts/AuthGuard";
import {
  createProperties,
  deleteProperties,
  getPropertyMediaSrc,
  getUserProperties,
  Properties,
  PropertiesWithAllRelations,
  updateProperties,
  uploadPropertyMediaFiles,
} from "@/services/PropertiesService";
import { usePropertiesStore } from "@/stores/PropertiesStore";
import { PropertyMedia } from "@/types/database/PropertyMedia";
import {
  DOCUMENT_STATUS_CRITICITY_MAP,
  DocumentStatus,
  getDocumentStatusCount,
  getPropertyDocumentsHighestStatus,
  getPropertyDocumentsStatusMap,
} from "@/utils/PropertiesDocumentsUtils";
import { InfosStatus, getPropertyInfosStatus } from "@/utils/PropertiesUtils";
import { classNames } from "@/utils/classNames";
import { SUPABASE_PUBLIC_STORAGE_URL } from "@/utils/supabase";
import { ChevronRightIcon } from "@heroicons/react/20/solid";
import { CheckCircleIcon, ClockIcon, ExclamationCircleIcon, XCircleIcon, XMarkIcon } from "@heroicons/react/24/outline";
import { MagnifyingGlassIcon, PlusIcon } from "@heroicons/react/24/outline";
import { useSession } from "@supabase/auth-helpers-react";
import type { NextPage } from "next";
import Link from "next/link";
import { useEffect, useState } from "react";

const INITIAL_CREATE_PROPERTY_FORM_VALUE: Properties["Insert"] = {
  owner_id: "",
  address: "",
  construction_year: 0,
  floor_count: 0,
  floor_nb: 0,
  surface: 0,
  price: 0,
  has_cellar: false,
  has_elevator: false,
  has_garage: false,
  has_terrace: false,
  property_medias: [],
};

const PropertiesPage: NextPage = () => {
  const session = useSession();
  const [userProperties, fetchUserProperties] = usePropertiesStore((state) => [state.userProperties, state.fetchUserProperties]);

  const [tmpPropertyImageFiles, setTmpPropertyImageFiles] = useState<File[]>([]);
  const [createPropertyForm, setCreatePropertyForm] = useState<Properties["Insert"]>({
    ...INITIAL_CREATE_PROPERTY_FORM_VALUE,
  });
  const [updatePropertyForm, setUpdatePropertyForm] = useState<Properties["Update"] | null>(null);
  const [updatingFormId, setUpdatingFormId] = useState(null);

  // Loading states
  const [isTmpFileUploading, setIsTmpFileUploading] = useState(false);

  useEffect(() => {
    if (!session?.user?.id) {
      return;
    }

    retrieveUserProperties();
  }, [session]);

  async function retrieveUserProperties() {
    if (!session?.user?.id) {
      console.warn("No active session");
      return;
    }

    fetchUserProperties({ userId: session.user.id });
  }

  async function deleteUserProperties(propertyId: Properties["Row"]["property_id"]) {
    await deleteProperties({ propertyId }).then(() => retrieveUserProperties());
  }

  function toggleUpdateProperty(property: Properties["Row"]) {
    setUpdatingFormId(property?.property_id ?? null);
    setUpdatePropertyForm({ ...(property ?? { ...INITIAL_CREATE_PROPERTY_FORM_VALUE }) });
  }

  function handleCreateFormChange(key: keyof Properties["Insert"], value: any) {
    if (!(key in createPropertyForm)) {
      return console.log(`Key ${key} does not exist in creation form`);
    }

    setCreatePropertyForm((prev) => ({ ...prev, [key]: value }));
  }

  function handleUpdateFormChange(key: keyof Properties["Insert"], value: any) {
    if (!(key in updatePropertyForm)) {
      return console.log(`Key ${key} does not exist in creation form`);
    }

    setUpdatePropertyForm((prev) => ({ ...prev, [key]: value }));
  }

  async function handleLoadTmpPropertyImageFile(e: React.ChangeEvent<HTMLInputElement>) {
    try {
      setIsTmpFileUploading(true);

      if (!e.target.files || e.target.files.length === 0) {
        throw new Error("You must select an image to upload.");
      }

      const file = e.target.files[0];
      setTmpPropertyImageFiles((prev) => [...prev, file]);
    } catch (error) {
      // alert("Error uploading avatar!");
      console.warn(error);
    } finally {
      setIsTmpFileUploading(false);
    }
  }

  async function handleCreateFormSubmit(e: React.FormEvent) {
    e.preventDefault();

    if (!session.user.id) {
      return console.warn("No active session");
    }

    // Upload files before insert new property
    const _property_medias: PropertyMedia[] = await Promise.all(
      tmpPropertyImageFiles.map(async (file) => {
        // catch error and output only uploaded files
        try {
          const uploadedFilePath = await uploadPropertyMediaFiles(session.user.id, file);

          const _property_media: PropertyMedia = {
            image_filepath: uploadedFilePath || "",
            description: "image description",
          };

          return _property_media;
        } catch (e) {
          console.warn(e);
        }
      })
    );

    const propertyToInsert: Properties["Insert"] = {
      ...createPropertyForm,
      property_medias: _property_medias.filter((item) => !!item), // * to trim null element is some uploads failed
    };

    console.log("[handleCreateFormSubmit] insert", propertyToInsert);

    await createProperties({
      userId: session.user.id,
      properties: [propertyToInsert],
    }).then(() => {
      setCreatePropertyForm({ ...INITIAL_CREATE_PROPERTY_FORM_VALUE });
      setTmpPropertyImageFiles([]);
      retrieveUserProperties();
    });
  }

  async function handleUpdateUserProperties() {
    await updateProperties({
      userId: session.user.id,
      property: updatePropertyForm,
    }).then(() => {
      setUpdatingFormId(null);
      setUpdatePropertyForm({ ...INITIAL_CREATE_PROPERTY_FORM_VALUE });
      retrieveUserProperties();
    });
  }

  return (
    <AuthGuard>
      <div className="p-4">
        <header className="mb-8">
          <h2 className="text-4xl">Information sur mes logements</h2>
        </header>

        <div className="mb-6">
          <button className="flex items-center gap-2 ">
            <div className="w-fit p-1 bg-orange-500 rounded-full text-white">
              <PlusIcon className="w-6" />
            </div>
            <p>Confier un logement en location ou gestion a Dreamkeys</p>
          </button>
        </div>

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

        {/* Properties list */}
        <div className="flex flex-col gap-4 py-8">
          {userProperties.map((property) => (
            <PropertyCard key={property.property_id} property={property} />
          ))}
        </div>

        {/* LEGACY TO REMOVE */}
        <div className="p-4">
          <h3>Add a property</h3>

          <form onSubmit={handleCreateFormSubmit}>
            <div className="grid grid-cols-5 gap-2">
              <div>
                <label htmlFor="address_create_input">address</label>
                <input
                  type="text"
                  id="address_create_input"
                  value={createPropertyForm.address}
                  onChange={(e) => handleCreateFormChange("address", e.target.value)}
                />
              </div>

              <div>
                <label htmlFor="construction_year_create_input">construction_year</label>
                <input
                  type="number"
                  id="construction_year_create_input"
                  value={createPropertyForm.construction_year}
                  onChange={(e) => handleCreateFormChange("construction_year", e.target.value)}
                />
              </div>

              <div>
                <label htmlFor="floor_count_create_input">floor_count</label>
                <input
                  type="number"
                  id="floor_count_create_input"
                  value={createPropertyForm.floor_count}
                  onChange={(e) => handleCreateFormChange("floor_count", e.target.value)}
                />
              </div>

              <div>
                <label htmlFor="floor_nb_create_input">floor_nb</label>
                <input
                  type="text"
                  id="floor_nb_create_input"
                  value={createPropertyForm.floor_nb}
                  onChange={(e) => handleCreateFormChange("floor_nb", e.target.value)}
                />
              </div>

              <div>
                <label htmlFor="price_create_input">price</label>
                <input
                  type="number"
                  id="price_create_input"
                  value={createPropertyForm.price}
                  onChange={(e) => handleCreateFormChange("price", e.target.value)}
                />
              </div>

              <div>
                <label htmlFor="surface_create_input">surface</label>
                <input
                  type="number"
                  id="surface_create_input"
                  value={createPropertyForm.surface}
                  onChange={(e) => handleCreateFormChange("surface", e.target.value)}
                />
              </div>
            </div>

            <button type="submit" className="bg-lime-600">
              Create
            </button>
          </form>
        </div>
        {/*
        <hr />

        <div>
          <h3>List of properties</h3>

          {userProperties.map((property) => (
            <div key={property.property_id} className="overflow-hidden rounded-lg bg-white shadow">
              <div className="border px-4 py-5 sm:p-6">
                <Link
                  href={{
                    pathname: `/user/owner/properties/${property.property_id}`,
                  }}
                >
                  <div>
                    <div className="grid grid-cols-4 gap-4">
                      <div className="grid grid-cols-2 gap-2">
                        <p className="justify-self-end">property_id :</p>
                        <p>{property.property_id}</p>
                        {updatingFormId === property.property_id && (
                          <input type="text" value={updatePropertyForm?.property_id} disabled />
                        )}
                      </div>
                      <div className="grid grid-cols-2 gap-2">
                        <p className="justify-self-end">owner_id :</p>
                        <p>{property.owner_id}</p>
                        {updatingFormId === property.property_id && (
                          <input type="text" value={updatePropertyForm?.owner_id} disabled />
                        )}
                      </div>
                      <div className="grid grid-cols-2 gap-2">
                        <p className="justify-self-end">address :</p>
                        <p>{property.address}</p>
                        {updatingFormId === property.property_id && (
                          <input
                            type="text"
                            value={updatePropertyForm?.address}
                            onChange={(e) => handleUpdateFormChange("address", e.target.value)}
                          />
                        )}
                      </div>
                      <div className="grid grid-cols-2 gap-2">
                        <p className="justify-self-end">construction_year :</p>
                        <p>{property.construction_year}</p>
                        {updatingFormId === property.property_id && (
                          <input
                            type="text"
                            value={updatePropertyForm?.construction_year}
                            onChange={(e) => handleUpdateFormChange("construction_year", e.target.value)}
                          />
                        )}
                      </div>
                      <div className="grid grid-cols-2 gap-2">
                        <p className="justify-self-end">floor_count :</p>
                        <p>{property.floor_count}</p>
                        {updatingFormId === property.property_id && (
                          <input
                            type="text"
                            value={updatePropertyForm?.floor_count}
                            onChange={(e) => handleUpdateFormChange("floor_count", e.target.value)}
                          />
                        )}
                      </div>
                      <div className="grid grid-cols-2 gap-2">
                        <p className="justify-self-end">floor_nb :</p>
                        <p>{property.floor_nb}</p>
                        {updatingFormId === property.property_id && (
                          <input
                            type="text"
                            value={updatePropertyForm?.floor_nb}
                            onChange={(e) => handleUpdateFormChange("floor_nb", e.target.value)}
                          />
                        )}
                      </div>
                      <div className="grid grid-cols-2 gap-2">
                        <p className="justify-self-end">surface :</p>
                        <p>{property.surface}</p>
                        {updatingFormId === property.property_id && (
                          <input
                            type="text"
                            value={updatePropertyForm?.surface}
                            onChange={(e) => handleUpdateFormChange("surface", e.target.value)}
                          />
                        )}
                      </div>
                      <div className="grid grid-cols-2 gap-2">
                        <p className="justify-self-end">price :</p>
                        <p>{property.price}</p>
                        {updatingFormId === property.property_id && (
                          <input
                            type="text"
                            value={updatePropertyForm?.price}
                            onChange={(e) => handleUpdateFormChange("price", e.target.value)}
                          />
                        )}
                      </div>
                      <div className="grid grid-cols-2 gap-2">
                        <p className="justify-self-end">has_cellar :</p>
                        <p>{String(property.has_cellar)}</p>
                        {updatingFormId === property.property_id && (
                          <input
                            type="checkbox"
                            checked={updatePropertyForm?.has_cellar}
                            onChange={(e) => handleUpdateFormChange("has_cellar", !updatePropertyForm?.has_cellar)}
                          />
                        )}
                      </div>
                      <div className="grid grid-cols-2 gap-2">
                        <p className="justify-self-end">has_elevator :</p>
                        <p>{String(property.has_elevator)}</p>
                        {updatingFormId === property.property_id && (
                          <input
                            type="checkbox"
                            checked={updatePropertyForm?.has_elevator}
                            onChange={(e) => handleUpdateFormChange("has_elevator", !updatePropertyForm?.has_elevator)}
                          />
                        )}
                      </div>
                      <div className="grid grid-cols-2 gap-2">
                        <p className="justify-self-end">has_garage :</p>
                        <p>{String(property.has_garage)}</p>
                        {updatingFormId === property.property_id && (
                          <input
                            type="checkbox"
                            checked={updatePropertyForm?.has_garage}
                            onChange={(e) => handleUpdateFormChange("has_garage", !updatePropertyForm?.has_garage)}
                          />
                        )}
                      </div>
                      <div className="grid grid-cols-2 gap-2">
                        <p className="justify-self-end">has_terrace :</p>
                        <p>{String(property.has_terrace)}</p>
                        {updatingFormId === property.property_id && (
                          <input
                            type="checkbox"
                            checked={updatePropertyForm?.has_terrace}
                            onChange={(e) => handleUpdateFormChange("has_terrace", !updatePropertyForm?.has_terrace)}
                          />
                        )}
                      </div>
                    </div>

                    <div>
                      <h3>images</h3>
                      <div className="flex gap-2">
                        {property.property_medias.map((media: PropertyMedia, index) => {
                          return (
                            media && (
                              <div key={`${media.image_filepath}-${index}`} className="border">
                                <p>{media.image_filepath}</p>
                                <p>{media.description}</p>

                                <div className="w-[15rem] aspect-video">
                                  <img src={getPropertyMediaSrc(media)} alt="" />
                                </div>
                              </div>
                            )
                          );
                        })}
                      </div>
                    </div>
                  </div>
                </Link>
                <div className="flex gap-2">
                  <button className="bg-red-700" onClick={() => deleteUserProperties(property.property_id)}>
                    Delete
                  </button>
                  <button className="bg-yellow-700" onClick={() => toggleUpdateProperty(property)}>
                    Update
                  </button>
                  {updatingFormId === property.property_id && (
                    <>
                      <button className="bg-yellow-700" onClick={() => toggleUpdateProperty(null)}>
                        Cancel
                      </button>
                      <button className="bg-yellow-700" onClick={() => handleUpdateUserProperties()}>
                        Validate
                      </button>
                    </>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
        */}
      </div>
    </AuthGuard>
  );
};

export default PropertiesPage;

export function PropertyCard({ property }: { property: PropertiesWithAllRelations }) {
  const [infosStatus, setInfosStatus] = useState<InfosStatus>({
    documents: false,
    medias: false,
  });

  useEffect(() => {
    getCurrentPropertyInfoStatus(property);
  }, [property]);

  function getCurrentPropertyInfoStatus(property: PropertiesWithAllRelations) {
    const _infosStatus = getPropertyInfosStatus(property);
    setInfosStatus(_infosStatus);
  }

  const _InfosStatusBadge = () => {
    const { documents, medias } = infosStatus;

    if (documents && medias) {
      return (
        <div className="px-4 py-2 w-fit h-fit flex items-center justify-center gap-2 text-green-500 border border-green-500 rounded-full">
          <CheckCircleIcon className="h-6" />
          <p>Complet</p>
        </div>
      );
    }

    if (!documents) {
      return (
        <div className="px-4 py-2 w-fit h-fit flex items-center justify-center gap-2 text-red-500 border border-red-500 rounded-full">
          <ExclamationCircleIcon className="h-6" />
          <p>Incomplet</p>
        </div>
      );
    }

    if (!medias) {
      return (
        <div className="px-4 py-2 w-fit h-fit flex items-center justify-center gap-2 text-red-500 border border-red-500 rounded-full">
          <ClockIcon className="h-6" />
          <p>En attente</p>
        </div>
      );
    }
  };

  return (
    <div className="overflow-hidden rounded-lg bg-white shadow-shadowDK">
      <div className="flex [&>*]:p-4">
        {/* Properties details */}
        <div className="w-full flex flex-col justify-between gap-4">
          <div className="flex gap-4">
            <div className="w-64 aspect-[4/3] flex border overflow-hidden">
              {/* Properties photos */}
              {property.property_medias.map((propertyMedia: PropertyMedia) => (
                <div key={propertyMedia.image_filepath} className="h-full">
                  <img src={getPropertyMediaSrc(propertyMedia)} alt="" />
                </div>
              ))}
            </div>

            <div className="flex flex-col justify-between">
              {/* Properties details */}
              <div>
                <p className="text-greenDK text-xl">{property.address}</p>
                <p className="text-lg">
                  {property.surface.toLocaleString("fr")} m² - {property.price.toLocaleString("fr")} €{" "}
                </p>
                <p className="text-lg text-grayDK">
                  {property.floor_nb} {property.floor_nb ? "étage" : ""}
                </p>
              </div>

              {/* Properties notif/alerts ("missing information/documents") */}
              {!infosStatus.documents && (
                <div className="flex items-center text-red-500">
                  <XMarkIcon className="h-4" />
                  <p className="text-sm font-semibold">En attente d'informations manquantes</p>
                </div>
              )}
            </div>
          </div>
          <div>
            <button className="flex items-end text-greenDK" onClick={() => alert("Show Mandat")}>
              <ChevronRightIcon className="h-6" />
              <p className="underline">Voir le mandat</p>
            </button>
          </div>
        </div>

        <div className="w-1/2 flex flex-col justify-between border-l-2 border-lightGrayDK">
          <div className="flex justify-between items-center">
            <p className="font-semibold">Information sur le logement</p>
            <_InfosStatusBadge />
          </div>

          {!infosStatus.documents && (
            <div className="text-sm">
              <p>Veuillez completer vos informations pour permettre la mise en location</p>
            </div>
          )}

          <Link href={`/user/owner/properties/${property.property_id}`}>
            {infosStatus.documents ? (
              <button className="w-full px-4 py-2 bg-greenDK rounded-full text-white">Voir les informations</button>
            ) : (
              <button className="w-full px-4 py-2 bg-orange-500 rounded-full text-white">Completer les informations</button>
            )}
          </Link>
        </div>

        {/* ? TODO conditional - Properties documents status */}
        <PropertyDocumentStatus property={property} />
      </div>
    </div>
  );
}

export function PropertyDocumentStatus({ property }: { property: PropertiesWithAllRelations }) {
  const [highestDocumentStatus, setHighestDocumentStatus] = useState<DocumentStatus>(DocumentStatus.MISSING);
  const [documentStatusCounts, setDocumentStatusCounts] = useState<{ [key in DocumentStatus]?: number }>({
    [DocumentStatus.MISSING]: 0,
    [DocumentStatus.PENDING]: 0,
    [DocumentStatus.APPROVED]: 0,
    [DocumentStatus.REJECTED]: 0,
  });

  useEffect(() => {
    getCurrentPropertyDocumentsStatus(property);
  }, [property]);

  function getCurrentPropertyDocumentsStatus(property: PropertiesWithAllRelations) {
    const propertyDocumentsStatusMap = getPropertyDocumentsStatusMap(property.properties_documents[0]);
    const _documentStatusCounts = getDocumentStatusCount(propertyDocumentsStatusMap);
    const _propertyDocumentsHighestStatus = getPropertyDocumentsHighestStatus(propertyDocumentsStatusMap);

    console.log({
      propertyId: property.property_id,
      _propertyDocumentsHighestStatus,
    });

    setDocumentStatusCounts(_documentStatusCounts);
    setHighestDocumentStatus(_propertyDocumentsHighestStatus);
  }

  const _DocumentStatusBadge = () => {
    if (documentStatusCounts[DocumentStatus.MISSING] > 0) {
      return (
        <div className="px-4 py-2 w-fit h-fit flex items-center justify-center gap-2 text-red-500 border border-red-500 rounded-full">
          <ExclamationCircleIcon className="h-6" />
          <p>Incomplet</p>
        </div>
      );
    }

    if (documentStatusCounts[DocumentStatus.PENDING] > 0) {
      return (
        <div className="px-4 py-2 w-fit h-fit flex items-center justify-center gap-2 text-yellow-500 border border-yellow-500 rounded-full">
          <ClockIcon className="h-6" />
          <p>En attente</p>
        </div>
      );
    }

    if (documentStatusCounts[DocumentStatus.REJECTED] > 0) {
      return (
        <div className="px-4 py-2 w-fit h-fit flex items-center justify-center gap-2 text-red-500 border border-red-500 rounded-full">
          <XCircleIcon className="h-6" />
          <p>Rejeté</p>
        </div>
      );
    }
  };

  return (
    <div className="w-1/2 flex flex-col justify-between border-l-2 border-lightGrayDK">
      <div className="flex justify-between items-center">
        <p className="font-semibold">Statut du dossier</p>
        <_DocumentStatusBadge />
      </div>

      <div className="grid grid-rows-3 gap-1 py-4 [&>*]:flex [&>*]:items-center text-sm">
        {documentStatusCounts[DocumentStatus.MISSING] > 0 && (
          <p className="h-full border-l-2 border-orange-500 pl-4">
            {documentStatusCounts[DocumentStatus.MISSING]} Documents manquants
          </p>
        )}
        {documentStatusCounts[DocumentStatus.PENDING] > 0 && (
          <p className="h-full border-l-2 border-blue-500 pl-4">
            {documentStatusCounts[DocumentStatus.PENDING]} Documents en verifications
          </p>
        )}
        {documentStatusCounts[DocumentStatus.REJECTED] > 0 && (
          <p className="h-full border-l-2 border-red-500 pl-4">
            {documentStatusCounts[DocumentStatus.REJECTED]} Documents rejectés
          </p>
        )}
      </div>

      <Link href={`/user/owner/properties/${property.property_id}`}>
        {DOCUMENT_STATUS_CRITICITY_MAP[highestDocumentStatus] > 1 ? (
          // STATUS MISSING OR REJECTED
          <button className="w-full px-4 py-2 bg-orange-500 rounded-full text-white">Uploader justificatifs</button>
        ) : (
          // STATUS APPROVED OR PENDING
          <button className="w-full px-4 py-2 bg-greenDK rounded-full text-white">Voir les justificatifs</button>
        )}
      </Link>
    </div>
  );
}
