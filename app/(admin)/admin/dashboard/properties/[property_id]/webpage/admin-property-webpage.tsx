"use client";

import { useEffect, useState } from "react";

import { MagnifyingGlassIcon, MinusCircleIcon, PlusCircleIcon, TrashIcon, XCircleIcon } from "@heroicons/react/24/outline";
import Link from "next/link";
import { createClient } from "@/lib/supabase/client";
import { useRouter } from "next/navigation";
import FsLightbox from "fslightbox-react";

import { trimPropertiesRelations } from "@/lib/PropertiesUtils";
import { Properties, PropertiesWithAllRelations, getPropertyMediaSrc } from "@/services/client/properties-service";
import { PropertyFeatures } from "@/types/database/Properties/PropertyFeatures";
import { PropertyChargesDetails } from "@/types/database/Properties/PropertyChargesDetails";
import { PropertyFurnitureAndEquipment } from "@/types/database/Properties/PropertyFurnitureAndEquipment";
import { PropertyEnergyExpenses } from "@/types/database/Properties/PropertyEnergyExpenses";
import { PropertyMeasures } from "@/types/database/Properties/PropertyMeasures";
import { PropertyNearbyTransports, PropertyTransportTypes } from "@/types/database/Properties/PropertyNearbyTransports";

import { Table, TableBody, TableCaption, TableCell, TableHead, TableHeader, TableRow } from "@/components/UI/table";
import { Card } from "@/components/UI/card";
import { classNames } from "@/lib/classNames";
import { PropertyStates } from "@/types/database/OwnerOnboarding/PropertyStates";
import { Switch } from "@/components/UI/switch";
import { PropertyMedia } from "@/types/database/PropertyMedia";

import { UppyUploader } from "@/components/uppy";
import { Lookup } from "@/types/lib/HERE/lookup";
import { GeoSearch } from "@/components/UI/geo-search";

