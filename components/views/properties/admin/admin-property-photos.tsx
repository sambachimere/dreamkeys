import { useEffect, useMemo, useState } from "react";
import FsLightbox from "fslightbox-react";
import { Search, Trash2 } from "lucide-react";
import { trimPropertiesRelations } from "@/lib/properties/properties-utils";
import { AttributesOfProperties, Properties } from "@/services/client/properties-service";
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
      toast.success("Photos mises à jour", { position: "bottom-right" });
    },
    onError: (error) => {
      toast.error("Erreur lors de la mise à jour des photos", { position: "bottom-right" });
      console.error(error);
    },
    onSettled: () => {
      fetchPropertyPhotosQuery.refetch();
    },
  });

  const photosFilepathToDescriptionMap: { [filepath: string]: PropertyPhoto } = useMemo(() => {
    if (!selectedProperty.property_photos) {
      return {};
    }

    const _photos = selectedProperty.property_photos as PropertyPhoto[];
    return _photos.reduce(
      (cumul, current) => ({ ...cumul, [current.image_filepath]: current }),
      {} as { [filepath: string]: PropertyPhoto },
    );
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

    return (Array.isArray(images) ? images : []) as HandlePropertyPhotosGET;
  }

  async function syncPhotosStorageWithDB() {
    try {
      const storageImages = await fetchPublicPropertyPhotosFromStorage();
      if (!Array.isArray(storageImages) || storageImages.length === 0) return storageImages;

      const mergedPhotos = storageImages.map((storageImage) => ({
        image_filepath: storageImage.filePath,
        description: photosFilepathToDescriptionMap[storageImage.filePath]?.description || "",
      }));

      updatePropertyPhotosMutation.mutate({ property_photos: mergedPhotos });
      return storageImages;
    } catch (error) {
      console.error("[syncPhotosStorageWithDB] Error", error);
    }
  }

  async function handleFilesUpload(filePaths: string[]) {
    const currentPropertyPhotos = (selectedProperty.property_photos || []) as PropertyPhoto[];
    const newPropertyPhotos: PropertyPhoto[] = filePaths.map((filePath) => ({
      image_filepath: filePath,
      description: "",
    }));
    updatePropertyPhotosMutation.mutate({ property_photos: [...currentPropertyPhotos, ...newPropertyPhotos] });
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
    return <p className="text-sm text-slate-500">Chargement du logement…</p>;
  }

  return (
    <section className="space-y-4 rounded-xl border border-slate-200/80 bg-white p-6 shadow-surface">
      <header className="flex items-center justify-between gap-4">
        <h3 className="text-base font-semibold text-darkBlueDK">Photos du logement</h3>
        {updatePropertyPhotosMutation.isPending ? (
          <span className="text-xs text-slate-500">Mise à jour…</span>
        ) : null}
      </header>

      <UppyUploader
        id={`UppyUploader-properties/${selectedProperty.property_id}/photos`}
        bucketName="properties"
        folder={`${selectedProperty.property_id}/photos`}
        onFilesUploaded={handleFilesUpload}
      />
      <div className="rounded-lg border border-slate-200/80 bg-slate-50/40 p-4">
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
    if (!fetchPropertyPhotosQuery.data) return;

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
      updatePropertyPhotoMutation?.mutate({ property_photos: updatedMedias });
    } catch (error) {
      toast.error("Erreur lors de la suppression de la photo");
      console.error("Error deleting media:", error);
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
    updatePropertyPhotoMutation?.mutate({ property_photos: updatedPropertyPhoto });
  }

  if (fetchPropertyPhotosQuery.isLoading) {
    return <p className="text-sm text-slate-500">Chargement…</p>;
  }

  if (fetchPropertyPhotosQuery.isError) {
    return <p className="text-sm text-red-600">Erreur lors du chargement des photos.</p>;
  }

  if (!fetchPropertyPhotosQuery.data || fetchPropertyPhotosQuery.data.length === 0) {
    return <p className="text-sm text-slate-500">Aucune photo enregistrée.</p>;
  }

  return (
    <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
      <div className="grid gap-3 sm:grid-cols-4">
        {fetchPropertyPhotosQuery.data.map((image, index: number) => (
          <div key={`property-image-${image.url}`} className="group space-y-2">
            <div className="relative overflow-hidden rounded-lg border border-slate-200/80">
              <img src={image.url} alt={`Photo du logement ${index + 1}`} className="aspect-square w-full object-cover" />
              <div className="absolute inset-0 flex items-center justify-center gap-3 bg-darkBlueDK/60 opacity-0 transition-opacity group-hover:opacity-100">
                <button
                  title="Agrandir"
                  type="button"
                  onClick={() => toggleLightboxOnSlide(index)}
                  className="rounded-lg bg-white/90 p-2 text-darkBlueDK hover:bg-white"
                >
                  <Search className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  title="Supprimer"
                  type="button"
                  onClick={() => handleMediasDelete(image.filePath)}
                  className="rounded-lg bg-white/90 p-2 text-red-600 hover:bg-white"
                >
                  <Trash2 className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
            <input type="hidden" name="image_filepath" value={image.filePath} />
            <input
              className="h-9 w-full rounded-lg border border-slate-200 bg-white px-2.5 text-xs text-darkBlueDK focus:border-darkBlueDK focus:outline-none"
              type="text"
              name="description"
              placeholder="Légende de la photo"
              value={tmpPhotosFilepathToDescriptionMap[image.filePath]?.description || ""}
              onChange={(e) =>
                setTmpPhotosFilepathToDescriptionMap((curr) => ({
                  ...curr,
                  [image.filePath]: {
                    ...curr[image.filePath],
                    image_filepath: image.filePath,
                    description: e.target.value,
                  },
                }))
              }
            />
          </div>
        ))}
      </div>

      <footer className="flex justify-end gap-2">
        <Button
          type="button"
          size="sm"
          variant="outline"
          className="h-9 rounded-lg border-slate-200"
          onClick={() => setTmpPhotosFilepathToDescriptionMap({ ...photosFilepathToDataMap })}
        >
          Réinitialiser
        </Button>
        <Button type="submit" size="sm" className="h-9 rounded-lg bg-darkBlueDK text-white hover:bg-darkBlueDK/90">
          Enregistrer
        </Button>
      </footer>
      <FsLightbox
        toggler={lightboxController.toggler}
        sources={fetchPropertyPhotosQuery.data.map((image) => image.url)}
        types={new Array(fetchPropertyPhotosQuery.data.length).fill("image")}
        slide={lightboxController.slide}
      />
    </form>
  );
}

