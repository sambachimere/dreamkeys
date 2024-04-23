import { useEffect, useMemo, useState } from "react";
import FsLightbox from "fslightbox-react";
import { TrashIcon } from "lucide-react";
import { trimPropertiesRelations } from "@/lib/properties/properties-utils";
import { AttributesOfProperties, Properties } from "@/services/client/properties-service";
import { MagnifyingGlassIcon } from "@heroicons/react/24/outline";
import { UppyUploader } from "../../uppy-uploader";
import { usePropertiesStore } from "@/stores/properties/properties-store";
import { useMutation, useQuery } from "@tanstack/react-query";
import { toast } from "react-hot-toast";
import { PropertyPhoto } from "@/types/database/Properties/property-medias/PropertyPhoto";
import { HandlePropertyPhotosGET } from "@/app/api/admin/handle-property-photos/route";
import { Button } from "@/components/ui/button";

export type AdminPropertyPhotosProps = {};
export function AdminPropertyPhotos({}: AdminPropertyPhotosProps) {
  const [selectedProperty, setSelectedProperty] = usePropertiesStore((state) => [
    state.selectedProperty,
    state.setSelectedProperty,
  ]);

  const fetchPropertyPhotosQuery = useQuery({
    queryKey: [`fetchPhotosFilesForPropertyId${selectedProperty.property_id}`],
    queryFn: fetchPublicPropertyPhotosFromStorage,
    initialData: [],
  });

  const updatePropertyPhotosMutation = useMutation({
    mutationKey: [`updatePropertyPhotosForPropertyId${selectedProperty.property_id}`],
    mutationFn: (overrides: AttributesOfProperties) => updatePropertyData(overrides),
    onSuccess(updatedProperty) {
      setSelectedProperty(updatedProperty);
      toast.success("[Photos] Property updated", { position: "bottom-right" });
    },
    onError: (error) => {
      toast.error("[Photos] Error updating property", { position: "bottom-right" });
      console.error(error);
    },
    onSettled: () => {
      fetchPropertyPhotosQuery.refetch();
    },
  });

  /** Map of Photos filepath to description, used to sync storage with DB */
  const photosFilepathToDescriptionMap: { [filepath: string]: PropertyPhoto } = useMemo(() => {
    const _selectedProperty = selectedProperty; //|| property;

    if (!_selectedProperty.property_photos) {
      return {};
    }

    const _photos = _selectedProperty.property_photos as PropertyPhoto[];
    const _photosMap = _photos.reduce(
      (cumul, current) => {
        return { ...cumul, [current.image_filepath]: current };
      },
      {} as { [filepath: string]: PropertyPhoto },
    );

    return _photosMap;
  }, [selectedProperty.property_photos]);

  useEffect(() => {
    syncPhotosStorageWithDB();
  }, []);

  async function fetchPublicPropertyPhotosFromStorage() {
    const images = await fetch(
      `/api/admin/handle-property-photos?` +
        new URLSearchParams({
          propertyId: selectedProperty.property_id.toString(),
        }),
    ).then((res) => res.json());

    return images as HandlePropertyPhotosGET;
  }

  /** Sync Photos storage with DB, storage is the trusted source of truth */
  async function syncPhotosStorageWithDB() {
    try {
      const storageImages: HandlePropertyPhotosGET = await fetch(
        `/api/admin/handle-property-photos?` +
          new URLSearchParams({
            propertyId: selectedProperty.property_id.toString(),
          }),
      ).then((res) => res.json());

      const mergedPhotos = storageImages.map((storageImage) => {
        const propertyPhoto: PropertyPhoto = {
          image_filepath: storageImage.filePath,
          description: photosFilepathToDescriptionMap[storageImage.filePath].description || "",
        };
        return propertyPhoto;
      });

      updatePropertyPhotosMutation.mutate({ property_photos: mergedPhotos });

      return storageImages;
    } catch (error) {
      toast.error("Error syncing photos storage with DB");
      console.error("[syncPhotosStorageWithDB] Error", error);
    }
  }

  async function handleFilesUpload(filePaths: string[]) {
    const currentPropertyPhotos = (selectedProperty.property_photos || []) as PropertyPhoto[];
    const newPropertyPhotos: PropertyPhoto[] = filePaths.map((filePath) => ({
      image_filepath: filePath,
      description: "",
    }));
    const updatedPropertyPhotos = [...currentPropertyPhotos, ...newPropertyPhotos];

    updatePropertyPhotosMutation.mutate({ property_photos: updatedPropertyPhotos });
  }

  async function updatePropertyData(overrides: AttributesOfProperties = {}) {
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
    <section className="admin-property-photos">
      <header className="flex items-center gap-4">
        <p className="mb-2 text-2xl text-greenDK">Photos de la propriété</p>
        <span>{updatePropertyPhotosMutation.isPending && <p className="text-gray-500">Updating property...</p>}</span>
      </header>

      <UppyUploader
        id={`UppyUploader-properties/${selectedProperty.property_id}/photos`}
        bucketName="properties"
        folder={`${selectedProperty.property_id}/photos`}
        onFilesUploaded={handleFilesUpload}
      />
      <div className="mb-8 flex flex-col gap-4 rounded-md border p-5">
        <FileImagesForm
          photosFilepathToDataMap={photosFilepathToDescriptionMap}
          fetchPropertyPhotosQuery={fetchPropertyPhotosQuery}
          updatePropertyPhotoMutation={updatePropertyPhotosMutation}
        />
      </div>
    </section>
  );
}

