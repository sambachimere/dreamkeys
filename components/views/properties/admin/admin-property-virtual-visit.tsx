"use client";

import { useEffect, useMemo, useState } from "react";
import FsLightbox from "fslightbox-react";
import { Search, Trash2 } from "lucide-react";
import { trimPropertiesRelations } from "@/lib/properties/properties-utils";
import { AttributesOfProperties, KeyOfProperties, Properties } from "@/services/client/properties-service";
import { UppyUploader } from "../../uppy-uploader";
import { usePropertiesStore } from "@/stores/properties/properties-store";
import { useMutation, useQuery } from "@tanstack/react-query";
import { toast } from "react-hot-toast";
import { HandlePropertyVirtualVisitsGET } from "@/app/api/admin/handle-property-virtual-visits/route";
import { PropertyVirtualVisit } from "@/types/database/Properties/property-medias/PropertyVirtualVisit";
import { Button } from "@/components/ui/button";
import { RoomType } from "@/types/database/Properties/RoomType";

const ROOM_OPTIONS: Array<{ value: RoomType; label: string }> = [
  { value: RoomType.LivingRoom, label: "Salon / Séjour" },
  { value: RoomType.Kitchen, label: "Cuisine" },
  { value: RoomType.Bedroom, label: "Chambre" },
  { value: RoomType.Bathroom, label: "Salle de bain" },
  { value: RoomType.DiningRoom, label: "Salle à manger" },
  { value: RoomType.Entry, label: "Entrée" },
  { value: RoomType.Balcon, label: "Balcon / Terrasse" },
  { value: RoomType.Dressing, label: "Dressing" },
  { value: RoomType.Garden, label: "Jardin" },
  { value: RoomType.Window, label: "Vue / Fenêtre" },
  { value: RoomType.Other, label: "Autre" },
];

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
    onSuccess(updatedProperty) {
      setSelectedProperty(updatedProperty);
      toast.success("Visites virtuelles mises à jour", { position: "bottom-right" });
    },
    onError: (error) => {
      toast.error("Erreur lors de la mise à jour des visites virtuelles", { position: "bottom-right" });
      console.error(error);
    },
    onSettled: () => {
      fetchPropertyVirtualVisitsQuery.refetch();
    },
  });

  const virtualVisitsFilepathToDataMap: { [filepath: string]: PropertyVirtualVisit } = useMemo(() => {
    if (!selectedProperty.property_virtual_visits) {
      return {};
    }

    const _virtualVisits = selectedProperty.property_virtual_visits as PropertyVirtualVisit[];
    return _virtualVisits.reduce(
      (cumul, current) => ({ ...cumul, [current.image_filepath]: current }),
      {} as { [filepath: string]: PropertyVirtualVisit },
    );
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

    return (Array.isArray(images) ? images : []) as HandlePropertyVirtualVisitsGET;
  }

  async function syncVirtualVisitsStorageWithDB() {
    try {
      const storageImages = await fetchPublicPropertyVirtualVisitsFromStorage();
      if (!Array.isArray(storageImages) || storageImages.length === 0) return storageImages;

      const mergedVirtualVisits = storageImages.map((storageImage) => ({
        image_filepath: storageImage.filePath,
        description: virtualVisitsFilepathToDataMap[storageImage.filePath]?.description || "",
        type: virtualVisitsFilepathToDataMap[storageImage.filePath]?.type,
      }));

      updatePropertyVirtualVisitMutation.mutate({ property_virtual_visits: mergedVirtualVisits });
      return storageImages;
    } catch (error) {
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

    updatePropertyVirtualVisitMutation.mutate({ property_virtual_visits: [...currentVirtualVisits, ...newVirtualVisits] });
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
    return <p className="text-sm text-slate-500">Chargement du logement…</p>;
  }

  return (
    <section className="space-y-4 rounded-xl border border-slate-200/80 bg-white p-6 shadow-surface">
      <header className="flex items-center justify-between gap-4">
        <h3 className="text-base font-semibold text-darkBlueDK">Visites virtuelles 360°</h3>
        {updatePropertyVirtualVisitMutation.isPending ? (
          <span className="text-xs text-slate-500">Mise à jour…</span>
        ) : null}
      </header>

      <UppyUploader
        id={`UppyUploader-properties/${selectedProperty.property_id}/virtual-visits`}
        bucketName="properties"
        folder={`${selectedProperty.property_id}/virtual-visits`}
        onFilesUploaded={handleFilesUpload}
      />
      <div className="rounded-lg border border-slate-200/80 bg-slate-50/40 p-4">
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
  updatePropertyVirtualVisitMutation?: ReturnType<
    typeof useMutation<Properties["Row"], Error, AttributesOfProperties, unknown>
  >;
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
    if (!fetchPropertyVirtualVisitsQuery.data) return;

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
        (media: PropertyVirtualVisit) => media.image_filepath !== filePath,
      );
      updatePropertyVirtualVisitMutation?.mutate({ property_virtual_visits: updatedMedias });
    } catch (error) {
      toast.error("Erreur lors de la suppression de la visite virtuelle");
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
    const updatedPropertyVirtualVisit: PropertyVirtualVisit[] = Object.values(tmpVirtualVisitsFilepathToDescriptionMap);
    updatePropertyVirtualVisitMutation?.mutate({ property_virtual_visits: updatedPropertyVirtualVisit });
  }

  if (fetchPropertyVirtualVisitsQuery.isLoading) {
    return <p className="text-sm text-slate-500">Chargement…</p>;
  }

  if (fetchPropertyVirtualVisitsQuery.isError) {
    return <p className="text-sm text-red-600">Erreur lors du chargement des visites virtuelles.</p>;
  }

  if (!fetchPropertyVirtualVisitsQuery.data || fetchPropertyVirtualVisitsQuery.data.length === 0) {
    return <p className="text-sm text-slate-500">Aucune visite virtuelle enregistrée.</p>;
  }

  return (
    <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
      <div className="grid gap-3 sm:grid-cols-4">
        {fetchPropertyVirtualVisitsQuery.data.map((image, index: number) => (
          <div key={`property-image-${image.url}`} className="group space-y-2">
            <div className="relative overflow-hidden rounded-lg border border-slate-200/80">
              <img
                src={image.url}
                alt={`Panorama visite virtuelle ${index + 1}`}
                className="aspect-square w-full object-cover"
              />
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
              placeholder="Légende"
              value={tmpVirtualVisitsFilepathToDescriptionMap[image.filePath]?.description || ""}
              onChange={(e) =>
                setTmpVirtualVisitsFilepathToDescriptionMap((curr) => ({
                  ...curr,
                  [image.filePath]: {
                    ...curr[image.filePath],
                    image_filepath: image.filePath,
                    description: e.target.value,
                  },
                }))
              }
            />
            <select
              className="h-9 w-full rounded-lg border border-slate-200 bg-white px-2.5 text-xs text-darkBlueDK focus:border-darkBlueDK focus:outline-none"
              name="type"
              value={tmpVirtualVisitsFilepathToDescriptionMap[image.filePath]?.type ?? RoomType.Other}
              onChange={(e) =>
                setTmpVirtualVisitsFilepathToDescriptionMap((curr) => ({
                  ...curr,
                  [image.filePath]: {
                    ...curr[image.filePath],
                    image_filepath: image.filePath,
                    type: e.target.value as RoomType,
                  },
                }))
              }
            >
              {ROOM_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>
        ))}
      </div>

      <footer className="flex justify-end gap-2">
        <Button
          type="button"
          size="sm"
          variant="outline"
          className="h-9 rounded-lg border-slate-200"
          onClick={() => setTmpVirtualVisitsFilepathToDescriptionMap({ ...virtualVisitsFilepathToDataMap })}
        >
          Réinitialiser
        </Button>
        <Button type="submit" size="sm" className="h-9 rounded-lg bg-darkBlueDK text-white hover:bg-darkBlueDK/90">
          Enregistrer
        </Button>
      </footer>
      <FsLightbox
        toggler={lightboxController.toggler}
        sources={fetchPropertyVirtualVisitsQuery.data.map((image) => image.url)}
        types={new Array(fetchPropertyVirtualVisitsQuery.data.length).fill("image")}
        slide={lightboxController.slide}
      />
    </form>
  );
}

