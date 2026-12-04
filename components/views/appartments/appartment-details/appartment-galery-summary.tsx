"use client";

import { useMemo, useState } from "react";
import { Compass, LayoutGrid } from "lucide-react";
import { useQuery } from "@tanstack/react-query";

import {
  Properties,
  getPropertyMediaSrc,
  getPublicPropertyPhotosFromStorage,
} from "@/services/client/properties-service";
import { AppartementGaleryViewer, AppartmentGalerySummaryTabs } from "./appartment-galery-viewer";
import { usePropertiesStore } from "@/stores/properties/properties-store";
import { PublicMediaFile } from "@/types/database/storage/public-media-storage";
import { PropertyPhoto } from "@/types/database/Properties/property-medias/PropertyPhoto";

export type AppartmentGalerySummaryProps = {
  property?: Properties["Row"];
  propertyPublicMediaFile: PublicMediaFile[];
};

export function AppartmentGalerySummary({ property, propertyPublicMediaFile = [] }: AppartmentGalerySummaryProps) {
  const [storeProperty] = usePropertiesStore((state) => [state.selectedProperty]);
  const activeProperty = property || storeProperty;
  const [showGalery, setShowGalery] = useState(false);
  const [defaultTab, setDefaultTab] = useState<AppartmentGalerySummaryTabs>("photos");
  const [initialIndex, setInitialIndex] = useState(0);

  const fetchStoragePhotosQuery = useQuery({
    queryKey: [`fetchStoragePhotosQuery${activeProperty?.property_id}`],
    queryFn: async () => (await getPublicPropertyPhotosFromStorage(activeProperty?.property_id)) || [],
    initialData: propertyPublicMediaFile,
    enabled: Boolean(activeProperty?.property_id),
  });

  const orderedPhotos = useMemo(() => {
    const dbPhotos = (activeProperty?.property_photos || []) as PropertyPhoto[];
    if (dbPhotos.length > 0) {
      return dbPhotos.map((p, idx) => ({
        url: getPropertyMediaSrc(p),
        alt: p.description || `${activeProperty?.webpage_title || activeProperty?.address} — vue ${idx + 1}`,
      }));
    }
    return (fetchStoragePhotosQuery.data || []).map((item, idx) => ({
      url: item.url,
      alt: `${activeProperty?.webpage_title || activeProperty?.address} — vue ${idx + 1}`,
    }));
  }, [activeProperty?.property_photos, activeProperty?.webpage_title, activeProperty?.address, fetchStoragePhotosQuery.data]);

  function openPhotoAt(index: number) {
    setInitialIndex(index);
    setDefaultTab("photos");
    setShowGalery(true);
  }

  function openVirtualVisit() {
    setInitialIndex(0);
    setDefaultTab("virtual-visits");
    setShowGalery(true);
  }

  if (!activeProperty) {
    return null;
  }

  const hasVirtualVisits = (activeProperty.property_virtual_visits?.length ?? 0) > 0;
  const gridPhotos = orderedPhotos.slice(1, 5);

  return (
    <div className="relative">
      {/* Airbnb 5-photo architectural mosaic (1 large hero left + 2x2 grid right) */}
      <div className="relative grid h-[270px] grid-cols-1 gap-2 overflow-hidden rounded-2xl bg-stone-100 sm:h-[360px] md:h-[440px] md:grid-cols-4 md:grid-rows-2">
        {orderedPhotos.length > 0 ? (
          <button
            type="button"
            onClick={() => openPhotoAt(0)}
            className="group relative h-full w-full overflow-hidden md:col-span-2 md:row-span-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-darkBlueDK"
          >
            <img
              className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.02]"
              alt={orderedPhotos[0].alt}
              src={orderedPhotos[0].url}
              loading="eager"
            />
          </button>
        ) : (
          <img
            className="h-full w-full object-cover md:col-span-2 md:row-span-2"
            alt={`${activeProperty.address} aperçu`}
            src="/images/propriety-creation-in-progress.webp"
          />
        )}

        {gridPhotos.map((photo, idx) => (
          <button
            key={photo.url}
            type="button"
            onClick={() => openPhotoAt(idx + 1)}
            className="group relative hidden h-full w-full overflow-hidden md:block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-darkBlueDK"
          >
            <img
              className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
              alt={photo.alt}
              src={photo.url}
              loading="lazy"
            />
          </button>
        ))}

        {/* Prominent bottom-right triggers for 360° virtual visit + full gallery */}
        <div className="absolute bottom-4 right-4 z-10 flex flex-wrap items-center justify-end gap-2">
          {hasVirtualVisits ? (
            <button
              type="button"
              onClick={openVirtualVisit}
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-darkBlueDK/95 px-4 py-2 text-xs font-semibold text-white shadow-elevated backdrop-blur-sm transition-colors hover:bg-pinkDK focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white sm:text-sm"
            >
              <Compass className="h-4 w-4" aria-hidden="true" />
              <span>Visite virtuelle 360°</span>
            </button>
          ) : null}

          {orderedPhotos.length > 0 ? (
            <button
              type="button"
              onClick={() => openPhotoAt(0)}
              className="inline-flex items-center gap-2 rounded-full border border-stone-900/15 bg-white/95 px-4 py-2 text-xs font-semibold text-darkBlueDK shadow-elevated backdrop-blur-sm transition-colors hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-darkBlueDK sm:text-sm"
            >
              <LayoutGrid className="h-4 w-4" aria-hidden="true" />
              <span>
                Afficher les {orderedPhotos.length} photo{orderedPhotos.length > 1 ? "s" : ""}
              </span>
            </button>
          ) : null}
        </div>
      </div>

      <AppartementGaleryViewer
        property={activeProperty}
        show={showGalery}
        setShow={setShowGalery}
        defaultTab={defaultTab}
        initialIndex={initialIndex}
        initialPhotos={fetchStoragePhotosQuery.data}
      />
    </div>
  );
}
