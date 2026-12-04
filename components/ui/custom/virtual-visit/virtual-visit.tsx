"use client";

import { useEffect, useMemo, useState } from "react";
import dynamic from "next/dynamic";
import { Compass, Loader2 } from "lucide-react";

import { cn } from "@/lib/utils";
import { usePropertiesStore } from "@/stores/properties/properties-store";
import { PropertyVirtualVisit } from "@/types/database/Properties/property-medias/PropertyVirtualVisit";
import { RoomType } from "@/types/database/Properties/RoomType";
import { PublicMediaFile } from "@/types/database/storage/public-media-storage";
import { Properties } from "@/services/client/properties-service";

const ReactPhotoSphereViewer = dynamic(
  () => import("react-photo-sphere-viewer").then((mod) => mod.ReactPhotoSphereViewer),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-full w-full flex-col items-center justify-center gap-3 bg-[#0B1220] text-stone-300">
        <Loader2 className="h-6 w-6 animate-spin text-white" aria-hidden="true" />
        <p className="text-sm font-medium">Chargement de la visite 360°…</p>
      </div>
    ),
  },
);

type VirtualVisitNavigationItem = {
  filePath: string;
  description: string;
  type: RoomType;
  url: string;
};

export type VirtualVisitProps = {
  property?: Properties["Row"];
  images: PublicMediaFile[];
  isError?: boolean;
  isLoading?: boolean;
};

export function VirtualVisit({ property, images = [], isLoading = false }: VirtualVisitProps) {
  const [storeProperty] = usePropertiesStore((state) => [state.selectedProperty]);
  const selectedProperty = property || storeProperty;

  const virtualVisitsNavigation: VirtualVisitNavigationItem[] = useMemo(() => {
    const metadataList = (selectedProperty?.property_virtual_visits || []) as PropertyVirtualVisit[];
    const metadataMap = metadataList.reduce(
      (acc, item) => {
        if (item?.image_filepath) {
          acc[item.image_filepath] = item;
        }
        return acc;
      },
      {} as Record<string, PropertyVirtualVisit>,
    );

    return (images || []).map((image, idx) => {
      const meta = metadataMap[image.filePath];
      return {
        filePath: image.filePath,
        description: meta?.description || `Pièce ${idx + 1}`,
        type: meta?.type || RoomType.Other,
        url: image.url,
      };
    });
  }, [images, selectedProperty]);

  const [currentUrl, setCurrentUrl] = useState<string>(virtualVisitsNavigation[0]?.url || "");

  useEffect(() => {
    if (virtualVisitsNavigation.length > 0 && !virtualVisitsNavigation.some((i) => i.url === currentUrl)) {
      setCurrentUrl(virtualVisitsNavigation[0].url);
    }
  }, [virtualVisitsNavigation, currentUrl]);

  if (isLoading) {
    return (
      <div className="flex h-full w-full flex-col items-center justify-center gap-3 text-stone-300">
        <Loader2 className="h-6 w-6 animate-spin text-white" aria-hidden="true" />
        <p className="text-sm font-medium">Chargement de la visite virtuelle…</p>
      </div>
    );
  }

  if (!currentUrl || virtualVisitsNavigation.length === 0) {
    return (
      <div className="flex h-full w-full flex-col items-center justify-center gap-2 text-center text-stone-300">
        <Compass className="h-7 w-7 text-stone-400" aria-hidden="true" />
        <p className="text-sm font-medium">Visite virtuelle 360° en cours de préparation pour ce logement.</p>
      </div>
    );
  }

  return (
    <div className="relative h-full w-full overflow-hidden bg-[#0B1220]">
      <ReactPhotoSphereViewer
        key={currentUrl}
        src={currentUrl}
        height="100%"
        width="100%"
        defaultZoomLvl={25}
        navbar={["zoom", "fullscreen"]}
      />

      {/* Subtle interaction cue */}
      <div className="pointer-events-none absolute left-4 top-4 z-20 hidden items-center gap-2 rounded-full border border-white/15 bg-darkBlueDK/80 px-3.5 py-1.5 text-xs font-medium text-stone-100 backdrop-blur-md sm:inline-flex">
        <Compass className="h-3.5 w-3.5 text-pinkDK" aria-hidden="true" />
        <span>Glissez pour explorer à 360°</span>
      </div>

      {/* Clean floating room switcher bar */}
      {virtualVisitsNavigation.length > 1 ? (
        <nav
          aria-label="Pièces de la visite virtuelle 360°"
          className="absolute bottom-14 left-1/2 z-20 flex max-w-[calc(100vw-2rem)] -translate-x-1/2 items-center gap-1.5 overflow-x-auto rounded-full border border-white/15 bg-darkBlueDK/85 p-1.5 shadow-elevated backdrop-blur-md"
        >
          {virtualVisitsNavigation.map((item) => {
            const active = item.url === currentUrl;
            return (
              <button
                key={item.filePath}
                type="button"
                aria-pressed={active}
                onClick={() => setCurrentUrl(item.url)}
                className={cn(
                  "whitespace-nowrap rounded-full px-4 py-1.5 text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white sm:text-sm",
                  active ? "bg-white text-darkBlueDK shadow-sm" : "text-stone-200 hover:bg-white/10 hover:text-white",
                )}
              >
                {item.description}
              </button>
            );
          })}
        </nav>
      ) : null}
    </div>
  );
}
