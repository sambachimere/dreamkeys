import { useState } from "react";
import { getPublicPropertyPhotosFromStorage } from "@/services/client/properties-service";
import { useQuery } from "@tanstack/react-query";
import { AppartementGaleryViewer, AppartmentGalerySummaryTabs } from "./appartment-galery-viewer";
import { usePropertiesStore } from "@/stores/properties/properties-store";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import { PlayCircleIcon } from "@heroicons/react/24/solid";
import { cn } from "@/lib/utils";
import { PublicMediaFile } from "@/types/database/storage/public-media-storage";

export type AppartmentGalerySummaryProps = {
  propertyPublicMediaFile: PublicMediaFile[];
};
export function AppartmentGalerySummary({ propertyPublicMediaFile }: AppartmentGalerySummaryProps) {
  const [selectedProperty] = usePropertiesStore((state) => [state.selectedProperty]);
  const [showGalery, setShowGalery] = useState(false);
  const [defaultTab, setDefaultTab] = useState<AppartmentGalerySummaryTabs>("photos");

  const fetchStoragePhotosQuery = useQuery({
    queryKey: [`fetchStoragePhotosQuery${selectedProperty.property_id}`],
    queryFn: fetchPropertyStoragePhotos,
    initialData: propertyPublicMediaFile,
    staleTime: 0,
  });

  async function fetchPropertyStoragePhotos() {
    return await getPublicPropertyPhotosFromStorage(selectedProperty.property_id);
  }

  function handleGaleryPhotoClick(index: number) {
    // TODO : handle galery photo click with index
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

  if (!selectedProperty) {
    return null;
  }

  return (
    <div className="relative flex flex-col">
      <div className="relative mb-4 grid-cols-[10fr_5fr_5fr] gap-2 overflow-hidden rounded-xl md:grid">
        {fetchStoragePhotosQuery.data?.length > 0 ? (
          <img
            className="h-full cursor-pointer object-cover"
            alt={`${selectedProperty?.address} property image 1`}
            src={`${fetchStoragePhotosQuery.data[0]?.url}`}
            onClick={() => {
              handleGaleryPhotoClick(1);
            }}
            loading="eager"
          />
        ) : null}

        <div className="hidden grid-rows-2 gap-2 md:grid ">
          {fetchStoragePhotosQuery.data.slice(1, 3).map((propertyImage, index) => (
            <img
              className="h-full w-full cursor-pointer object-cover"
              key={`${selectedProperty?.address}-image-${index}`}
              alt={`${selectedProperty?.address} image ${index}`}
              src={`${propertyImage?.url}`}
              onClick={() => {
                handleGaleryPhotoClick(index);
              }}
            />
          ))}
        </div>

        <div className="relative hidden items-center justify-center md:flex">
          <img
            className="absolute left-1/2 top-1/2 -z-10 h-full w-full -translate-x-1/2 -translate-y-1/2 cursor-pointer object-cover"
            key={`${selectedProperty?.address}-video-thumbnail`}
            alt={`${selectedProperty?.address} video thumbnail`}
            src={`${fetchStoragePhotosQuery.data?.[fetchStoragePhotosQuery.data.length - 1]?.url}`}
          />

          <div
            className={cn(
              "flex h-full w-full cursor-pointer flex-col items-center justify-center bg-black bg-opacity-50 p-4 text-center text-white",
              "hover:bg-opacity-70",
            )}
            onClick={() => {
              handleVideoClick();
            }}
          >
            <div className="relative flex w-full justify-center">
              <PlayCircleIcon className="h-16 w-16" />
              <p className="absolute bottom-0 left-1/2 w-full -translate-x-1/2 translate-y-full px-8 pt-2 text-base font-bold">
                Visite avec un agent immobilier
              </p>
            </div>
          </div>
        </div>

        <AppartementGaleryViewer show={showGalery} setShow={setShowGalery} defaultTab={defaultTab} />

        <p className="absolute bottom-2 right-2 w-fit rounded-lg bg-white px-3 py-1 text-sm font-semibold text-black md:hidden">
          1 / {fetchStoragePhotosQuery.data?.length}
        </p>

        {fetchStoragePhotosQuery.data?.length > 5 ? (
          <p className="absolute bottom-3 left-4 hidden w-fit rounded-lg bg-white px-4 py-2 text-sm font-semibold text-black md:block">
            <span className="text-pinkDK">+{fetchStoragePhotosQuery.data?.length - 5}</span> Photos
          </p>
        ) : null}
      </div>

      <div className="flex flex-col items-center justify-center">
        <div className="mb-4 flex items-center justify-center gap-4 px-8 text-black sm:gap-3 md:px-0">
          <span className="aspect-square w-3 rounded-full bg-[#50FB94] shadow-[0px_0px_4px_1px_#50FB94]"></span>
          <p className="font-semibold">29 personnes visitent ce logement en ce moment</p>
        </div>

        {selectedProperty.property_virtual_visits.length > 0 ? (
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
            <p className="mt-1 text-[10px]">Une visite comme vous n’avez jamais vu auparavent</p>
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
