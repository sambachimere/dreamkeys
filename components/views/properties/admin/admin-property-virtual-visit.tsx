"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import FsLightbox from "fslightbox-react";
import { TrashIcon } from "lucide-react";
import { trimPropertiesRelations } from "@/lib/properties/properties-utils";
import { AttributesOfProperties, KeyOfProperties, Properties } from "@/services/client/properties-service";
import { MagnifyingGlassIcon } from "@heroicons/react/24/outline";
import { UppyUploader } from "../../uppy-uploader";
import { PropertyMedia } from "@/types/database/Properties/PropertyMedia";
import { usePropertiesStore } from "@/stores/PropertiesStore";
import { useMutation, useQuery } from "@tanstack/react-query";
import { toast } from "react-hot-toast";
import { HandlePropertyVirtualVisitsGET } from "@/app/api/admin/handle-property-virtual-visits/route";
import { PropertyVirtualVisit } from "@/types/database/Properties/PropertyVirtualVisit";
import { Button } from "@/components/UI/button";
import { RoomType } from "@/types/database/Properties/RoomType";

export type AdminPropertyVirtualVisitProps = {};
export function AdminPropertyVirtualVisit({}: AdminPropertyVirtualVisitProps) {
  const [selectedProperty, setSelectedProperty] = usePropertiesStore((state) => [
    state.selectedProperty,
    state.setSelectedProperty,
  ]);

  const fetchPropertyVirtualVisitsQuery = useQuery({
    queryKey: [`fetchVirtualVisitsFilesForPropertyId${selectedProperty.property_id}`],
    queryFn: fetchPublicPropertyVirtualVisitsFromStorage,
    initialData: [],
  });

  const updatePropertyVirtualVisitMutation = useMutation({
    mutationKey: [`updateVirtualVisitsForPropertyId${selectedProperty.property_id}`],
    mutationFn: (overrides: AttributesOfProperties) => updatePropertyData(overrides),
    onSuccess(updatedProperty, variables, context) {
      setSelectedProperty(updatedProperty);
      toast.success("[Virtual Visits] Property updated", { position: "bottom-right" });
    },
    onError: (error) => {
      toast.error("[Virtual Visits] Error updating property", { position: "bottom-right" });
      console.error(error);
    },
    onSettled: () => {
      fetchPropertyVirtualVisitsQuery.refetch();
    },
  });

  // TODO maybe create a computed value automatically recalculated when selectedProperty changes
  /** Map of virtual visits filepath to description, used to sync storage with DB */
  const virtualVisitsFilepathToDataMap: { [filepath: string]: PropertyVirtualVisit } = useMemo(() => {
    if (!selectedProperty.property_virtual_visits) {
      return {};
    }

    const _virtualVisits = selectedProperty.property_virtual_visits as PropertyVirtualVisit[];
    const _virtualVisitsMap = _virtualVisits.reduce(
      (cumul, current) => {
        const _propertyVirtualVisit: PropertyVirtualVisit = {
          image_filepath: current.image_filepath,
          description: current.description,
          type: current.type,
        };

        return {
          ...cumul, //
          [current.image_filepath]: _propertyVirtualVisit,
        };
      },
      {} as { [filepath: string]: PropertyVirtualVisit },
    );

    return _virtualVisitsMap;
  }, [selectedProperty.property_virtual_visits]);

  useEffect(() => {
    syncVirtualVisitsStorageWithDB();
  }, []);

  async function fetchPublicPropertyVirtualVisitsFromStorage() {
    const images = await fetch(
      `/api/admin/handle-property-virtual-visits?` +
        new URLSearchParams({
          propertyId: selectedProperty.property_id.toString(),
        }),
    ).then((res) => res.json());

    return images as HandlePropertyVirtualVisitsGET;
  }

  /** Sync virtual visits storage with DB, storage is the trusted source of truth */
  async function syncVirtualVisitsStorageWithDB() {
    try {
      const storageImages: HandlePropertyVirtualVisitsGET = await fetch(
        `/api/admin/handle-property-virtual-visits?` +
          new URLSearchParams({
            propertyId: selectedProperty.property_id.toString(),
          }),
      ).then((res) => res.json());

      const mergedVirtualVisits = storageImages.map((storageImage) => {
        const propertyVirtualVisit: PropertyVirtualVisit = {
          image_filepath: storageImage.filePath,
          description: virtualVisitsFilepathToDataMap[storageImage.filePath].description || "",
          type: virtualVisitsFilepathToDataMap[storageImage.filePath].type,
        };

        return propertyVirtualVisit;
      });

      updatePropertyVirtualVisitMutation.mutate({ property_virtual_visits: mergedVirtualVisits });
      return storageImages;
    } catch (error) {
      toast.error("Error syncing virtual visits storage with DB");
      console.error("[syncVirtualVisitsStorageWithDB] Error", error);
    }
  }

  async function handleFilesUpload(filePaths: string[]) {
    const currentVirtualVisits = (selectedProperty.property_virtual_visits || []) as PropertyVirtualVisit[];
    const newVirtualVisits: PropertyVirtualVisit[] = filePaths.map((filePath) => ({
      image_filepath: filePath,
      description: "",
      type: null,
    }));

    const updatedVirtualVisits = [...currentVirtualVisits, ...newVirtualVisits];
    updatePropertyVirtualVisitMutation.mutate({ property_virtual_visits: updatedVirtualVisits });
  }

  async function updatePropertyData(
    overrides: { [key in KeyOfProperties]?: Properties["Row"][key] } = {},
  ): Promise<Properties["Row"]> {
    const updatedData = {
      ...trimPropertiesRelations(selectedProperty),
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

    return updatedProperty as Properties["Row"];
  }

  if (!selectedProperty) {
    return <p className="text-2xl text-gray-500">Loading selected property...</p>;
  }

  return (
    <section className="admin-property-virtual-visit">
      <header className="flex items-center gap-4">
        <p className="mb-2 text-2xl text-greenDK">Visites virtuelles de la propriété</p>
        <span>{updatePropertyVirtualVisitMutation.isPending && <p className="text-gray-500">Updating property...</p>}</span>
      </header>

      <UppyUploader
        id={`UppyUploader-properties/${selectedProperty.property_id}/virtual-visits`}
        bucketName="properties"
        folder={`${selectedProperty.property_id}/virtual-visits`}
        onFilesUploaded={handleFilesUpload}
      />
      <div className="mb-8 flex flex-col gap-4 rounded-md border p-5">
        <FileImagesForm
          virtualVisitsFilepathToDataMap={virtualVisitsFilepathToDataMap}
          fetchPropertyVirtualVisitsQuery={fetchPropertyVirtualVisitsQuery}
          updatePropertyVirtualVisitMutation={updatePropertyVirtualVisitMutation}
        />
      </div>
    </section>
  );
}

export type FileImagesFormProps = {
  virtualVisitsFilepathToDataMap: { [filepath: string]: PropertyVirtualVisit };
  fetchPropertyVirtualVisitsQuery: ReturnType<typeof useQuery<HandlePropertyVirtualVisitsGET>>;
  updatePropertyVirtualVisitMutation?: ReturnType<typeof useMutation<Properties["Row"], Error, AttributesOfProperties, unknown>>;
};
export function FileImagesForm({
  virtualVisitsFilepathToDataMap,
  fetchPropertyVirtualVisitsQuery,
  updatePropertyVirtualVisitMutation,
}: FileImagesFormProps) {
  const [selectedProperty] = usePropertiesStore((state) => [state.selectedProperty]);
  const [tmpVirtualVisitsFilepathToDescriptionMap, setTmpVirtualVisitsFilepathToDescriptionMap] = useState(
    {} as typeof virtualVisitsFilepathToDataMap,
  );

  const [lightboxController, setLightboxController] = useState({
    toggler: false,
    slide: 1,
  });

  useEffect(() => {
    setTmpVirtualVisitsFilepathToDescriptionMap({ ...virtualVisitsFilepathToDataMap });
  }, [virtualVisitsFilepathToDataMap]);

  async function handleMediasDelete(filePath: string) {
    if (!fetchPropertyVirtualVisitsQuery.data) {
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

      const updatedMedias = selectedProperty.property_virtual_visits?.filter(
        (media: PropertyMedia) => media.image_filepath !== filePath,
      );
      updatePropertyVirtualVisitMutation.mutate({ property_virtual_visits: updatedMedias });
    } catch (error) {
      toast.error("Error deleting media");
      console.error("Error deleting media: ", error);
    }
  }

  function toggleLightboxOnSlide(index: number) {
    setLightboxController({
      toggler: !lightboxController.toggler,
      slide: index + 1,
    });
  }

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const updatedPropertyVirtualVisit: PropertyVirtualVisit[] = Object.values(tmpVirtualVisitsFilepathToDescriptionMap);

    updatePropertyVirtualVisitMutation.mutate({ property_virtual_visits: updatedPropertyVirtualVisit });
  }

  if (fetchPropertyVirtualVisitsQuery.isLoading) {
    return <p className="text-2xl text-gray-500">Loading...</p>;
  }

  if (fetchPropertyVirtualVisitsQuery.isError) {
    return <p className="text-2xl text-gray-500">Error</p>;
  }

  if (fetchPropertyVirtualVisitsQuery.data?.length === 0) {
    return <p className="text-2xl text-gray-500">Aucunes images</p>;
  }

  return (
    <form id="test-form" className="flex flex-col gap-4" onSubmit={handleSubmit}>
      <div className="grid gap-2 sm:grid-cols-4">
        {fetchPropertyVirtualVisitsQuery.data?.map((image, index: number) => (
          <div key={`property-image-${image.url}`} className="group relative">
            <div className="relative">
              <img src={image.url} alt={`Property image ${image.url}`} className="aspect-square w-full object-cover" />
              <div className="absolute left-0 top-0 flex h-full w-full items-center justify-center gap-4 opacity-0 group-hover:bg-[rgba(0,0,0,0.5)] group-hover:opacity-100">
                <button title="zoom" type="button" onClick={() => toggleLightboxOnSlide(index)}>
                  <MagnifyingGlassIcon className="w-7 text-white hover:text-greenDK" />
                </button>
                <button title="delete" type="button" onClick={() => handleMediasDelete(image.filePath)}>
                  <TrashIcon className="w-7 text-white hover:text-greenDK" />
                </button>
              </div>
            </div>
            <div className="relative">
              <input type="hidden" name="image_filepath" value={image.filePath} />
              <input
                className="w-full"
                type="text"
                name="description"
                defaultValue={virtualVisitsFilepathToDataMap[image.filePath]?.description || ""}
                value={tmpVirtualVisitsFilepathToDescriptionMap[image.filePath]?.description || ""}
                onChange={(e) =>
                  setTmpVirtualVisitsFilepathToDescriptionMap((curr) => ({
                    ...curr,
                    [image.filePath]: {
                      ...curr[image.filePath],
                      description: e.target.value,
                    },
                  }))
                }
              />
            </div>
            <select
              className="w-full"
              name="type"
              defaultValue={virtualVisitsFilepathToDataMap[image.filePath]?.type ?? RoomType.Other}
              value={tmpVirtualVisitsFilepathToDescriptionMap[image.filePath]?.type ?? RoomType.Other}
              onChange={(e) =>
                setTmpVirtualVisitsFilepathToDescriptionMap((curr) => ({
                  ...curr,
                  [image.filePath]: {
                    ...curr[image.filePath],
                    type: e.target.value as RoomType,
                  },
                }))
              }
            >
              <option value={RoomType.Balcon}>Balcon</option>
              <option value={RoomType.Bathroom}>Bathroom</option>
              <option value={RoomType.Bedroom}>Bedroom</option>
              <option value={RoomType.DiningRoom}>Dining Room</option>
              <option value={RoomType.Dressing}>Dressing</option>
              <option value={RoomType.Entry}>Entry</option>
              <option value={RoomType.Garden}>Garden</option>
              <option value={RoomType.Kitchen}>Kitchen</option>
              <option value={RoomType.LivingRoom}>Living room</option>
              <option value={RoomType.Window}>Window</option>
              <option value={RoomType.Other}>Other</option>
            </select>
          </div>
        ))}
      </div>

      <footer className="flex justify-end gap-2">
        <Button
          type="button"
          variant="secondary"
          onClick={() => {
            console.log("reset", virtualVisitsFilepathToDataMap);
            setTmpVirtualVisitsFilepathToDescriptionMap({ ...virtualVisitsFilepathToDataMap });
          }}
        >
          Reset
        </Button>
        <Button type="submit">Submit</Button>
      </footer>
      <FsLightbox
        toggler={lightboxController.toggler}
        sources={[...fetchPropertyVirtualVisitsQuery.data?.map((image) => image.url)]}
        types={[...new Array(fetchPropertyVirtualVisitsQuery.data?.length).fill("image")]}
        slide={lightboxController.slide}
      />
    </form>
  );
}
