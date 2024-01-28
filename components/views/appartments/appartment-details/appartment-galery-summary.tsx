import { useState } from "react";
import {
  Properties,
  getPublicPropertyPhotosFromStorage,
  getPublicPropertyPlansFromStorage,
  getPublicPropertyVirtualVisitsFromStorage,
} from "@/services/client/properties-service";
import { useQuery } from "@tanstack/react-query";
import { AppartementGaleryViewer, AppartmentGalerySummaryTabs } from "./appartment-galery-viewer";
import { usePropertiesStore } from "@/stores/PropertiesStore";
import { Button } from "@/components/UI/button";
import Image from "next/image";

export type AppartmentGalerySummaryProps = {};
export function AppartmentGalerySummary({}: AppartmentGalerySummaryProps) {
  const [selectedProperty] = usePropertiesStore((state) => [state.selectedProperty]);
  const [showGalery, setShowGalery] = useState(false);
  const [defaultTab, setDefaultTab] = useState<AppartmentGalerySummaryTabs>("photos");

  const fetchStoragePhotosQuery = useQuery({
    queryKey: [`fetchStoragePhotosQuery${selectedProperty.property_id}`],
    queryFn: fetchPropertyPhotos,
    initialData: [],
    staleTime: 0,
  });

  const fetchStorageVirtualVisitsQuery = useQuery({
    queryKey: [`fetchStorageVirtualVisitsQuery${selectedProperty.property_id}`],
    queryFn: fetchPropertyVirtualVisit,
    initialData: [],
    staleTime: 0,
  });
  const fetchStoragePlansQuery = useQuery({
    queryKey: [`fetchStoragePlansQuery${selectedProperty.property_id}`],
    queryFn: fetchPropertyPlans,
    initialData: [],
    staleTime: 0,
  });

  async function fetchPropertyPhotos() {
    return await getPublicPropertyPhotosFromStorage(selectedProperty.property_id);
  }

  async function fetchPropertyVirtualVisit() {
    return await getPublicPropertyVirtualVisitsFromStorage(selectedProperty.property_id);
  }

  async function fetchPropertyPlans() {
    return await getPublicPropertyPlansFromStorage(selectedProperty.property_id);
  }

  function handleGaleryPhotoClick(index: number) {
    // TODO : handle galery photo click with index
    setDefaultTab("photos");
    setShowGalery(true);
  }

  function handleVirtualVisitClick() {
    // TODO : handle virtual visit click
    setDefaultTab("virtual-visits");
    setShowGalery(true);
  }

  if (!selectedProperty) {
    return null;
  }

  return (
    <div className="relative mx-auto mt-5 aspect-[6/3] max-w-7xl px-4 sm:px-6 lg:mt-10">
      <div className="grid-cols-2 gap-5 md:grid">
        {fetchStoragePhotosQuery.data?.length > 0 ? (
          <Image
            className="h-full cursor-pointer rounded-sm object-cover"
            alt={`${selectedProperty?.address} property image 1`}
            src={`${fetchStoragePhotosQuery.data[0]?.url}`}
            width={1200}
            height={720}
            onClick={() => {
              handleGaleryPhotoClick(1);
            }}
            loading="eager"
            priority
          />
        ) : null}

        <p className="absolute bottom-5 right-10 w-fit rounded-sm bg-white px-4 py-2 text-xl text-primary sm:right-11 md:hidden">
          1 / {fetchStoragePhotosQuery.data?.length}
        </p>

        {fetchStoragePhotosQuery.data?.length > 5 ? (
          <p className="absolute bottom-5 right-10 hidden w-fit rounded-sm bg-white px-4 py-2 text-lg text-primary md:block  lg:bottom-6 lg:right-14">
            +{fetchStoragePhotosQuery.data?.length - 5} photos
          </p>
        ) : null}

        <div className="hidden gap-5 sm:grid-cols-2 md:grid">
          {fetchStoragePhotosQuery.data.slice(1, 5).map((propertyImage, index) => (
            <img
              className="h-full w-full cursor-pointer rounded-sm object-cover"
              key={`${selectedProperty?.address}-image-${index}`}
              alt={`${selectedProperty?.address} image ${index}`}
              src={`${propertyImage?.url}`}
              onClick={() => {
                handleGaleryPhotoClick(index);
              }}
            />
          ))}
        </div>

        <Button
          className="text-md absolute bottom-5 left-10 w-fit rounded-sm bg-greenDK px-4 py-2 font-semibold text-primary text-white hover:bg-white hover:text-greenDK lg:bottom-6 lg:right-14"
          onClick={handleVirtualVisitClick}
        >
          Visite Virtuelle
        </Button>

        <AppartementGaleryViewer
          show={showGalery}
          setShow={setShowGalery}
          defaultTab={defaultTab}
          photosCarouselProps={{
            images: fetchStoragePhotosQuery.data,
            isError: fetchStoragePhotosQuery.isError,
            isLoading: fetchStoragePhotosQuery.isLoading,
          }}
          virtualVisitCarouselProps={{
            images: fetchStorageVirtualVisitsQuery.data,
            isError: fetchStorageVirtualVisitsQuery.isError,
            isLoading: fetchStorageVirtualVisitsQuery.isLoading,
          }}
          plansCarouselProps={{
            images: fetchStoragePlansQuery.data,
            isError: fetchStoragePlansQuery.isError,
            isLoading: fetchStoragePlansQuery.isLoading,
          }}
        />
      </div>
    </div>
  );
}
