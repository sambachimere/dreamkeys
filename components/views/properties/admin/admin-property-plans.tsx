import { useEffect, useMemo, useState } from "react";
import FsLightbox from "fslightbox-react";
import { Search, Trash2 } from "lucide-react";
import { trimPropertiesRelations } from "@/lib/properties/properties-utils";
import { AttributesOfProperties, Properties } from "@/services/client/properties-service";
import { UppyUploader } from "../../uppy-uploader";
import { usePropertiesStore } from "@/stores/properties/properties-store";
import { useMutation, useQuery } from "@tanstack/react-query";
import { toast } from "react-hot-toast";
import { PropertyPlan } from "@/types/database/Properties/property-medias/PropertyPlan";
import { HandlePropertyPlansGET } from "@/app/api/admin/handle-property-plans/route";
import { Button } from "@/components/ui/button";

export type AdminPropertyPlansProps = {};
export function AdminPropertyPlans({}: AdminPropertyPlansProps) {
  const [selectedProperty, setSelectedProperty] = usePropertiesStore((state) => [
    state.selectedProperty,
    state.setSelectedProperty,
  ]);

  const fetchPropertyPlansQuery = useQuery({
    queryKey: [`fetchPlansFilesForPropertyId${selectedProperty.property_id}`],
    queryFn: fetchPublicPropertyPlansFromStorage,
    initialData: [],
  });

  const updatePropertyPlansMutation = useMutation({
    mutationKey: [`updatePropertyPlansForPropertyId${selectedProperty.property_id}`],
    mutationFn: (overrides: AttributesOfProperties) => updatePropertyData(overrides),
    onSuccess(updatedProperty) {
      setSelectedProperty(updatedProperty);
      toast.success("Plans mis à jour", { position: "bottom-right" });
    },
    onError: (error) => {
      toast.error("Erreur lors de la mise à jour des plans", { position: "bottom-right" });
      console.error(error);
    },
    onSettled: () => {
      fetchPropertyPlansQuery.refetch();
    },
  });

  const plansFilepathToDescriptionMap: { [filepath: string]: PropertyPlan } = useMemo(() => {
    if (!selectedProperty.property_plans) {
      return {};
    }

    const _plans = selectedProperty.property_plans as PropertyPlan[];
    return _plans.reduce(
      (cumul, current) => ({ ...cumul, [current.image_filepath]: current }),
      {} as { [filepath: string]: PropertyPlan },
    );
  }, [selectedProperty.property_plans]);

  useEffect(() => {
    syncPlansStorageWithDB();
  }, []);

  async function fetchPublicPropertyPlansFromStorage() {
    const images = await fetch(
      `/api/admin/handle-property-plans?` +
        new URLSearchParams({
          propertyId: selectedProperty.property_id.toString(),
        }),
    ).then((res) => res.json());

    return (Array.isArray(images) ? images : []) as HandlePropertyPlansGET;
  }

  async function syncPlansStorageWithDB() {
    try {
      const storageImages = await fetchPublicPropertyPlansFromStorage();
      if (!Array.isArray(storageImages) || storageImages.length === 0) return storageImages;

      const mergedPlans = storageImages.map((storageImage) => ({
        image_filepath: storageImage.filePath,
        description: plansFilepathToDescriptionMap[storageImage.filePath]?.description || "",
      }));

      updatePropertyPlansMutation.mutate({ property_plans: mergedPlans });
      return storageImages;
    } catch (error) {
      console.error("[syncPlansStorageWithDB] Error", error);
    }
  }

  async function handleFilesUpload(filePaths: string[]) {
    const currentPropertyPlans = (selectedProperty.property_plans || []) as PropertyPlan[];
    const newPropertyPlans: PropertyPlan[] = filePaths.map((filePath) => ({
      image_filepath: filePath,
      description: "",
    }));
    updatePropertyPlansMutation.mutate({ property_plans: [...currentPropertyPlans, ...newPropertyPlans] });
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
        <h3 className="text-base font-semibold text-darkBlueDK">Plans du logement</h3>
        {updatePropertyPlansMutation.isPending ? (
          <span className="text-xs text-slate-500">Mise à jour…</span>
        ) : null}
      </header>

      <UppyUploader
        id={`UppyUploader-properties/${selectedProperty.property_id}/plans`}
        bucketName="properties"
        folder={`${selectedProperty.property_id}/plans`}
        onFilesUploaded={handleFilesUpload}
      />
      <div className="rounded-lg border border-slate-200/80 bg-slate-50/40 p-4">
        <FileImagesForm
          plansFilepathToDataMap={plansFilepathToDescriptionMap}
          fetchPropertyPlansQuery={fetchPropertyPlansQuery}
          updatePropertyPlanMutation={updatePropertyPlansMutation}
        />
      </div>
    </section>
  );
}