export type FileImagesFormProps = {
  photosFilepathToDataMap: { [filepath: string]: PropertyPhoto };
  fetchPropertyPhotosQuery: ReturnType<typeof useQuery<HandlePropertyPhotosGET>>;
  updatePropertyPhotoMutation?: ReturnType<typeof useMutation<Properties["Row"], Error, AttributesOfProperties, unknown>>;
};
export function FileImagesForm({
  photosFilepathToDataMap,
  fetchPropertyPhotosQuery,
  updatePropertyPhotoMutation,
}: FileImagesFormProps) {
  const [selectedProperty] = usePropertiesStore((state) => [state.selectedProperty]);
  const [tmpPhotosFilepathToDescriptionMap, setTmpPhotosFilepathToDescriptionMap] = useState(
    {} as typeof photosFilepathToDataMap,
  );

  const [lightboxController, setLightboxController] = useState({
    toggler: false,
    slide: 1,
  });

  useEffect(() => {
    setTmpPhotosFilepathToDescriptionMap({ ...photosFilepathToDataMap });
  }, [photosFilepathToDataMap]);

  async function handleMediasDelete(filePath: string) {
    if (!fetchPropertyPhotosQuery.data) {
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

      const updatedMedias = selectedProperty.property_photos?.filter((media: PropertyPhoto) => media.image_filepath !== filePath);
      updatePropertyPhotoMutation.mutate({ property_photos: updatedMedias });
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
    const updatedPropertyPhoto: PropertyPhoto[] = Object.values(tmpPhotosFilepathToDescriptionMap);

    updatePropertyPhotoMutation.mutate({ property_photos: updatedPropertyPhoto });
  }

  if (fetchPropertyPhotosQuery.isLoading) {
    return <p className="text-2xl text-gray-500">Loading...</p>;
  }

  if (fetchPropertyPhotosQuery.isError) {
    return <p className="text-2xl text-gray-500">Error</p>;
  }

  if (fetchPropertyPhotosQuery.data?.length === 0) {
    return <p className="text-2xl text-gray-500">Aucunes photos</p>;
  }

  return (
    <form id="test-form" className="flex flex-col gap-4" onSubmit={handleSubmit}>
      <div className="grid gap-2 sm:grid-cols-4">
        {fetchPropertyPhotosQuery.data?.map((image, index: number) => (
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
                defaultValue={photosFilepathToDataMap[image.filePath]?.description || ""}
                value={tmpPhotosFilepathToDescriptionMap[image.filePath]?.description || ""}
                onChange={(e) =>
                  setTmpPhotosFilepathToDescriptionMap((curr) => ({
                    ...curr,
                    [image.filePath]: {
                      ...curr[image.filePath],
                      description: e.target.value,
                    },
                  }))
                }
              />
            </div>
          </div>
        ))}
      </div>

      <footer className="flex justify-end gap-2">
        <Button
          type="button"
          variant="secondary"
          onClick={() => {
            console.log("reset", photosFilepathToDataMap);
            setTmpPhotosFilepathToDescriptionMap({ ...photosFilepathToDataMap });
          }}
        >
          Reset
        </Button>
        <Button type="submit">Submit</Button>
      </footer>
      <FsLightbox
        toggler={lightboxController.toggler}
        sources={[...fetchPropertyPhotosQuery.data?.map((image) => image.url)]}
        types={[...new Array(fetchPropertyPhotosQuery.data?.length).fill("image")]}
        slide={lightboxController.slide}
      />
    </form>
  );
}
