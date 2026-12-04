import { useState } from "react";
import { LayoutGrid, View } from "lucide-react";
import { useQuery } from "@tanstack/react-query";

import { Properties, getPublicPropertyPhotosFromStorage } from "@/services/client/properties-service";
import { AppartementGaleryViewer, AppartmentGalerySummaryTabs } from "./appartment-galery-viewer";
import { usePropertiesStore } from "@/stores/properties/properties-store";
import { Button } from "@/components/ui/button";
import { PublicMediaFile } from "@/types/database/storage/public-media-storage";

export type AppartmentGalerySummaryProps = {
  property?: Properties["Row"];
  propertyPublicMediaFile: PublicMediaFile[];
};

export function AppartmentGalerySummary({ property, propertyPublicMediaFile = [] }: AppartmentGalerySummaryProps) {
  const [storeProperty] = usePropertiesStore((state) => [state.selectedProperty]);
  const activeProperty = property || storeProperty;
  const [showGalery, setShowGalery] = useState(false);
  const [defaultTab, setDefaultTab] = useState<AppartmentGalerySummaryTabs>("photos");

  const fetchStoragePhotosQuery = useQuery({
    queryKey: [`fetchStoragePhotosQuery${activeProperty?.property_id}`],
    queryFn: async () => (await getPublicPropertyPhotosFromStorage(activeProperty?.property_id)) || [],
    initialData: propertyPublicMediaFile,
    enabled: Boolean(activeProperty?.property_id),
    staleTime: 0,
  });

  function handleGaleryPhotoClick() {
    setDefaultTab("photos");
    setShowGalery(true);
  }

  function handleVirtualVisitClick() {
    setDefaultTab("virtual-visits");
    setShowGalery(true);
  }

  if (!activeProperty) {
    return null;
  }

  const photos = fetchStoragePhotosQuery.data || [];
  const hasVirtualVisits = (activeProperty.property_virtual_visits?.length ?? 0) > 0;
  const sidePhotoRight = photos[3]?.url || photos[photos.length - 1]?.url || photos[0]?.url;

  return (
    <div className="relative flex flex-col gap-4">
      <div className="relative grid h-[260px] gap-2 overflow-hidden rounded-2xl bg-stone-100 sm:h-[360px] md:h-[420px] md:grid-cols-[12fr_6fr_6fr]">
        {photos.length > 0 ? (
          <button
            type="button"
            onClick={handleGaleryPhotoClick}
            className="group relative h-full w-full overflow-hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-darkBlueDK"
          >
            <img
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
              alt={`${activeProperty.webpage_title || activeProperty.address} — vue principale`}
              src={photos[0].url}
              loading="eager"
            />
          </button>
        ) : (
          <img
            className="h-full w-full object-cover"
            alt={`${activeProperty.address} aperçu`}
            src="/images/propriety-creation-in-progress.webp"
          />
        )}

        <div className="hidden h-full grid-rows-2 gap-2 md:grid">
          {photos.slice(1, 3).map((propertyImage, index) => (
            <button
              type="button"
              key={`${activeProperty.address}-image-${index}`}
              onClick={handleGaleryPhotoClick}
              className="group relative h-full w-full overflow-hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-darkBlueDK"
            >
              <img
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                alt={`${activeProperty.webpage_title || activeProperty.address} — vue ${index + 2}`}
                src={propertyImage.url}
              />
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={handleGaleryPhotoClick}
          className="group relative hidden h-full w-full overflow-hidden md:block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-darkBlueDK"
        >
          {sidePhotoRight ? (
            <img
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
              alt={`${activeProperty.webpage_title || activeProperty.address} — aperçu galerie`}
              src={sidePhotoRight}
            />
          ) : null}
        </button>

        {/* Airbnb-style bottom-right gallery trigger */}
        {photos.length > 0 ? (
          <button
            type="button"
            onClick={handleGaleryPhotoClick}
            className="absolute bottom-4 right-4 z-10 inline-flex items-center gap-2 rounded-xl border border-stone-900/15 bg-white/95 px-4 py-2 text-xs font-semibold text-darkBlueDK shadow-elevated backdrop-blur-sm transition-colors hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-darkBlueDK sm:text-sm"
          >
            <LayoutGrid className="h-4 w-4" aria-hidden="true" />
            <span>
              Afficher les {photos.length} photo{photos.length > 1 ? "s" : ""}
            </span>
          </button>
        ) : null}

        <AppartementGaleryViewer
          property={activeProperty}
          show={showGalery}
          setShow={setShowGalery}
          defaultTab={defaultTab}
        />
      </div>

      {hasVirtualVisits ? (
        <div className="flex justify-center pt-1">
          <Button
            type="button"
            variant="outline"
            onClick={handleVirtualVisitClick}
            className="h-11 rounded-full border-stone-300 bg-white px-6 text-sm font-semibold text-darkBlueDK shadow-surface hover:border-darkBlueDK hover:bg-darkBlueDK hover:text-white"
          >
            <View className="mr-2 h-4 w-4" aria-hidden="true" />
            <span>Ouvrir la visite virtuelle 360°</span>
          </Button>
        </div>
      ) : null}
    </div>
  );
}