export type FileImagesFormProps = {
  plansFilepathToDataMap: { [filepath: string]: PropertyPlan };
  fetchPropertyPlansQuery: ReturnType<typeof useQuery<HandlePropertyPlansGET>>;
  updatePropertyPlanMutation?: ReturnType<
    typeof useMutation<Properties["Row"], Error, AttributesOfProperties, unknown>
  >;
};
export function FileImagesForm({
  plansFilepathToDataMap,
  fetchPropertyPlansQuery,
  updatePropertyPlanMutation,
}: FileImagesFormProps) {
  const [selectedProperty] = usePropertiesStore((state) => [state.selectedProperty]);
  const [tmpPlansFilepathToDescriptionMap, setTmpPlansFilepathToDescriptionMap] = useState(
    {} as typeof plansFilepathToDataMap,
  );

  const [lightboxController, setLightboxController] = useState({
    toggler: false,
    slide: 1,
  });

  useEffect(() => {
    setTmpPlansFilepathToDescriptionMap({ ...plansFilepathToDataMap });
  }, [plansFilepathToDataMap]);

  async function handleMediasDelete(filePath: string) {
    if (!fetchPropertyPlansQuery.data) return;

    try {
      const response = await fetch("/api/admin/delete-property-media-file", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ filePath }),
      });

      if (!response.ok) {
        throw new Error("Failed to delete media");
      }

      const updatedMedias = selectedProperty.property_plans?.filter(
        (media: PropertyPlan) => media.image_filepath !== filePath,
      );
      updatePropertyPlanMutation?.mutate({ property_plans: updatedMedias });
    } catch (error) {
      toast.error("Erreur lors de la suppression du plan");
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
    const updatedPropertyPlan: PropertyPlan[] = Object.values(tmpPlansFilepathToDescriptionMap);
    updatePropertyPlanMutation?.mutate({ property_plans: updatedPropertyPlan });
  }

  if (fetchPropertyPlansQuery.isLoading) {
    return <p className="text-sm text-slate-500">Chargement…</p>;
  }

  if (fetchPropertyPlansQuery.isError) {
    return <p className="text-sm text-red-600">Erreur lors du chargement des plans.</p>;
  }

  if (!fetchPropertyPlansQuery.data || fetchPropertyPlansQuery.data.length === 0) {
    return <p className="text-sm text-slate-500">Aucun plan enregistré.</p>;
  }

  return (
    <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
      <div className="grid gap-3 sm:grid-cols-4">
        {fetchPropertyPlansQuery.data.map((image, index: number) => (
          <div key={`property-image-${image.url}`} className="group space-y-2">
            <div className="relative overflow-hidden rounded-lg border border-slate-200/80">
              <img src={image.url} alt={`Plan du logement ${index + 1}`} className="aspect-square w-full object-cover" />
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
              placeholder="Légende du plan"
              value={tmpPlansFilepathToDescriptionMap[image.filePath]?.description || ""}
              onChange={(e) =>
                setTmpPlansFilepathToDescriptionMap((curr) => ({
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
          onClick={() => setTmpPlansFilepathToDescriptionMap({ ...plansFilepathToDataMap })}
        >
          Réinitialiser
        </Button>
        <Button type="submit" size="sm" className="h-9 rounded-lg bg-darkBlueDK text-white hover:bg-darkBlueDK/90">
          Enregistrer
        </Button>
      </footer>
      <FsLightbox
        toggler={lightboxController.toggler}
        sources={fetchPropertyPlansQuery.data.map((image) => image.url)}
        types={new Array(fetchPropertyPlansQuery.data.length).fill("image")}
        slide={lightboxController.slide}
      />
    </form>
  );
}

