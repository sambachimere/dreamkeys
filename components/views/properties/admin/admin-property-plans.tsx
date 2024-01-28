import { useCallback, useEffect, useMemo, useState } from "react";
import FsLightbox from "fslightbox-react";
import { TrashIcon } from "lucide-react";
import { trimPropertiesRelations } from "@/lib/properties/properties-utils";
import { AttributesOfProperties, Properties } from "@/services/client/properties-service";
import { MagnifyingGlassIcon } from "@heroicons/react/24/outline";
import { UppyUploader } from "../../uppy-uploader";
import { usePropertiesStore } from "@/stores/PropertiesStore";
import { useMutation, useQuery } from "@tanstack/react-query";
import { toast } from "react-hot-toast";
import { PropertyPlan } from "@/types/database/Properties/PropertyPlan";
import { Button } from "@/components/UI/button";
import { HandlePropertyPlansGET } from "@/app/api/admin/handle-property-plans/route";

export type AdminPropertyPlansProps = {};
export function AdminPropertyPlans({}: AdminPropertyPlansProps) {
  const [selectedProperty, setSelectedProperty] = usePropertiesStore((state) => [
    state.selectedProperty,
    state.setSelectedProperty,
  ]);

  const [lightboxController, setLightboxController] = useState({
    toggler: false,
    slide: 1,
  });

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
      toast.success("[Plans] Property updated", { position: "bottom-right" });
    },
    onError: (error) => {
      toast.error("[Plans] Error updating property", { position: "bottom-right" });
      console.error(error);
    },
    onSettled: () => {
      fetchPropertyPlansQuery.refetch();
    },
  });

  /** tmp map state used to update descriptions */
  const [tmpPlansFilepathToDescriptionMap, setTmpPlansFilepathToDescriptionMap] = useState({} as { [filepath: string]: string });
  /** Map of Plans filepath to description, used to sync storage with DB */
  const plansFilepathToDescriptionMap: { [filepath: string]: string } = useMemo(() => {
    const _selectedProperty = selectedProperty; //|| property;

    if (!_selectedProperty.property_plans) {
      return {};
    }

    const _plans = _selectedProperty.property_plans as PropertyPlan[];
    const _plansMap = _plans.reduce((cumul, current) => {
      return { ...cumul, [current.image_filepath]: current.description };
    }, {});

    setTmpPlansFilepathToDescriptionMap(_plansMap);

    return _plansMap;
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

    return images as HandlePropertyPlansGET;
  }

  /** Sync Plans storage with DB, storage is the trusted source of truth */
  async function syncPlansStorageWithDB() {
    try {
      const storageImages: HandlePropertyPlansGET = await fetch(
        `/api/admin/handle-property-plans?` +
          new URLSearchParams({
            propertyId: selectedProperty.property_id.toString(),
          }),
      ).then((res) => res.json());

      const mergedPlans = storageImages.map((storageImage) => {
        const propertyVirtualVisit: PropertyPlan = {
          image_filepath: storageImage.filePath,
          description: plansFilepathToDescriptionMap[storageImage.filePath] || "",
        };
        return propertyVirtualVisit;
      });

      updatePropertyPlansMutation.mutate({ property_plans: mergedPlans });
      return storageImages;
    } catch (error) {
      console.error("[syncPlansStorageWithDB] Error", error);
      toast.error("Error syncing plans storage with DB");
    }
  }

  async function handleFilesUpload(filePaths: string[]) {
    const currentPropertyPlans = (selectedProperty.property_plans || []) as PropertyPlan[];
    const newPropertyPlans: PropertyPlan[] = filePaths.map((filePath) => ({
      image_filepath: filePath,
      description: "",
    }));
    const updatedPropertyPlans = [...currentPropertyPlans, ...newPropertyPlans];

    updatePropertyPlansMutation.mutate({ property_plans: updatedPropertyPlans });
  }

  async function handleMediasDelete(filePath: string) {
    if (!fetchPropertyPlansQuery.data) {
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

      const updatedMedias = selectedProperty.property_plans?.filter((media: PropertyPlan) => media.image_filepath !== filePath);
      await updatePropertyData({ property_plans: updatedMedias });
    } catch (error) {
      toast.error("Error deleting media");
      console.error("Error deleting media: ", error);
    } finally {
      fetchPropertyPlansQuery.refetch();
    }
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

  function toggleLightboxOnSlide(index: number) {
    setLightboxController({
      toggler: !lightboxController.toggler,
      slide: index + 1,
    });
  }

  const RenderFileImagesForm = useCallback(() => {
    if (fetchPropertyPlansQuery.isLoading) {
      return <p className="text-2xl text-gray-500">Loading...</p>;
    }

    if (fetchPropertyPlansQuery.isError) {
      return <p className="text-2xl text-gray-500">Error</p>;
    }

    if (fetchPropertyPlansQuery.data?.length === 0) {
      return <p className="text-2xl text-gray-500">Aucunes images</p>;
    }

    function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
      e.preventDefault();
      const formData = new FormData(e.target as HTMLFormElement);
      const updatedPropertyVirtualVisits: PropertyPlan[] = Array.from(formData.entries()).map(([filepath, description]) => {
        return {
          image_filepath: filepath,
          description: description as string,
        };
      });

      updatePropertyPlansMutation.mutate({ property_plans: updatedPropertyVirtualVisits });
    }

    return (
      <form id="test-form" className="flex flex-col gap-4" onSubmit={handleSubmit}>
        <div className="grid gap-2 sm:grid-cols-4">
          {fetchPropertyPlansQuery.data?.map((image, index: number) => (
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
                <input
                  className="w-full"
                  type="text"
                  name={image.filePath}
                  defaultValue={tmpPlansFilepathToDescriptionMap[image.filePath]}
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
              setTmpPlansFilepathToDescriptionMap({ ...plansFilepathToDescriptionMap });
            }}
          >
            Reset
          </Button>
          <Button type="submit">Submit</Button>
        </footer>
      </form>
    );
  }, [
    fetchPropertyPlansQuery.data,
    fetchPropertyPlansQuery.isLoading,
    fetchPropertyPlansQuery.isError,
    tmpPlansFilepathToDescriptionMap,
  ]);

  if (!selectedProperty) {
    return <p className="text-2xl text-gray-500">Loading selected property...</p>;
  }

  return (
    <section className="admin-property-plans">
      <header className="flex items-center gap-4">
        <p className="mb-2 text-2xl text-greenDK">Plans de la propriété</p>
        <span>{updatePropertyPlansMutation.isPending && <p className="text-gray-500">Updating property...</p>}</span>
      </header>

      <UppyUploader
        id={`UppyUploader-properties/${selectedProperty.property_id}/plans`}
        bucketName="properties"
        folder={`${selectedProperty.property_id}/plans`}
        onFilesUploaded={handleFilesUpload}
      />
      <div className="mb-8 flex flex-col gap-4 rounded-md border p-5">
        <RenderFileImagesForm />

        <FsLightbox
          toggler={lightboxController.toggler}
          sources={[...fetchPropertyPlansQuery.data?.map((image) => image.url)]}
          types={[...new Array(fetchPropertyPlansQuery.data?.length).fill("image")]}
          slide={lightboxController.slide}
        />
      </div>
    </section>
  );
}
