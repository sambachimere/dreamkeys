import { useState } from "react";
import { Properties, getPublicPropertyPhotosFromStorage } from "@/services/client/properties-service";
import { useQuery } from "@tanstack/react-query";
import { AppartementGaleryViewer, AppartmentGalerySummaryTabs } from "./appartment-galery-viewer";
import { usePropertiesStore } from "@/stores/properties/properties-store";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import { PlayCircleIcon } from "@heroicons/react/24/solid";
import { cn } from "@/lib/utils";
import { PublicMediaFile } from "@/types/database/storage/public-media-storage";
import { PropertyLiveVistorCount } from "@/components/views/appartments/appartment-details/property-live-vistor-count";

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

  function handleGaleryPhotoClick(index: number) {
    setDefaultTab("photos");
    setShowGalery(true);
  }

  function handleVirtualVisitClick() {
    setDefaultTab("virtual-visits");
    setShowGalery(true);
  }

  function handleVideoClick() {
    setDefaultTab("videos");
    setShowGalery(true);
  }

  if (!activeProperty) {
    return null;
  }

  const photos = fetchStoragePhotosQuery.data || [];
  const hasVirtualVisits = (activeProperty.property_virtual_visits?.length ?? 0) > 0;
  const videoThumbUrl = photos[photos.length - 1]?.url || photos[0]?.url;

  return (
    <div className="relative flex flex-col">
      <div className="relative mb-4 max-h-[330px] grid-cols-[10fr_5fr_5fr] gap-2 overflow-hidden rounded-xl md:grid">
        {photos.length > 0 ? (
          <img
            className="h-full max-h-[330px] w-full cursor-pointer object-cover"
            alt={`${activeProperty.address} photo principale`}
            src={photos[0].url}
            onClick={() => handleGaleryPhotoClick(0)}
            loading="eager"
          />
        ) : (
          <img
            className="h-full max-h-[330px] w-full object-cover"
            alt={`${activeProperty.address} aperçu`}
            src="/images/propriety-creation-in-progress.webp"
          />
        )}

        <div className="hidden h-full max-h-[330px] grid-rows-2 gap-2 md:grid">
          {photos.slice(1, 3).map((propertyImage, index) => (
            <img
              className="h-full w-full cursor-pointer object-cover"
              key={`${activeProperty.address}-image-${index}`}
              alt={`${activeProperty.address} photo ${index + 2}`}
              src={propertyImage.url}
              onClick={() => handleGaleryPhotoClick(index + 1)}
            />
          ))}
        </div>

        <div className="relative hidden h-full max-h-[330px] items-center justify-center md:flex">
          {videoThumbUrl ? (
            <img
              className="absolute left-1/2 top-1/2 -z-10 h-full w-full -translate-x-1/2 -translate-y-1/2 cursor-pointer object-cover"
              key={`${activeProperty.address}-video-thumbnail`}
              alt={`${activeProperty.address} galerie`}
              src={videoThumbUrl}
            />
          ) : null}

          <div
            className={cn(
              "flex h-full w-full cursor-pointer flex-col items-center justify-center bg-black bg-opacity-50 p-4 text-center text-white",
              "hover:bg-opacity-70",
            )}
            onClick={() => handleGaleryPhotoClick(0)}
          >
            <div className="relative flex w-full justify-center">
              <PlayCircleIcon className="h-16 w-16" />
              <p className="absolute bottom-0 left-1/2 w-full -translate-x-1/2 translate-y-full px-8 pt-2 text-base font-bold">
                Voir toutes les photos ({photos.length})
              </p>
            </div>
          </div>
        </div>

        <AppartementGaleryViewer
          property={activeProperty}
          show={showGalery}
          setShow={setShowGalery}
          defaultTab={defaultTab}
        />

        {photos.length > 0 ? (
          <p className="absolute bottom-2 right-2 w-fit rounded-lg bg-white px-3 py-1 text-sm font-semibold text-black md:hidden">
            1 / {photos.length}
          </p>
        ) : null}

        {photos.length > 5 ? (
          <p className="absolute bottom-3 left-4 hidden w-fit rounded-lg bg-white px-4 py-2 text-sm font-semibold text-black md:block">
            <span className="text-pinkDK">+{photos.length - 5}</span> Photos
          </p>
        ) : null}
      </div>

      <div className="flex flex-col items-center justify-center">
        <PropertyLiveVistorCount property={activeProperty} className="mb-4" />

        {hasVirtualVisits ? (
          <>
            <Button
              className="rounded-full border-2 border-black bg-white py-6 text-black hover:bg-white hover:invert"
              onClick={handleVirtualVisitClick}
            >
              <Image
                src="/logos/properties/360-logo.png"
                alt="Visite virtuelle"
                width={30}
                height={30}
                className="mr-2"
              />
              <p className="mx-4 text-lg font-semibold">Visite Virtuelle</p>
            </Button>
            <p className="mt-1 text-[10px]">Une visite comme vous n’avez jamais vu auparavant</p>
          </>
        ) : (
          <>
            <Button
              className="rounded-full border-2 border-black bg-white py-6 text-black hover:bg-white hover:invert"
              disabled
            >
              <Image
                src="/logos/properties/360-logo.png"
                alt="Visite virtuelle"
                width={30}
                height={30}
                className="mr-2"
              />
              <p className="mx-4 text-lg font-semibold">Visite Virtuelle</p>
            </Button>
            <p className="mt-1 text-[10px]">La visite virtuelle n'est pas encore disponible pour ce bien</p>
          </>
        )}
      </div>
    </div>
  );
}