export function AdminPropertyWebpage({ property }: { property: PropertiesWithAllRelations }) {
  const supabase = createClient();
  const router = useRouter();
  const [propertyData, setPropertyData] = useState<PropertiesWithAllRelations>(property);
  const [fileImages, setFileImages] = useState([]);
  const [generalFeatures, setGeneralFeatures] = useState<PropertyFeatures>(property.general_features as PropertyFeatures);
  const [chargesDetails, setChargesDetails] = useState<PropertyChargesDetails>(
    property.charges_details as PropertyChargesDetails
  );
  const [furnitureAndEquipment, setFurnitureAndEquipment] = useState<PropertyFurnitureAndEquipment>(
    property.furniture_and_equipment as PropertyFurnitureAndEquipment
  );
  const [energyExpenses, setEnergyExpenses] = useState<PropertyEnergyExpenses>(
    property.energy_expenses as PropertyEnergyExpenses
  );
  const [measures, setMeasures] = useState<PropertyMeasures>(property.measures as PropertyMeasures);
  const [metro, setMetro] = useState<PropertyNearbyTransports>({} as PropertyNearbyTransports);
  const [bus, setBus] = useState<PropertyNearbyTransports>({} as PropertyNearbyTransports);
  const [train, setTrain] = useState<PropertyNearbyTransports>({} as PropertyNearbyTransports);
  const [nearbyTransports, setNearbyTransports] = useState<PropertyNearbyTransports[]>(
    property.nearby_transports as PropertyNearbyTransports[]
  );

  const [lightboxController, setLightboxController] = useState({
    toggler: false,
    slide: 1,
  });

  useEffect(() => {
    console.log("propertyData", { propertyData });
    const fetchFileUrls = async () => {
      const { data, error } = await supabase.storage.from("properties").list(String(propertyData.property_id));
      // console.log("fetchFileImages 0", { data });

      if (error) {
        console.error(error.message);
        return;
      }

      const images = data.map((file) => {
        const filePath = `${propertyData.property_id}/${file.name}`;
        const _url = `${process.env.NEXT_PUBLIC_SUPABASE_URL}/storage/v1/object/public/properties/${propertyData.property_id}/${file.name}`;
        return { filePath, url: _url };
      });

      // console.log("fetchFileImages images", { images });

      setFileImages(images);
    };

    fetchFileUrls();
  }, [propertyData]);

  useEffect(() => {
    console.log("chargesDetails: ", chargesDetails);
  }, [chargesDetails]);

  async function updatePropertyData(overrides = {}) {
    try {
      const updatedData = {
        ...trimPropertiesRelations(propertyData),
        general_features: generalFeatures,
        charges_details: chargesDetails,
        furniture_and_equipment: furnitureAndEquipment,
        energy_expenses: energyExpenses,
        measures: measures,
        nearby_transports: nearbyTransports,
        ...overrides,
      };

      const response = await fetch("/api/admin/update-property", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ property: updatedData }),
      });

      if (!response.ok) {
        throw new Error("Failed to update property");
      }

      const { updatedProperty } = await response.json();
      setPropertyData(updatedProperty);
      alert("Property updated");
    } catch (error) {
      console.error("Error updating property: ", error);
      alert("Error updating property");
    }
  }

  async function publishProperty() {
    await updatePropertyData({ published: !propertyData.published });
  }

  async function updateProperty() {
    await updatePropertyData();
  }

  function toggleLightboxOnSlide(index: number) {
    setLightboxController({
      toggler: !lightboxController.toggler,
      slide: index + 1,
    });
  }

  async function handleMediasDelete(filePath: string) {
    if (!fileImages) {
      console.warn("No property medias");
      return;
    }

    try {
      const response = await fetch("/api/admin/delete-property-media-file", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ filePath }),
      });

      if (!response.ok) {
        throw new Error("Failed to delete media");
      }

      const updatedMedias = propertyData.property_medias.filter((media: PropertyMedia) => media.image_filepath !== filePath);
      await updatePropertyData({ property_medias: updatedMedias });
    } catch (error) {
      console.error("Error deleting media: ", error);
      alert("Error deleting media");
    }
  }

  async function handleFilesUpload(filePaths) {
    const newMedias = filePaths.map((filePath) => ({
      image_filepath: filePath,
      description: "",
    }));

    const updatedMedias = [...propertyData.property_medias, ...newMedias];
    await updatePropertyData({ property_medias: updatedMedias });
  }

  function handleLookupResult(lookupResult: Lookup) {
    if (!lookupResult?.position) return;

    // console.log("handleLookupResult", { lookupResult });

    setPropertyData((curr) => ({
      ...curr,
      address: lookupResult.address.label,
      geo_coords: { ...lookupResult.position },
    }));
  }

  // async function publishProperty() {
  //   try {
  //     // setIsLoading(true);
  //     const _trimmedProperty: Properties["Update"] = {
  //       ...trimPropertiesRelations(propertyData),
  //       general_features: generalFeatures,
  //       charges_details: chargesDetails,
  //       furniture_and_equipment: furnitureAndEquipment,
  //       energy_expenses: energyExpenses,
  //       measures: measures,
  //       nearby_transports: nearbyTransports,
  //       published: !propertyData.published,
  //     };

  //     // console.log("updateProperty", { _trimmedProperty });

  //     const res = await fetch("/api/admin/update-property", {
  //       method: "POST",
  //       headers: new Headers({ "Content-Type": "application/json" }),
  //       credentials: "same-origin",
  //       body: JSON.stringify({
  //         property: _trimmedProperty,
  //       }),
  //     });

  //     if (!res.ok) {
  //       console.log("Error in updateProperty", { res });
  //       throw Error(res.statusText);
  //     }

  //     const { updatedProperty } = await res.json();

  //     // console.log("updateDProperty", { updatedProperty });

  //     setPropertyData(updatedProperty);
  //   } catch (error) {
  //     console.error("updateProperty error: ", error);
  //     return alert((error as Error)?.message);
  //   }
  // }

  // async function updateProperty() {
  //   try {
  //     // setIsLoading(true);
  //     const _trimmedProperty: Properties["Update"] = {
  //       ...trimPropertiesRelations(propertyData),
  //       general_features: generalFeatures,
  //       charges_details: chargesDetails,
  //       furniture_and_equipment: furnitureAndEquipment,
  //       energy_expenses: energyExpenses,
  //       measures: measures,
  //       nearby_transports: nearbyTransports,
  //     };

  //     console.log("updateProperty", { _trimmedProperty });

  //     const res = await fetch("/api/admin/update-property", {
  //       method: "POST",
  //       headers: new Headers({ "Content-Type": "application/json" }),
  //       credentials: "same-origin",
  //       body: JSON.stringify({
  //         property: _trimmedProperty,
  //       }),
  //     });

  //     if (!res.ok) {
  //       console.log("Error in updateProperty", { res });
  //       throw Error(res.statusText);
  //     }

  //     const { updatedProperty } = await res.json();

  //     console.log("updateDProperty", { updatedProperty });

  //     setPropertyData(updatedProperty);
  //     alert("Property updated");
  //   } catch (error) {
  //     console.error("updateProperty error: ", error);
  //     return alert((error as Error)?.message);
  //   } finally {
  //     // setIsLoading(false);
  //     // setOpenSuccessfullTransactionModal(true);
  //   }
  // }

  // async function handleMediasDelete(filePath: string) {
  //   if (!fileImages) {
  //     return console.warn("No property medias");
  //   }

  //   try {
  //     // await deletePropertyImage(filePath);
  //     // /api/admin/delete-property-medi
  //     const res = await fetch("/api/admin/delete-property-media-file", {
  //       method: "POST",
  //       headers: new Headers({ "Content-Type": "application/json" }),
  //       credentials: "same-origin",
  //       body: JSON.stringify({
  //         filePath: filePath,
  //       }),
  //     });

  //     if (!res.ok) {
  //       console.log("Error in handleMediasDelete", { res });
  //       throw Error(res.statusText);
  //     }

  //     const { deletedFilePath } = await res.json();

  //     // console.log("handleMediasDelete", { file });

  //     const _property_medias = propertyData.property_medias.filter(
  //       (media: PropertyMedia) => media.image_filepath !== filePath
  //     ) as PropertyMedia[];
  //     console.log("handleMediasDelete _property_medias: ", _property_medias);

  //     // setPropertyData((curr) => ({ ...curr, property_medias: _property_medias }));
  //     // updateProperty();
  //     // router.refresh();

  //     const _trimmedProperty: Properties["Update"] = {
  //       ...trimPropertiesRelations(propertyData),
  //       general_features: generalFeatures,
  //       charges_details: chargesDetails,
  //       furniture_and_equipment: furnitureAndEquipment,
  //       energy_expenses: energyExpenses,
  //       measures: measures,
  //       nearby_transports: nearbyTransports,
  //       property_medias: _property_medias,
  //     };

  //     const response = await fetch("/api/admin/update-property", {
  //       method: "POST",
  //       headers: new Headers({ "Content-Type": "application/json" }),
  //       credentials: "same-origin",
  //       body: JSON.stringify({
  //         property: _trimmedProperty,
  //       }),
  //     });

  //     if (!response.ok) {
  //       console.log("Error in updateProperty", { response });
  //       throw Error(response.statusText);
  //     }

  //     const { updatedProperty } = await response.json();

  //     // console.log("updateDProperty", { updatedProperty });

  //     setPropertyData(updatedProperty);
  //     alert("Property updated");
  //   } catch (error) {
  //     console.error("handleMediasDelete error: ", error);
  //   }
  // }

  // async function handleFilesUpload(filePaths: string[]) {
  //   // console.log("handleFilesUpload", { filePaths });

  //   const _newPropertyMedias: PropertyMedia[] = filePaths.map((filePath) => {
  //     const _propertyMedia: PropertyMedia = {
  //       image_filepath: filePath,
  //       description: "",
  //     };

  //     return _propertyMedia;
  //   });

  //   // console.log("handleFilesUpload _newPropertyMedias: ", _newPropertyMedias);

  //   const _property_medias = [...(propertyData.property_medias || []), ..._newPropertyMedias] as PropertyMedia[];

  //   // console.log("handleFilesUpload _property_medias: ", _property_medias);

  //   // setPropertyData((curr) => ({ ...curr, property_medias: _property_medias }));

  //   try {
  //     // setIsLoading(true);
  //     const _trimmedProperty: Properties["Update"] = {
  //       ...trimPropertiesRelations(propertyData),
  //       general_features: generalFeatures,
  //       charges_details: chargesDetails,
  //       furniture_and_equipment: furnitureAndEquipment,
  //       energy_expenses: energyExpenses,
  //       measures: measures,
  //       nearby_transports: nearbyTransports,
  //       property_medias: _property_medias,
  //     };

  //     // console.log("updateProperty", { _trimmedProperty });

  //     const res = await fetch("/api/admin/update-property", {
  //       method: "POST",
  //       headers: new Headers({ "Content-Type": "application/json" }),
  //       credentials: "same-origin",
  //       body: JSON.stringify({
  //         property: _trimmedProperty,
  //       }),
  //     });

  //     if (!res.ok) {
  //       console.log("Error in updateProperty", { res });
  //       throw Error(res.statusText);
  //     }

  //     const { updatedProperty } = await res.json();

  //     // console.log("updateDProperty", { updatedProperty });

  //     setPropertyData(updatedProperty);
  //     alert("Property updated");
  //   } catch (error) {
  //     console.error("updateProperty error: ", error);
  //     return alert((error as Error)?.message);
  //   }
  // }

  return (
    <div className="my-5 space-y-5">
      <div className="flex gap-20">
        <div className="space-y-10 w-2/3">
          <div className="space-y-5">
            <p className="text-greenDK text-2xl leading-none">Informations générales</p>
            <div>
              <form className="">
                <div className="space-y-5">
                  <div className="flex flex-col sm:flex-row item-center gap-2 sm:gap-10">
                    <div className="w-full space-y-2">
                      <label className="font-semibold">Titre</label>
                      <input
                        type="text"
                        name="webpage_title"
                        value={propertyData?.webpage_title || ""}
                        onChange={(e) => {
                          setPropertyData((curr) => ({ ...curr, webpage_title: e.target.value }));
                        }}
                        className="rounded-full w-full border border-grayDK"
                      />
                    </div>
                    <div className="w-full space-y-2">
                      <label className="font-semibold">Slug</label>
                      <input
                        type="text"
                        name="webpage_slug"
                        value={propertyData?.webpage_slug || ""}
                        placeholder="location-rue-du-ruisseau-75018-paris-paris-meublee-110"
                        onChange={(e) => {
                          setPropertyData((curr) => ({ ...curr, webpage_slug: e.target.value }));
                        }}
                        required
                        className="rounded-full w-full border border-grayDK"
                      />
                    </div>
                  </div>
                  <div className="flex flex-col sm:flex-row item-center gap-2 sm:gap-10">
                    <div className="w-full space-y-2">
                      <label className="font-semibold">Description</label>
                      <textarea
                        name="webpage_description"
                        value={propertyData?.webpage_description || ""}
                        onChange={(e) => {
                          setPropertyData((curr) => ({ ...curr, webpage_description: e.target.value }));
                        }}
                        className="rounded-sm w-full border border-grayDK"
                        rows={7}
                      />
                    </div>
                  </div>
                  <div className="flex flex-col sm:flex-row item-center gap-2 sm:gap-10">
                    <div className="w-full space-y-2">
                      <label className="font-semibold">Nombre de pièces</label>

                      <div className="flex gap-2">
                        <button
                          className={classNames(
                            "flex justify-center items-center gap-2 border hover:border-greenDK rounded-full px-4 py-2",
                            propertyData?.number_of_rooms === "1"
                              ? "border-greenDK text-greenDK"
                              : "border-dashed border-gray-400"
                          )}
                          onClick={() => setPropertyData((curr) => ({ ...curr, number_of_rooms: "1" }))}
                          type="button"
                        >
                          <p>studio</p>
                        </button>
                        <button
                          className={classNames(
                            "flex justify-center items-center gap-2 border hover:border-greenDK rounded-full px-4 py-2",
                            propertyData?.number_of_rooms === "2"
                              ? "border-greenDK text-greenDK"
                              : "border-dashed border-gray-400"
                          )}
                          onClick={() => setPropertyData((curr) => ({ ...curr, number_of_rooms: "2" }))}
                          type="button"
                        >
                          <p>2</p>
                        </button>
                        <button
                          className={classNames(
                            "flex justify-center items-center gap-2 border hover:border-greenDK rounded-full px-4 py-2",
                            propertyData?.number_of_rooms === "3"
                              ? "border-greenDK text-greenDK"
                              : "border-dashed border-gray-400"
                          )}
                          onClick={() => setPropertyData((curr) => ({ ...curr, number_of_rooms: "3" }))}
                          type="button"
                        >
                          <p>3</p>
                        </button>
                        <button
                          className={classNames(
                            "flex justify-center items-center gap-2 border hover:border-greenDK rounded-full px-4 py-2",
                            propertyData?.number_of_rooms === "4"
                              ? "border-greenDK text-greenDK"
                              : "border-dashed border-gray-400"
                          )}
                          onClick={() => setPropertyData((curr) => ({ ...curr, number_of_rooms: "4" }))}
                          type="button"
                        >
                          <p>4</p>
                        </button>
                        <button
                          className={classNames(
                            "flex justify-center items-center gap-2 border hover:border-greenDK rounded-full px-4 py-2",
                            propertyData?.number_of_rooms === "5+"
                              ? "border-greenDK text-greenDK"
                              : "border-dashed border-gray-400"
                          )}
                          onClick={() => setPropertyData((curr) => ({ ...curr, number_of_rooms: "5+" }))}
                          type="button"
                        >
                          <p>5+</p>
                        </button>
                      </div>
                    </div>
                    <div className="w-full space-y-2">
                      <label className="font-semibold">Meublé?</label>
                      <div className="flex gap-2">
                        <button
                          className={classNames(
                            "flex justify-center items-center gap-2 border hover:border-greenDK rounded-full px-4 py-2",
                            propertyData.furnished === PropertyStates.FURNISHED
                              ? "border-greenDK text-greenDK"
                              : "border-dashed border-gray-400"
                          )}
                          onClick={() => {
                            setPropertyData({ ...propertyData, furnished: PropertyStates.FURNISHED });
                          }}
                          type="button"
                        >
                          {/* <p>{choice.label ?? choice.value}</p> */}
                          <p>Meublé</p>
                        </button>
                        <button
                          className={classNames(
                            "flex justify-center items-center gap-2 border hover:border-greenDK rounded-full px-4 py-2",
                            propertyData.furnished === PropertyStates.NOT_FURNISHED
                              ? "border-greenDK text-greenDK"
                              : "border-dashed border-gray-400"
                          )}
                          onClick={() => {
                            setPropertyData({ ...propertyData, furnished: PropertyStates.NOT_FURNISHED });
                          }}
                          type="button"
                        >
                          <p>Non meublé</p>
                        </button>
                      </div>
                    </div>
                  </div>
                  <div className="flex flex-col sm:flex-row item-center gap-2 sm:gap-10">
                    <div className="w-full space-y-2">
                      <label className="font-semibold">Adresse</label>
                      <GeoSearch onLookupResult={handleLookupResult} propertyAddres={propertyData?.address} />
                      {/* <input
                        type="text"
                        name="address"
                        value={propertyData?.address || ""}
                        onChange={(e) => {
                          setPropertyData((curr) => ({ ...curr, address: e.target.value }));
                        }}
                        className="rounded-full w-full border border-grayDK"
                      /> */}
                    </div>
                    <div className="w-full space-y-2">
                      <label className="font-semibold">Surface</label>
                      <div className="flex items-center space-x-2">
                        <MinusCircleIcon
                          onClick={() => {
                            setPropertyData((curr) => ({ ...curr, surface: Number(curr.surface) - 1 }));
                          }}
                          className="text-greenDK h-10 w-10 cursor-pointer"
                          aria-hidden="true"
                        />
                        <div className="w-[120px] relative flex items-center">
                          <input
                            className="w-full rounded-full border-grayDK px-5 font-bold"
                            min="0"
                            type="number"
                            name="surface"
                            value={propertyData?.surface || ""}
                            onChange={(e) => {
                              setPropertyData((curr) => ({ ...curr, surface: Number(e.target.value) }));
                            }}
                          />
                          <p className="absolute left-[70px]">m2</p>
                        </div>
                        <PlusCircleIcon
                          onClick={() => setPropertyData((curr) => ({ ...curr, surface: Number(curr.surface) + 1 }))}
                          className="text-greenDK h-10 w-10 cursor-pointer"
                          aria-hidden="true"
                        />
                      </div>
                    </div>
                  </div>
                  <div className="flex flex-col sm:flex-row item-center gap-2 sm:gap-10">
                    <div className="w-full space-y-2">
                      <label className="font-semibold">Loyer avec charges</label>
                      <div className="flex items-center space-x-2">
                        <MinusCircleIcon
                          onClick={() => setPropertyData((curr) => ({ ...curr, rent: Number(curr.rent) - 1 }))}
                          className="text-greenDK h-10 w-10 cursor-pointer"
                          aria-hidden="true"
                        />
                        <div className="w-[120px] relative flex items-center">
                          <input
                            className="w-full rounded-full border-grayDK px-5 font-bold"
                            min="0"
                            type="number"
                            name="rent"
                            value={propertyData?.rent || ""}
                            onChange={(e) => {
                              setPropertyData((curr) => ({ ...curr, rent: Number(e.target.value) }));
                            }}
                          />
                          <p className="absolute left-[70px]">€</p>
                        </div>
                        <PlusCircleIcon
                          onClick={() => setPropertyData((curr) => ({ ...curr, rent: Number(curr.rent) + 1 }))}
                          className="text-greenDK h-10 w-10 cursor-pointer"
                          aria-hidden="true"
                        />
                      </div>
                    </div>
                    <div className="w-full space-y-2">
                      <label className="font-semibold">Montant des charges</label>
                      <div className="flex items-center space-x-2">
                        <MinusCircleIcon
                          onClick={() => setPropertyData((curr) => ({ ...curr, charges: Number(curr.charges) - 1 }))}
                          className="text-greenDK h-10 w-10 cursor-pointer"
                          aria-hidden="true"
                        />
                        <div className="w-[120px] relative flex items-center">
                          <input
                            className="w-full rounded-full border-grayDK px-5 font-bold"
                            min="0"
                            type="number"
                            name="charges"
                            value={propertyData?.charges || ""}
                            onChange={(e) => {
                              setPropertyData((curr) => ({ ...curr, charges: Number(e.target.value) }));
                            }}
                          />
                          <p className="absolute left-[70px]">€</p>
                        </div>
                        <PlusCircleIcon
                          onClick={() => setPropertyData((curr) => ({ ...curr, charges: Number(curr.charges) + 1 }))}
                          className="text-greenDK h-10 w-10 cursor-pointer"
                          aria-hidden="true"
                        />
                      </div>
                    </div>
                  </div>
                  <div className="flex flex-col sm:flex-row item-center gap-2 sm:gap-10">
                    <div className="w-full space-y-2">
                      <label className="font-semibold">Disponibilité</label>
                      <input
                        type="text"
                        name="availability"
                        value={propertyData?.availability || ""}
                        onChange={(e) => {
                          setPropertyData((curr) => ({ ...curr, availability: e.target.value }));
                        }}
                        className="rounded-full w-full border border-grayDK"
                      />
                    </div>
                    <div className="w-full space-y-2">
                      <label className="font-semibold">Référence</label>
                      <input
                        type="text"
                        name="last_name"
                        value={propertyData?.reference || ""}
                        onChange={(e) => {
                          setPropertyData((curr) => ({ ...curr, reference: e.target.value }));
                        }}
                        className="rounded-full w-full border border-grayDK"
                      />
                    </div>
                  </div>
                </div>
              </form>
            </div>
          </div>
          <p className="text-greenDK text-2xl leading-none">Images de la propriété</p>
          {/* <UppyUploader bucketName="properties" folder={propertyData?.owner_id} onFilesUploaded={handleFilesUpload} /> */}
          <UppyUploader bucketName="properties" folder={String(propertyData?.property_id)} onFilesUploaded={handleFilesUpload} />
          <div className="flex flex-col gap-4 p-5 mb-8 border rounded-md">
            <div className="grid sm:grid-cols-5 gap-2">
              {/* {propertyData?.property_medias?.length === 0 ? (
                <p className="text-gray-500 text-2xl">Aucunes images</p>
              ) : (
                propertyData?.property_medias?.map((media: PropertyMedia, index: number) => (
                  <div key={`property_medias-${media.description}-${media.image_filepath}`} className="relative group">
                    <img src={getPropertyMediaSrc(media)} alt={media.image_filepath} className="w-full aspect-square" />
                    <div className="absolute top-0 left-0 opacity-0 w-full h-full flex justify-center items-center gap-4 group-hover:bg-[rgba(0,0,0,0.5)] group-hover:opacity-100">
                      <button title="zoom" type="button" onClick={() => toggleLightboxOnSlide(index)}>
                        <MagnifyingGlassIcon className="w-7 text-white hover:text-greenDK" />
                      </button>
                      <button title="delete" type="button" onClick={() => handleMediasDelete(media.image_filepath)}>
                        <TrashIcon className="w-7 text-white hover:text-greenDK" />
                      </button>
                    </div>
                  </div>
                ))
              )} */}
              {fileImages?.length === 0 ? (
                <p className="text-gray-500 text-2xl">Aucunes images</p>
              ) : (
                fileImages?.map((image, index: number) => (
                  <div key={`property-image-${image.url}`} className="relative group">
                    <img src={image.url} alt={`Property image ${image.url}`} className="w-full aspect-square" />
                    <div className="absolute top-0 left-0 opacity-0 w-full h-full flex justify-center items-center gap-4 group-hover:bg-[rgba(0,0,0,0.5)] group-hover:opacity-100">
                      <button title="zoom" type="button" onClick={() => toggleLightboxOnSlide(index)}>
                        <MagnifyingGlassIcon className="w-7 text-white hover:text-greenDK" />
                      </button>
                      <button title="delete" type="button" onClick={() => handleMediasDelete(image.filePath)}>
                        <TrashIcon className="w-7 text-white hover:text-greenDK" />
                      </button>
                    </div>
                  </div>
                ))
              )}

              <FsLightbox
                toggler={lightboxController.toggler}
                sources={[...fileImages?.map((image) => image.url)]}
                types={[...new Array(fileImages?.length).fill("image")]}
                slide={lightboxController.slide}
              />

              {/* <div className="relative h-full w-full flex justify-center items-center text-gray-500 hover:text-greenDK border">
                <label
                  className="w-full h-full flex flex-col justify-center items-center gap-2 border p-2 text-center cursor-pointer"
                  htmlFor="type_update_input"
                >
                  <PlusIcon className="w-7" />
                  <span>Ajouter des medias</span>
                </label>
                <input
                  placeholder="Ajouter des medias"
                  className="z-10 w-full h-full opacity-0 absolute top-0 left-0 cursor-pointer"
                  type="file"
                  accept="image/*, application/pdf"
                  id="update_input"
                  multiple
                  onChange={(e) => handleMediasUpload(e)}
                />
              </div> */}
            </div>
          </div>
          <div className="space-y-5">
            <p className="text-greenDK text-2xl leading-none">Caractéristiques du bien</p>
            <div className="space-y-3">
              <p className="text-lg leading-none">Générales</p>
              <Table>
                <TableBody className="border">
                  <TableRow className="flex flex-col sm:flex-row items-center justify-between">
                    <TableCell className="font-medium flex items-center justify-between w-full border-b sm:border-b-0 sm:border-r">
                      <p>Parking</p>

                      <Switch
                        checked={generalFeatures?.parking}
                        onCheckedChange={() => setGeneralFeatures((curr) => ({ ...curr, parking: !curr.parking }))}
                      />
                    </TableCell>
                    <TableCell className="font-medium flex items-center justify-between w-full">
                      <p>Colocation acceptée</p>
                      <Switch
                        checked={generalFeatures?.roommate_accepted}
                        onCheckedChange={() =>
                          setGeneralFeatures((curr) => ({ ...curr, roommate_accepted: !curr.roommate_accepted }))
                        }
                      />
                    </TableCell>
                  </TableRow>
                  <TableRow className="flex flex-col sm:flex-row items-center justify-between">
                    <TableCell className="font-medium flex items-center justify-between w-full border-b sm:border-b-0 sm:border-r">
                      <p>Box / garage</p>
                      <Switch
                        checked={generalFeatures?.garage}
                        onCheckedChange={() => setGeneralFeatures((curr) => ({ ...curr, garage: !curr.garage }))}
                      />
                    </TableCell>
                    <TableCell className="font-medium flex items-center justify-between w-full">
                      <p>Étage</p>
                      <input
                        className="w-[100px] rounded-full border-grayDK px-5 text-center"
                        type="text"
                        name="floor"
                        placeholder="5 / 6"
                        value={generalFeatures?.floor || ""}
                        onChange={(e) => setGeneralFeatures((curr) => ({ ...curr, floor: e.target.value }))}
                      />
                    </TableCell>
                  </TableRow>
                  <TableRow className="flex flex-col sm:flex-row items-center justify-between">
                    <TableCell className="font-medium flex items-center justify-between w-full border-b sm:border-b-0 sm:border-r">
                      <p>Cave</p>
                      <Switch
                        checked={generalFeatures?.cellar}
                        onCheckedChange={() => setGeneralFeatures((curr) => ({ ...curr, cellar: !curr.cellar }))}
                      />
                    </TableCell>
                    <TableCell className="font-medium flex items-center justify-between w-full">
                      <p>Gardiennage</p>
                      <Switch
                        checked={generalFeatures?.security}
                        onCheckedChange={() => setGeneralFeatures((curr) => ({ ...curr, security: !curr.security }))}
                      />
                    </TableCell>
                  </TableRow>
                  <TableRow className="flex flex-col sm:flex-row items-center justify-between">
                    <TableCell className="font-medium flex items-center justify-between w-full border-b sm:border-b-0 sm:border-r">
                      <p>Honoraires de location</p>
                      <div className="w-[100px] relative flex items-center font-bold">
                        <input
                          className="w-full rounded-full border-grayDK px-5"
                          min="0"
                          type="number"
                          name="rental_fees"
                          value={generalFeatures?.rental_fees || 0}
                          onChange={(e) => setGeneralFeatures((curr) => ({ ...curr, rental_fees: Number(e.target.value) }))}
                        />
                        <p className="absolute left-[70px]">€</p>
                      </div>
                      {/* <p className="font-semibold">750 €</p>
                      <input
                        className="w-24 rounded-full border-grayDK px-5 font-bold"
                        min="0"
                        type="number"
                        name="charges"
                        value={propertyData?.charges || ""}
                        onChange={(e) => {
                          setPropertyData((curr) => ({ ...curr, charges: Number(e.target.value) }));
                        }}
                      /> */}
                    </TableCell>
                    <TableCell className="font-medium flex items-center justify-between w-full">
                      <p>Ascenseur</p>
                      <Switch
                        checked={generalFeatures?.elevator}
                        onCheckedChange={() => setGeneralFeatures((curr) => ({ ...curr, elevator: !curr.elevator }))}
                      />
                    </TableCell>
                  </TableRow>
                  <TableRow className="flex flex-col sm:flex-row items-center justify-between">
                    <TableCell className="font-medium flex items-center justify-between w-full border-b sm:border-b-0 sm:border-r">
                      <p>Durée du bail</p>
                      <div className="w-[100px] relative flex items-center font-bold">
                        <input
                          className="w-full rounded-full border-grayDK px-5"
                          min="0"
                          type="number"
                          name="lease_term"
                          value={generalFeatures?.lease_term || 0}
                          onChange={(e) => setGeneralFeatures((curr) => ({ ...curr, lease_term: Number(e.target.value) }))}
                        />
                        <p className="absolute left-[45px]">mois</p>
                      </div>
                    </TableCell>
                    <TableCell className="font-medium flex items-center justify-between w-full">
                      <p>Dépôt de garantie</p>
                      {/* <p className="font-semibold">2590 €</p> */}
                      <div className="w-[100px] relative flex items-center font-bold">
                        <input
                          className="w-full rounded-full border-grayDK px-5"
                          min="0"
                          type="number"
                          name="security_deposit"
                          value={generalFeatures?.security_deposit || 0}
                          onChange={(e) => setGeneralFeatures((curr) => ({ ...curr, security_deposit: Number(e.target.value) }))}
                        />
                        <p className="absolute left-[70px]">€</p>
                      </div>
                    </TableCell>
                  </TableRow>
                  <TableRow className="flex flex-col sm:flex-row items-center justify-between">
                    <TableCell className="font-medium flex items-center justify-between w-full sm:border-r">
                      <p>Accessible PMR</p>
                      <Switch
                        checked={generalFeatures?.PMR_accessible}
                        onCheckedChange={() => setGeneralFeatures((curr) => ({ ...curr, PMR_accessible: !curr.PMR_accessible }))}
                      />
                    </TableCell>
                    <TableCell className="hidden font-medium sm:flex items-center justify-between w-full"></TableCell>
                  </TableRow>
                </TableBody>
              </Table>
            </div>

            <div className="space-y-3">
              <p className="text-lg leading-none">Détail des charges</p>
              <Table>
                <TableBody className="border">
                  <TableRow className="flex flex-col sm:flex-row items-center justify-between">
                    <TableCell className="font-medium flex items-center justify-between w-full">
                      <p>Type de charges</p>
                      <input
                        className="w-fit rounded-full border-grayDK px-5 text-center"
                        type="text"
                        name="charges_types"
                        placeholder="Provision"
                        value={chargesDetails?.charges_types || ""}
                        onChange={(e) => setChargesDetails((curr) => ({ ...curr, charges_types: e.target.value }))}
                      />
                    </TableCell>
                  </TableRow>
                  <TableRow className="flex flex-col sm:flex-row items-center justify-between">
                    <TableCell className="font-medium flex items-center justify-between w-full border-b sm:border-b-0 sm:border-r">
                      <p>Ordures</p>

                      <div className="flex items-center gap-2">
                        <p>{chargesDetails.garbage ? "Inclus" : "Non inclus"}</p>
                        <Switch
                          checked={chargesDetails?.garbage}
                          onCheckedChange={() => setChargesDetails((curr) => ({ ...curr, garbage: !curr.garbage }))}
                        />
                      </div>
                    </TableCell>
                    <TableCell className="font-medium flex items-center justify-between w-full">
                      <p>Entretien parties communes</p>

                      <div className="flex items-center gap-2">
                        <p>{chargesDetails.maintenance_of_common_areas ? "Inclus" : "Non inclus"}</p>
                        <Switch
                          checked={chargesDetails?.maintenance_of_common_areas}
                          onCheckedChange={() =>
                            setChargesDetails((curr) => ({
                              ...curr,
                              maintenance_of_common_areas: !curr.maintenance_of_common_areas,
                            }))
                          }
                        />
                      </div>
                    </TableCell>
                  </TableRow>
                  <TableRow className="flex flex-col sm:flex-row items-center justify-between">
                    <TableCell className="font-medium flex items-center justify-between w-full border-b sm:border-b-0 sm:border-r">
                      <p>Gardien</p>

                      <div className="flex items-center gap-2">
                        <p>{chargesDetails.janitor ? "Inclus" : "Non inclus"}</p>
                        <Switch
                          checked={chargesDetails?.janitor}
                          onCheckedChange={() => setChargesDetails((curr) => ({ ...curr, janitor: !curr.janitor }))}
                        />
                      </div>
                    </TableCell>
                    <TableCell className="font-medium flex items-center justify-between w-full">
                      <p>Ascenseur</p>

                      <div className="flex items-center gap-2">
                        <p>{chargesDetails.elevator ? "Inclus" : "Non inclus"}</p>
                        <Switch
                          checked={chargesDetails?.elevator}
                          onCheckedChange={() =>
                            setChargesDetails((curr) => ({
                              ...curr,
                              elevator: !curr.elevator,
                            }))
                          }
                        />
                      </div>
                    </TableCell>
                  </TableRow>
                  <TableRow className="flex flex-col sm:flex-row items-center justify-between">
                    <TableCell className="font-medium flex items-center justify-between w-full border-b sm:border-b-0 sm:border-r">
                      <p>Chauffage</p>

                      <div className="flex items-center gap-2">
                        <p>{chargesDetails.heating ? "Inclus" : "Non inclus"}</p>
                        <Switch
                          checked={chargesDetails?.heating}
                          onCheckedChange={() => setChargesDetails((curr) => ({ ...curr, heating: !curr.heating }))}
                        />
                      </div>
                    </TableCell>
                    <TableCell className="font-medium flex items-center justify-between w-full">
                      <p>Eau courante</p>

                      <div className="flex items-center gap-2">
                        <p>{chargesDetails.running_water ? "Inclus" : "Non inclus"}</p>
                        <Switch
                          checked={chargesDetails?.running_water}
                          onCheckedChange={() =>
                            setChargesDetails((curr) => ({
                              ...curr,
                              running_water: !curr.running_water,
                            }))
                          }
                        />
                      </div>
                    </TableCell>
                  </TableRow>
                  <TableRow className="flex flex-col sm:flex-row items-center justify-between">
                    <TableCell className="font-medium flex items-center justify-between w-full border-b sm:border-b-0 sm:border-r">
                      <p>Ménage</p>

                      <div className="flex items-center gap-2">
                        <p>{chargesDetails.household ? "Inclus" : "Non inclus"}</p>
                        <Switch
                          checked={chargesDetails?.household}
                          onCheckedChange={() => setChargesDetails((curr) => ({ ...curr, household: !curr.household }))}
                        />
                      </div>
                    </TableCell>
                    <TableCell className="font-medium flex items-center justify-between w-full">
                      <p>Eau chaude</p>

                      <div className="flex items-center gap-2">
                        <p>{chargesDetails.hot_water ? "Inclus" : "Non inclus"}</p>
                        <Switch
                          checked={chargesDetails?.hot_water}
                          onCheckedChange={() =>
                            setChargesDetails((curr) => ({
                              ...curr,
                              hot_water: !curr.hot_water,
                            }))
                          }
                        />
                      </div>
                    </TableCell>
                  </TableRow>
                  <TableRow className="flex flex-col sm:flex-row items-center justify-between">
                    <TableCell className="font-medium flex items-center justify-between w-full border-b sm:border-b-0 sm:border-r">
                      <p>Gaz</p>

                      <div className="flex items-center gap-2">
                        <p>{chargesDetails.gas ? "Inclus" : "Non inclus"}</p>
                        <Switch
                          checked={chargesDetails?.gas}
                          onCheckedChange={() => setChargesDetails((curr) => ({ ...curr, gas: !curr.gas }))}
                        />
                      </div>
                    </TableCell>
                    <TableCell className="font-medium flex items-center justify-between w-full">
                      <p>Internet</p>

                      <div className="flex items-center gap-2">
                        <p>{chargesDetails.internet ? "Inclus" : "Non inclus"}</p>
                        <Switch
                          checked={chargesDetails?.internet}
                          onCheckedChange={() =>
                            setChargesDetails((curr) => ({
                              ...curr,
                              internet: !curr.internet,
                            }))
                          }
                        />
                      </div>
                    </TableCell>
                  </TableRow>
                  <TableRow className="flex flex-col sm:flex-row items-center justify-between">
                    <TableCell className="font-medium flex items-center justify-between w-full border-b sm:border-b-0 sm:border-r">
                      <p>Électricité</p>

                      <div className="flex items-center gap-2">
                        <p>{chargesDetails.electricity ? "Inclus" : "Non inclus"}</p>
                        <Switch
                          checked={chargesDetails?.electricity}
                          onCheckedChange={() => setChargesDetails((curr) => ({ ...curr, electricity: !curr.electricity }))}
                        />
                      </div>
                    </TableCell>

                    <TableCell className="font-medium flex items-center justify-between w-full"></TableCell>
                  </TableRow>
                </TableBody>
              </Table>
            </div>

            <div className="space-y-3">
              <p className="text-lg leading-none">Mobilier et équipement</p>
              <Table>
                <TableBody className="border">
                  <TableRow className="">
                    <TableCell className="font-medium w-full border-b space-y-3">
                      <p>Équipement</p>

                      <div className="border">
                        <TableRow className="flex flex-col sm:flex-row items-center justify-between">
                          <TableCell className="font-medium flex items-center justify-between w-full border-b sm:border-b-0 sm:border-r">
                            <p>Boîte aux lettres</p>

                            <div className="flex items-center gap-2">
                              <p>{furnitureAndEquipment?.equipement?.letter_box ? "Inclus" : "Non inclus"}</p>
                              <Switch
                                checked={furnitureAndEquipment?.equipement?.letter_box}
                                onCheckedChange={() =>
                                  setFurnitureAndEquipment((prevState) => ({
                                    ...prevState,
                                    equipement: {
                                      ...prevState?.equipement,
                                      letter_box: !prevState?.equipement?.letter_box,
                                    },
                                  }))
                                }
                              />
                            </div>
                          </TableCell>
                          <TableCell className="font-medium flex items-center justify-between w-full">
                            <p>Raccordement machine</p>

                            <div className="flex items-center gap-2">
                              <p>{furnitureAndEquipment?.equipement?.machine_connection ? "Inclus" : "Non inclus"}</p>
                              <Switch
                                checked={furnitureAndEquipment?.equipement?.machine_connection}
                                onCheckedChange={() =>
                                  setFurnitureAndEquipment((prevState) => ({
                                    ...prevState,
                                    equipement: {
                                      ...prevState?.equipement,
                                      machine_connection: !prevState?.equipement?.machine_connection,
                                    },
                                  }))
                                }
                              />
                            </div>
                          </TableCell>
                        </TableRow>
                        <TableRow className="flex flex-col sm:flex-row items-center justify-between">
                          <TableCell className="font-medium flex items-center justify-between w-full border-b sm:border-b-0 sm:border-r">
                            <p>Interphone</p>

                            <div className="flex items-center gap-2">
                              <p>{furnitureAndEquipment?.equipement?.intercom ? "Inclus" : "Non inclus"}</p>
                              <Switch
                                checked={furnitureAndEquipment?.equipement?.intercom}
                                onCheckedChange={() =>
                                  setFurnitureAndEquipment((prevState) => ({
                                    ...prevState,
                                    equipement: {
                                      ...prevState?.equipement,
                                      intercom: !prevState?.equipement?.intercom,
                                    },
                                  }))
                                }
                              />
                            </div>
                          </TableCell>
                          <TableCell className="font-medium flex items-center justify-between w-full">
                            <p>Machine à laver</p>

                            <div className="flex items-center gap-2">
                              <p>{furnitureAndEquipment?.equipement?.washing_machine ? "Inclus" : "Non inclus"}</p>
                              <Switch
                                checked={furnitureAndEquipment?.equipement?.washing_machine}
                                onCheckedChange={() =>
                                  setFurnitureAndEquipment((prevState) => ({
                                    ...prevState,
                                    equipement: {
                                      ...prevState?.equipement,
                                      washing_machine: !prevState?.equipement?.washing_machine,
                                    },
                                  }))
                                }
                              />
                            </div>
                          </TableCell>
                        </TableRow>
                        <TableRow className="flex flex-col sm:flex-row items-center justify-between">
                          <TableCell className="font-medium flex items-center justify-between w-full sm:border-r">
                            <p>Toilettes séparées</p>

                            <div className="flex items-center gap-2">
                              <p>{furnitureAndEquipment?.equipement?.separate_toilet ? "Inclus" : "Non inclus"}</p>
                              <Switch
                                checked={furnitureAndEquipment?.equipement?.separate_toilet}
                                onCheckedChange={() =>
                                  setFurnitureAndEquipment((prevState) => ({
                                    ...prevState,
                                    equipement: {
                                      ...prevState?.equipement,
                                      separate_toilet: !prevState?.equipement?.separate_toilet,
                                    },
                                  }))
                                }
                              />
                            </div>
                          </TableCell>
                          <TableCell className="hidden font-medium sm:flex items-center justify-between w-full"></TableCell>
                        </TableRow>
                      </div>
                    </TableCell>
                  </TableRow>

                  <TableRow className="">
                    <TableCell className="font-medium w-full border-b space-y-3">
                      <p>Couchage</p>
                      <div className="border">
                        <TableRow className="flex flex-col sm:flex-row items-center justify-between">
                          <TableCell className="font-medium flex items-center justify-between w-full border-b sm:border-b-0 sm:border-r">
                            <p>Lit double</p>

                            <div className="flex items-center gap-2">
                              <p>{furnitureAndEquipment?.bedding?.double_bed ? "Inclus" : "Non inclus"}</p>
                              <Switch
                                checked={furnitureAndEquipment?.bedding?.double_bed}
                                onCheckedChange={() =>
                                  setFurnitureAndEquipment((prevState) => ({
                                    ...prevState,
                                    bedding: {
                                      ...prevState?.bedding,
                                      double_bed: !prevState?.bedding?.double_bed,
                                    },
                                  }))
                                }
                              />
                            </div>
                          </TableCell>
                          <TableCell className="font-medium flex items-center justify-between w-full">
                            <p>Canapé lit</p>

                            <div className="flex items-center gap-2">
                              <p>{furnitureAndEquipment?.bedding?.sofa_bed ? "Inclus" : "Non inclus"}</p>
                              <Switch
                                checked={furnitureAndEquipment?.bedding?.sofa_bed}
                                onCheckedChange={() =>
                                  setFurnitureAndEquipment((prevState) => ({
                                    ...prevState,
                                    bedding: {
                                      ...prevState?.bedding,
                                      sofa_bed: !prevState?.bedding?.sofa_bed,
                                    },
                                  }))
                                }
                              />
                            </div>
                          </TableCell>
                        </TableRow>
                        <TableRow className="flex flex-col sm:flex-row items-center justify-between">
                          <TableCell className="font-medium flex items-center justify-between w-full sm:border-r">
                            <p>Lit simple</p>

                            <div className="flex items-center gap-2">
                              <p>{furnitureAndEquipment?.bedding?.single_bed ? "Inclus" : "Non inclus"}</p>
                              <Switch
                                checked={furnitureAndEquipment?.bedding?.single_bed}
                                onCheckedChange={() =>
                                  setFurnitureAndEquipment((prevState) => ({
                                    ...prevState,
                                    bedding: {
                                      ...prevState?.bedding,
                                      single_bed: !prevState?.bedding?.single_bed,
                                    },
                                  }))
                                }
                              />
                            </div>
                          </TableCell>
                          <TableCell className="hidden font-medium sm:flex items-center justify-between w-full"></TableCell>
                        </TableRow>
                      </div>
                    </TableCell>
                  </TableRow>

                  <TableRow className="">
                    <TableCell className="font-medium w-full border-b space-y-3">
                      <p>Cuisine</p>
                      <div className="border">
                        <TableRow className="flex flex-col sm:flex-row items-center justify-between">
                          <TableCell className="font-medium flex items-center justify-between w-full border-b sm:border-b-0 sm:border-r">
                            <p>Congélateur</p>

                            <div className="flex items-center gap-2">
                              <p>{furnitureAndEquipment?.kitchen?.freezer ? "Inclus" : "Non inclus"}</p>
                              <Switch
                                checked={furnitureAndEquipment?.kitchen?.freezer}
                                onCheckedChange={() =>
                                  setFurnitureAndEquipment((prevState) => ({
                                    ...prevState,
                                    kitchen: {
                                      ...prevState?.kitchen,
                                      freezer: !prevState?.kitchen?.freezer,
                                    },
                                  }))
                                }
                              />
                            </div>
                          </TableCell>
                          <TableCell className="font-medium flex items-center justify-between w-full">
                            <p>Réfrigérateur</p>

                            <div className="flex items-center gap-2">
                              <p>{furnitureAndEquipment?.kitchen?.refrigerator ? "Inclus" : "Non inclus"}</p>
                              <Switch
                                checked={furnitureAndEquipment?.kitchen?.refrigerator}
                                onCheckedChange={() =>
                                  setFurnitureAndEquipment((prevState) => ({
                                    ...prevState,
                                    kitchen: {
                                      ...prevState?.kitchen,
                                      refrigerator: !prevState?.kitchen?.refrigerator,
                                    },
                                  }))
                                }
                              />
                            </div>
                          </TableCell>
                        </TableRow>
                        <TableRow className="flex flex-col sm:flex-row items-center justify-between">
                          <TableCell className="font-medium flex items-center justify-between w-full border-b sm:border-b-0 sm:border-r">
                            <p>Lave vaisselle</p>

                            <div className="flex items-center gap-2">
                              <p>{furnitureAndEquipment?.kitchen?.dishwasher ? "Inclus" : "Non inclus"}</p>
                              <Switch
                                checked={furnitureAndEquipment?.kitchen?.dishwasher}
                                onCheckedChange={() =>
                                  setFurnitureAndEquipment((prevState) => ({
                                    ...prevState,
                                    kitchen: {
                                      ...prevState?.kitchen,
                                      dishwasher: !prevState?.kitchen?.dishwasher,
                                    },
                                  }))
                                }
                              />
                            </div>
                          </TableCell>
                          <TableCell className="font-medium flex items-center justify-between w-full">
                            <p>Plaques</p>

                            <div className="flex items-center gap-2">
                              <p>{furnitureAndEquipment?.kitchen?.plates ? "Inclus" : "Non inclus"}</p>
                              <Switch
                                checked={furnitureAndEquipment?.kitchen?.plates}
                                onCheckedChange={() =>
                                  setFurnitureAndEquipment((prevState) => ({
                                    ...prevState,
                                    kitchen: {
                                      ...prevState?.kitchen,
                                      plates: !prevState?.kitchen?.plates,
                                    },
                                  }))
                                }
                              />
                            </div>
                          </TableCell>
                        </TableRow>
                        <TableRow className="flex flex-col sm:flex-row items-center justify-between">
                          <TableCell className="font-medium flex items-center justify-between w-full border-b sm:border-b-0 sm:border-r">
                            <p>Four</p>

                            <div className="flex items-center gap-2">
                              <p>{furnitureAndEquipment?.kitchen?.oven ? "Inclus" : "Non inclus"}</p>
                              <Switch
                                checked={furnitureAndEquipment?.kitchen?.oven}
                                onCheckedChange={() =>
                                  setFurnitureAndEquipment((prevState) => ({
                                    ...prevState,
                                    kitchen: { ...prevState?.kitchen, oven: !prevState?.kitchen?.oven },
                                  }))
                                }
                              />
                            </div>
                          </TableCell>
                          <TableCell className="font-medium flex items-center justify-between w-full">
                            <p>Micro-ondes</p>

                            <div className="flex items-center gap-2">
                              <p>{furnitureAndEquipment?.kitchen?.microwave ? "Inclus" : "Non inclus"}</p>
                              <Switch
                                checked={furnitureAndEquipment?.kitchen?.microwave}
                                onCheckedChange={() =>
                                  setFurnitureAndEquipment((prevState) => ({
                                    ...prevState,
                                    kitchen: {
                                      ...prevState?.kitchen,
                                      microwave: !prevState?.kitchen?.microwave,
                                    },
                                  }))
                                }
                              />
                            </div>
                          </TableCell>
                        </TableRow>
                      </div>
                    </TableCell>
                  </TableRow>
                  <TableRow className="">
                    <TableCell className="font-medium w-full border-b space-y-3">
                      <p>Ameublement</p>
                      <div className="border">
                        <TableRow className="flex flex-col sm:flex-row items-center justify-between">
                          <TableCell className="font-medium flex items-center justify-between w-full border-b sm:border-b-0 sm:border-r">
                            <p>Chaises</p>

                            <div className="flex items-center gap-2">
                              <p>{furnitureAndEquipment?.furnishings?.chairs ? "Inclus" : "Non inclus"}</p>
                              <Switch
                                checked={furnitureAndEquipment?.furnishings?.chairs}
                                onCheckedChange={() =>
                                  setFurnitureAndEquipment((prevState) => ({
                                    ...prevState,
                                    furnishings: {
                                      ...prevState?.furnishings,
                                      chairs: !prevState?.furnishings?.chairs,
                                    },
                                  }))
                                }
                              />
                            </div>
                          </TableCell>
                          <TableCell className="font-medium flex items-center justify-between w-full">
                            <p>Dressing</p>

                            <div className="flex items-center gap-2">
                              <p>{furnitureAndEquipment?.furnishings?.dressing_room ? "Inclus" : "Non inclus"}</p>
                              <Switch
                                checked={furnitureAndEquipment?.furnishings?.dressing_room}
                                onCheckedChange={() =>
                                  setFurnitureAndEquipment((prevState) => ({
                                    ...prevState,
                                    furnishings: {
                                      ...prevState?.furnishings,
                                      dressing_room: !prevState?.furnishings?.dressing_room,
                                    },
                                  }))
                                }
                              />
                            </div>
                          </TableCell>
                        </TableRow>
                        <TableRow className="flex flex-col sm:flex-row items-center justify-between">
                          <TableCell className="font-medium flex items-center justify-between w-full border-b sm:border-b-0 sm:border-r">
                            <p>Bureau</p>

                            <div className="flex items-center gap-2">
                              <p>{furnitureAndEquipment?.furnishings?.desk ? "Inclus" : "Non inclus"}</p>
                              <Switch
                                checked={furnitureAndEquipment?.furnishings?.desk}
                                onCheckedChange={() =>
                                  setFurnitureAndEquipment((prevState) => ({
                                    ...prevState,
                                    furnishings: { ...prevState?.furnishings, desk: !prevState?.furnishings?.desk },
                                  }))
                                }
                              />
                            </div>
                          </TableCell>
                          <TableCell className="font-medium flex items-center justify-between w-full">
                            <p>TV</p>

                            <div className="flex items-center gap-2">
                              <p>{furnitureAndEquipment?.furnishings?.tv ? "Inclus" : "Non inclus"}</p>
                              <Switch
                                checked={furnitureAndEquipment?.furnishings?.tv}
                                onCheckedChange={() =>
                                  setFurnitureAndEquipment((prevState) => ({
                                    ...prevState,
                                    furnishings: { ...prevState?.furnishings, tv: !prevState?.furnishings?.tv },
                                  }))
                                }
                              />
                            </div>
                          </TableCell>
                        </TableRow>
                        <TableRow className="flex flex-col sm:flex-row items-center justify-between">
                          <TableCell className="font-medium flex items-center justify-between w-full border-b sm:border-b-0 sm:border-r">
                            <p>Table</p>

                            <div className="flex items-center gap-2">
                              <p>{furnitureAndEquipment?.furnishings?.table ? "Inclus" : "Non inclus"}</p>
                              <Switch
                                checked={furnitureAndEquipment?.furnishings?.table}
                                onCheckedChange={() =>
                                  setFurnitureAndEquipment((prevState) => ({
                                    ...prevState,
                                    furnishings: { ...prevState?.furnishings, table: !prevState?.furnishings?.table },
                                  }))
                                }
                              />
                            </div>
                          </TableCell>
                          <TableCell className="font-medium flex items-center justify-between w-full">
                            <p>Canapé</p>

                            <div className="flex items-center gap-2">
                              <p>{furnitureAndEquipment?.furnishings?.sofa ? "Inclus" : "Non inclus"}</p>
                              <Switch
                                checked={furnitureAndEquipment?.furnishings?.sofa}
                                onCheckedChange={() =>
                                  setFurnitureAndEquipment((prevState) => ({
                                    ...prevState,
                                    furnishings: { ...prevState?.furnishings, sofa: !prevState?.furnishings?.sofa },
                                  }))
                                }
                              />
                            </div>
                          </TableCell>
                        </TableRow>
                      </div>
                    </TableCell>
                  </TableRow>
                </TableBody>
              </Table>
            </div>

            <div className="space-y-3">
              <p className="text-lg leading-none">Dépenses énergétiques</p>
              <Table>
                <TableBody className="border">
                  <TableRow className="flex flex-col sm:flex-row items-center justify-between">
                    <TableCell className="font-medium flex items-center justify-between w-full border-b sm:border-b-0 sm:border-r">
                      <p>Nature du chauffage</p>
                      <input
                        className="w-fit rounded-full border-grayDK px-5 text-center"
                        type="text"
                        name="heating_system"
                        placeholder="Fioul"
                        value={energyExpenses?.heating_system || ""}
                        onChange={(e) => setEnergyExpenses((curr) => ({ ...curr, heating_system: e.target.value }))}
                      />
                    </TableCell>
                    <TableCell className="font-medium flex items-center justify-between w-full">
                      <p>Type de chauffage</p>
                      <input
                        className="w-fit rounded-full border-grayDK px-5 text-center"
                        type="text"
                        name="type_of_heating"
                        placeholder="Collectif"
                        value={energyExpenses?.type_of_heating || ""}
                        onChange={(e) => setEnergyExpenses((curr) => ({ ...curr, type_of_heating: e.target.value }))}
                      />
                    </TableCell>
                  </TableRow>
                  <TableRow className="">
                    <TableCell className="font-medium w-full border-b space-y-3">
                      <p>Consommation</p>
                      <div className="border">
                        <TableRow className="flex flex-col sm:flex-row items-center justify-between">
                          <TableCell className="font-medium flex items-center justify-between w-full border-b sm:border-b-0 sm:border-r">
                            <p>Lettre</p>

                            <input
                              className="w-fit rounded-full border-grayDK px-5 text-center"
                              type="text"
                              name="consumption_letter"
                              placeholder="C"
                              value={energyExpenses?.consumption?.letter || ""}
                              onChange={(e) =>
                                setEnergyExpenses((curr) => ({
                                  ...curr,
                                  consumption: { ...curr.consumption, letter: e.target.value },
                                }))
                              }
                            />
                          </TableCell>
                          <TableCell className="font-medium flex items-center justify-between w-full">
                            <p>kWh/m2.an</p>

                            <input
                              className="w-fit rounded-full border-grayDK px-5 text-center"
                              type="number"
                              name="consumption_number"
                              placeholder="230"
                              value={energyExpenses?.consumption?.number || ""}
                              onChange={(e) =>
                                setEnergyExpenses((curr) => ({
                                  ...curr,
                                  consumption: { ...curr?.consumption, number: Number(e.target.value) },
                                }))
                              }
                            />
                          </TableCell>
                        </TableRow>
                      </div>
                    </TableCell>
                  </TableRow>
                  <TableRow className="">
                    <TableCell className="font-medium w-full border-b space-y-3">
                      <p>Emission</p>
                      <div className="border">
                        <TableRow className="flex flex-col sm:flex-row items-center justify-between">
                          <TableCell className="font-medium flex items-center justify-between w-full border-b sm:border-b-0 sm:border-r">
                            <p>Lettre</p>

                            <input
                              className="w-fit rounded-full border-grayDK px-5 text-center"
                              type="text"
                              name="emission_letter"
                              placeholder="D"
                              value={energyExpenses?.emission?.letter || ""}
                              onChange={(e) =>
                                setEnergyExpenses((curr) => ({
                                  ...curr,
                                  emission: { ...curr.emission, letter: e.target.value },
                                }))
                              }
                            />
                          </TableCell>
                          <TableCell className="font-medium flex items-center justify-between w-full">
                            <p>kg CO2/m2.an</p>

                            <input
                              className="w-fit rounded-full border-grayDK px-5 text-center"
                              type="number"
                              name="emission_number"
                              placeholder="38"
                              value={energyExpenses?.emission?.number || ""}
                              onChange={(e) =>
                                setEnergyExpenses((curr) => ({
                                  ...curr,
                                  emission: { ...curr?.emission, number: Number(e.target.value) },
                                }))
                              }
                            />
                          </TableCell>
                        </TableRow>
                      </div>
                    </TableCell>
                  </TableRow>

                  {/* <TableRow className="">
                    <TableCell className="font-medium w-full flex flex-col  justify-between">
                      <p>Diagnostic performance énergétique </p>
                      <TableCell className="font-medium w-full space-y-3">
                        <p>Consommation</p>
                        <div className="border">
                          <TableRow className="flex flex-col sm:flex-row items-center justify-between">
                            <TableCell className="font-medium flex items-center justify-between w-full border-b sm:border-b-0 sm:border-r">
                              <p>Lettre</p>

                              <input
                                className="w-fit rounded-full border-grayDK px-5 text-center"
                                type="text"
                                name="consumption_letter"
                                placeholder="C"
                                value={energyExpenses?.consumption?.letter || ""}
                                onChange={(e) =>
                                  setEnergyExpenses((curr) => ({
                                    ...curr,
                                    consumption: { ...curr.consumption, letter: e.target.value },
                                  }))
                                }
                              />
                            </TableCell>
                            <TableCell className="font-medium flex items-center justify-between w-full">
                              <p>kWh/m2.an</p>

                              <input
                                className="w-fit rounded-full border-grayDK px-5 text-center"
                                type="number"
                                name="consumption_number"
                                placeholder="230"
                                value={energyExpenses?.consumption?.number || ""}
                                onChange={(e) =>
                                  setEnergyExpenses((curr) => ({
                                    ...curr,
                                    consumption: { ...curr?.consumption, number: Number(e.target.value) },
                                  }))
                                }
                              />
                            </TableCell>
                          </TableRow>
                        </div>
                      </TableCell>
                      <TableCell className="font-medium w-full space-y-3">
                        <p>Emission</p>
                        <div className="border">
                          <TableRow className="flex flex-col sm:flex-row items-center justify-between">
                            <TableCell className="font-medium flex items-center justify-between w-full border-b sm:border-b-0 sm:border-r">
                              <p>Lettre</p>

                              <input
                                className="w-fit rounded-full border-grayDK px-5 text-center"
                                type="text"
                                name="emission_letter"
                                placeholder="D"
                                value={energyExpenses?.emission?.letter || ""}
                                onChange={(e) =>
                                  setEnergyExpenses((curr) => ({
                                    ...curr,
                                    emission: { ...curr.emission, letter: e.target.value },
                                  }))
                                }
                              />
                            </TableCell>
                            <TableCell className="font-medium flex items-center justify-between w-full">
                              <p>kg CO2/m2.an</p>

                              <input
                                className="w-fit rounded-full border-grayDK px-5 text-center"
                                type="number"
                                name="emission_number"
                                placeholder="38"
                                value={energyExpenses?.emission?.number || ""}
                                onChange={(e) =>
                                  setEnergyExpenses((curr) => ({
                                    ...curr,
                                    emission: { ...curr?.emission, number: Number(e.target.value) },
                                  }))
                                }
                              />
                            </TableCell>
                          </TableRow>
                        </div>
                      </TableCell>
                    </TableCell>
                  </TableRow> */}
                </TableBody>
              </Table>
            </div>

            <div className="space-y-3">
              <p className="text-lg leading-none">Mesures</p>
              <Table>
                <TableBody className="border">
                  <TableRow className="bg-gray-50">
                    <TableCell className="w-full border-b space-y-3 font-semibold">Son</TableCell>
                  </TableRow>
                  <TableRow className="flex flex-col sm:flex-row items-center justify-between">
                    <TableCell className="font-medium flex items-center justify-between w-full border-b sm:border-b-0 sm:border-r">
                      <p>Double Vitrage</p>
                      <Switch
                        checked={measures?.double_glazing}
                        onCheckedChange={() => setMeasures((curr) => ({ ...curr, double_glazing: !curr.double_glazing }))}
                      />
                    </TableCell>
                    <TableCell className="font-medium flex items-center justify-between w-full">
                      <p>Intensité sonore fenêtres ouvertes</p>
                      <div className="w-[100px] relative flex items-center font-bold">
                        <input
                          className="w-full rounded-full border-grayDK px-5"
                          min="0"
                          type="number"
                          name="sound_intensity_with_windows_open"
                          placeholder="40"
                          value={measures?.sound_intensity_with_windows_open || ""}
                          onChange={(e) =>
                            setMeasures((curr) => ({ ...curr, sound_intensity_with_windows_open: Number(e.target.value) }))
                          }
                        />
                        <p className="absolute left-[50px]">dB</p>
                      </div>
                    </TableCell>
                  </TableRow>
                  <TableRow className="flex flex-col sm:flex-row items-center justify-between">
                    <TableCell className="font-medium flex items-center justify-between w-full sm:border-r">
                      <p>Intensité sonore fenêtres fermées</p>
                      <div className="w-[100px] relative flex items-center font-bold">
                        <input
                          className="w-full rounded-full border-grayDK px-5"
                          min="0"
                          type="number"
                          name="sound_intensity_with_windows_closed"
                          placeholder="36"
                          value={measures?.sound_intensity_with_windows_closed || ""}
                          onChange={(e) =>
                            setMeasures((curr) => ({ ...curr, sound_intensity_with_windows_closed: Number(e.target.value) }))
                          }
                        />
                        <p className="absolute left-[50px]">dB</p>
                      </div>
                    </TableCell>
                    <TableCell className="hidden font-medium sm:flex items-center justify-between w-full"></TableCell>
                  </TableRow>
                </TableBody>
              </Table>
              <Table>
                <TableBody className="border">
                  <TableRow className="bg-gray-50">
                    <TableCell className="w-full border-b space-y-3 font-semibold">Luminosité</TableCell>
                  </TableRow>
                  <TableRow className="flex flex-col sm:flex-row items-center justify-between">
                    <TableCell className="font-medium flex items-center justify-between w-full border-b sm:border-b-0 sm:border-r">
                      <p>Orientation principale</p>
                      <input
                        className="w-fit rounded-full border-grayDK px-5 text-center"
                        type="text"
                        name="main_orientation"
                        placeholder="280° - Ouest"
                        value={measures?.main_orientation || ""}
                        onChange={(e) => setMeasures((curr) => ({ ...curr, main_orientation: e.target.value }))}
                      />
                    </TableCell>
                    <TableCell className="font-medium flex items-center justify-between w-full">
                      <p>Nombre de fenêtres</p>
                      <div className="w-[80px] relative flex items-center font-bold">
                        <input
                          className="w-full rounded-full border-grayDK px-5 text-center"
                          min="0"
                          type="number"
                          name="num_of_windows"
                          placeholder="4"
                          value={measures?.num_of_windows || ""}
                          onChange={(e) => setMeasures((curr) => ({ ...curr, num_of_windows: Number(e.target.value) }))}
                        />
                      </div>
                    </TableCell>
                  </TableRow>
                  <TableRow className="flex flex-col sm:flex-row items-center justify-between">
                    <TableCell className="font-medium flex items-center justify-between w-full sm:border-r">
                      <p>Appartement traversant</p>
                      <Switch
                        checked={measures?.openplan_apartment}
                        onCheckedChange={() => setMeasures((curr) => ({ ...curr, openplan_apartment: !curr.openplan_apartment }))}
                      />
                    </TableCell>
                    <TableCell className="hidden font-medium sm:flex items-center justify-between w-full"></TableCell>
                  </TableRow>
                </TableBody>
              </Table>
              <Table>
                <TableBody className="border">
                  <TableRow className="bg-gray-50">
                    <TableCell className="w-full border-b space-y-3 font-semibold">Caractéristiques</TableCell>
                  </TableRow>
                  <TableRow className="flex flex-col sm:flex-row items-center justify-between">
                    <TableCell className="font-medium flex items-center justify-between w-full border-b sm:border-b-0 sm:border-r">
                      <p>Nature du vis-à-vis</p>
                      <input
                        className="w-fit rounded-full border-grayDK px-5 text-center"
                        type="text"
                        name="opposite_side_nature"
                        placeholder="Rue"
                        value={measures?.opposite_side_nature || ""}
                        onChange={(e) => setMeasures((curr) => ({ ...curr, opposite_side_nature: e.target.value }))}
                      />
                    </TableCell>
                    <TableCell className="font-medium flex items-center justify-between w-full">
                      <p>Hauteur sous plafond</p>
                      <div className="w-[100px] relative flex items-center">
                        <input
                          className="w-full rounded-full border-grayDK px-5"
                          min="0"
                          type="number"
                          name="ceiling_height"
                          placeholder="280"
                          value={measures?.ceiling_height || ""}
                          onChange={(e) => setMeasures((curr) => ({ ...curr, ceiling_height: Number(e.target.value) }))}
                        />
                        <p className="absolute left-[60px]">cm</p>
                      </div>
                    </TableCell>
                  </TableRow>
                  <TableRow className="flex flex-col sm:flex-row items-center justify-between">
                    <TableCell className="font-medium flex items-center justify-between w-full border-b sm:border-b-0 sm:border-r">
                      <p>Distance au vis-à-vis</p>
                      <div className="w-[100px] relative flex items-center">
                        <input
                          className="w-full rounded-full border-grayDK px-5"
                          min="0"
                          type="number"
                          name="distance_from_opposite_side"
                          placeholder="10"
                          value={measures?.distance_from_opposite_side || ""}
                          onChange={(e) =>
                            setMeasures((curr) => ({ ...curr, distance_from_opposite_side: Number(e.target.value) }))
                          }
                        />
                        <p className="absolute left-[60px]">m</p>
                      </div>
                    </TableCell>
                    <TableCell className="font-medium flex items-center justify-between w-full">
                      <p>Étage</p>
                      <input
                        className="w-[100px] rounded-full border-grayDK px-5 text-center"
                        type="text"
                        name="floor"
                        placeholder="5 / 6"
                        value={generalFeatures?.floor || ""}
                        onChange={(e) => setGeneralFeatures((curr) => ({ ...curr, floor: e.target.value }))}
                      />
                    </TableCell>
                  </TableRow>
                </TableBody>
              </Table>
              <Table>
                <TableBody className="border">
                  <TableRow className="bg-gray-50">
                    <TableCell className="w-full border-b space-y-3 font-semibold">Caractéristiques</TableCell>
                  </TableRow>
                  <TableRow className="flex flex-col sm:flex-row items-center justify-between">
                    <TableCell className="font-medium flex items-center justify-between w-full">
                      <p>Taux d'humidité</p>
                      <div className="w-[100px] relative flex items-center">
                        <input
                          className="w-full rounded-full border-grayDK px-5"
                          min="0"
                          type="number"
                          name="Taux d'humidité"
                          placeholder="49"
                          value={measures?.humidity_level || ""}
                          onChange={(e) => setMeasures((curr) => ({ ...curr, humidity_level: Number(e.target.value) }))}
                        />
                        <p className="absolute left-[60px]">%</p>
                      </div>
                    </TableCell>
                    <TableCell className="font-medium flex items-center justify-between w-full"></TableCell>
                  </TableRow>
                </TableBody>
              </Table>
            </div>

            <div className="space-y-3">
              <p className="text-lg leading-none">Transports à proximité</p>

              <Table>
                <TableBody className="border">
                  <TableRow className="bg-gray-50">
                    <TableCell className="w-full border-b space-y-3 font-semibold">Metro</TableCell>
                  </TableRow>

                  {nearbyTransports?.map((transport, i) =>
                    transport?.type === PropertyTransportTypes.METRO ? (
                      <TableRow
                        className="flex flex-col sm:flex-row items-center justify-between"
                        key={`$metro-${transport?.line}-${i}`}
                      >
                        <TableCell className="font-medium flex items-center justify-between w-full border-b sm:border-b-0 sm:border-r">
                          <div className="space-y-2">
                            <p className="font-semibold">Ligne</p>
                            <p>{transport?.line}</p>
                          </div>
                          <div className="space-y-2">
                            <p className="font-semibold">Station</p>
                            <p>{transport?.station}</p>
                          </div>
                          <div className="space-y-2">
                            <p className="font-semibold">Distance</p>
                            <p>{transport?.distance}m</p>
                          </div>
                          <button
                            className="text-red-500 font-bold mr-5"
                            onClick={() => setNearbyTransports((curr) => curr.filter((_, index) => index !== i))}
                          >
                            Supprimer
                          </button>
                        </TableCell>
                      </TableRow>
                    ) : null
                  )}

                  <TableRow className="flex flex-col sm:flex-row items-center justify-between">
                    <TableCell className="font-medium flex items-center justify-between w-full border-b sm:border-b-0 sm:border-r">
                      <div className="space-y-2">
                        <p>Ligne</p>
                        <input
                          className="w-[70px] rounded-full border-grayDK px-5 text-center"
                          min="0"
                          type="text"
                          name="metro_line"
                          placeholder="1"
                          value={metro.line || ""}
                          onChange={(e) => setMetro((curr) => ({ ...curr, line: e.target.value }))}
                        />
                      </div>
                      <div className="space-y-2">
                        <p>Station</p>
                        <input
                          className="w-fit rounded-full border-grayDK px-5"
                          type="text"
                          name="metro_station"
                          placeholder="Rambuteau"
                          value={metro.station || ""}
                          onChange={(e) => setMetro((curr) => ({ ...curr, station: e.target.value }))}
                        />
                      </div>
                      <div className="space-y-2">
                        <p>Distance</p>
                        <div className="w-[100px] relative flex items-center">
                          <input
                            className="w-full rounded-full border-grayDK px-5"
                            min="0"
                            type="number"
                            name="metro_distance"
                            placeholder="100"
                            value={metro.distance || ""}
                            onChange={(e) => setMetro((curr) => ({ ...curr, distance: Number(e.target.value) }))}
                          />
                          <p className="absolute left-[60px]">m</p>
                        </div>
                      </div>

                      <button
                        onClick={() => setNearbyTransports((curr) => [...curr, { type: PropertyTransportTypes.METRO, ...metro }])}
                        className="text-greenDK font-bold mr-5"
                      >
                        Ajouter
                      </button>
                    </TableCell>
                  </TableRow>
                  <TableRow className="bg-gray-50">
                    <TableCell className="w-full border-b space-y-3 font-semibold">Bus</TableCell>
                  </TableRow>
                  {nearbyTransports?.map((transport, i) =>
                    transport?.type === PropertyTransportTypes.BUS ? (
                      <TableRow
                        className="flex flex-col sm:flex-row items-center justify-between"
                        key={`$bus-${transport?.line}-${i}`}
                      >
                        <TableCell className="font-medium flex items-center justify-between w-full border-b sm:border-b-0 sm:border-r">
                          <div className="space-y-2">
                            <p className="font-semibold">Ligne</p>
                            <p>{transport?.line}</p>
                          </div>
                          <div className="space-y-2">
                            <p className="font-semibold">Station</p>
                            <p>{transport?.station}</p>
                          </div>
                          <div className="space-y-2">
                            <p className="font-semibold">Distance</p>
                            <p>{transport?.distance}m</p>
                          </div>
                          <button
                            className="text-red-500 font-bold mr-5"
                            onClick={() => setNearbyTransports((curr) => curr.filter((_, index) => index !== i))}
                          >
                            Supprimer
                          </button>
                        </TableCell>
                      </TableRow>
                    ) : null
                  )}

                  <TableRow className="flex flex-col sm:flex-row items-center justify-between">
                    <TableCell className="font-medium flex items-center justify-between w-full border-b sm:border-b-0 sm:border-r">
                      <div className="space-y-2">
                        <p>Ligne</p>
                        <input
                          className="w-[70px] rounded-full border-grayDK px-5 text-center"
                          min="0"
                          type="text"
                          name="bus_line"
                          placeholder="1"
                          value={bus.line || ""}
                          onChange={(e) => setBus((curr) => ({ ...curr, line: e.target.value }))}
                        />
                      </div>
                      <div className="space-y-2">
                        <p>Station</p>
                        <input
                          className="w-fit rounded-full border-grayDK px-5"
                          type="text"
                          name="bus_station"
                          placeholder="Rambuteau"
                          value={bus.station || ""}
                          onChange={(e) => setBus((curr) => ({ ...curr, station: e.target.value }))}
                        />
                      </div>
                      <div className="space-y-2">
                        <p>Distance</p>
                        <div className="w-[100px] relative flex items-center">
                          <input
                            className="w-full rounded-full border-grayDK px-5"
                            min="0"
                            type="number"
                            name="bus_distance"
                            placeholder="100"
                            value={bus.distance || ""}
                            onChange={(e) => setBus((curr) => ({ ...curr, distance: Number(e.target.value) }))}
                          />
                          <p className="absolute left-[60px]">m</p>
                        </div>
                      </div>

                      <button
                        onClick={() => setNearbyTransports((curr) => [...curr, { type: PropertyTransportTypes.BUS, ...bus }])}
                        className="text-greenDK font-bold mr-5"
                      >
                        Ajouter
                      </button>
                    </TableCell>
                  </TableRow>
                  <TableRow className="bg-gray-50">
                    <TableCell className="w-full border-b space-y-3 font-semibold">Train</TableCell>
                  </TableRow>
                  {nearbyTransports?.map((transport, i) =>
                    transport?.type === PropertyTransportTypes.TRAIN ? (
                      <TableRow
                        className="flex flex-col sm:flex-row items-center justify-between"
                        key={`$train-${transport?.line}-${i}`}
                      >
                        <TableCell className="font-medium flex items-center justify-between w-full border-b sm:border-b-0 sm:border-r">
                          <div className="space-y-2">
                            <p className="font-semibold">Type</p>
                            <p>{transport?.train_type}</p>
                          </div>
                          <div className="space-y-2">
                            <p className="font-semibold">Ligne</p>
                            <p>{transport?.line}</p>
                          </div>
                          <div className="space-y-2">
                            <p className="font-semibold">Station</p>
                            <p>{transport?.station}</p>
                          </div>
                          <div className="space-y-2">
                            <p className="font-semibold">Distance</p>
                            <p>{transport?.distance}m</p>
                          </div>
                          <button
                            className="text-red-500 font-bold mr-5"
                            onClick={() => setNearbyTransports((curr) => curr.filter((_, index) => index !== i))}
                          >
                            Supprimer
                          </button>
                        </TableCell>
                      </TableRow>
                    ) : null
                  )}

                  <TableRow className="flex flex-col sm:flex-row items-center justify-between">
                    <TableCell className="font-medium flex items-center justify-between w-full border-b sm:border-b-0 sm:border-r">
                      <div className="space-y-2">
                        <p>Type</p>
                        <input
                          className="w-[100px] rounded-full border-grayDK px-5 text-center"
                          type="text"
                          name="train_type"
                          placeholder="RER"
                          value={train.train_type || ""}
                          onChange={(e) => setTrain((curr) => ({ ...curr, train_type: e.target.value }))}
                        />
                      </div>
                      <div className="space-y-2">
                        <p>Ligne</p>
                        <input
                          className="w-[70px] rounded-full border-grayDK px-5 text-center"
                          min="0"
                          type="text"
                          name="train_line"
                          placeholder="1"
                          value={train.line || ""}
                          onChange={(e) => setTrain((curr) => ({ ...curr, line: e.target.value }))}
                        />
                      </div>
                      <div className="space-y-2">
                        <p>Station</p>
                        <input
                          className="w-fit rounded-full border-grayDK px-5"
                          type="text"
                          name="train_station"
                          placeholder="Châtelet–Les Halles"
                          value={train.station || ""}
                          onChange={(e) => setTrain((curr) => ({ ...curr, station: e.target.value }))}
                        />
                      </div>
                      <div className="space-y-2">
                        <p>Distance</p>
                        <div className="w-[100px] relative flex items-center">
                          <input
                            className="w-full rounded-full border-grayDK px-5"
                            min="0"
                            type="number"
                            name="train_distance"
                            placeholder="100"
                            value={train.distance || ""}
                            onChange={(e) => setTrain((curr) => ({ ...curr, distance: Number(e.target.value) }))}
                          />
                          <p className="absolute left-[60px]">m</p>
                        </div>
                      </div>

                      <button
                        onClick={() => setNearbyTransports((curr) => [...curr, { type: PropertyTransportTypes.TRAIN, ...train }])}
                        className="text-greenDK font-bold mr-5"
                      >
                        Ajouter
                      </button>
                    </TableCell>
                  </TableRow>
                </TableBody>
              </Table>
            </div>
          </div>
        </div>
        <div className=" sticky top-0 min-w-[350px]">
          <Card className="p-5 shadow-shadowDK space-y-5 w-full">
            {propertyData?.published ? (
              <a
                href={`/appartements/${propertyData?.webpage_slug}`}
                target="_blank"
                rel="noreferrer noopener"
                className="bg-greenDK py-3 text-white rounded-full w-full block text-center"
              >
                Voir le logement
              </a>
            ) : null}
            <button
              className={classNames(
                "bg-greenDK py-3 text-white rounded-full w-full",
                propertyData?.published ? "bg-orangeDK text-white" : "bg-greenDK text-white"
              )}
              onClick={publishProperty}
            >
              {propertyData?.published ? "Dépublier" : "Publier"}
            </button>
            <button className={classNames("bg-greenDK py-3 text-white rounded-full w-full")} onClick={updateProperty}>
              Mettre à jour
            </button>
          </Card>
        </div>
      </div>
    </div>
  );
}
