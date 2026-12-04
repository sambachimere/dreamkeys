"use client";

import { useEffect, useMemo, useState } from "react";
import { ChevronLeft, ChevronRight, Compass, Image as ImageIcon, Map, Video, X } from "lucide-react";
import { useQuery } from "@tanstack/react-query";

import { cn } from "@/lib/utils";
import { VirtualVisit } from "@/components/ui/custom/virtual-visit/virtual-visit";
import { usePropertiesStore } from "@/stores/properties/properties-store";
import { PropertyPhoto } from "@/types/database/Properties/property-medias/PropertyPhoto";
import { PropertyPlan } from "@/types/database/Properties/property-medias/PropertyPlan";
import { VideoViewer } from "./video-viewer";
import {
  Properties,
  getPublicPropertyPhotosFromStorage,
  getPublicPropertyPlansFromStorage,
  getPublicPropertyVideosFromStorage,
  getPublicPropertyVirtualVisitsFromStorage,
  getPropertyMediaSrc,
} from "@/services/client/properties-service";
import { PublicMediaFile } from "@/types/database/storage/public-media-storage";
import { PropertyVirtualVisit } from "@/types/database/Properties/property-medias/PropertyVirtualVisit";

export type AppartmentGalerySummaryTabs = "photos" | "virtual-visits" | "plans" | "videos";

export type AppartementGaleryViewerProps = {
  property?: Properties["Row"];
  show?: boolean;
  setShow?: (show: boolean) => void;
  defaultTab?: AppartmentGalerySummaryTabs;
  initialIndex?: number;
  initialPhotos?: PublicMediaFile[];
};

export function AppartementGaleryViewer({
  property,
  show = false,
  setShow = () => {},
  defaultTab = "photos",
  initialIndex = 0,
  initialPhotos = [],
}: AppartementGaleryViewerProps) {
  const [storeProperty] = usePropertiesStore((state) => [state.selectedProperty]);
  const selectedProperty = property || storeProperty;
  const [selectedTab, setSelectedTab] = useState<AppartmentGalerySummaryTabs>(defaultTab);
  const [photoIndex, setPhotoIndex] = useState(initialIndex);

  useEffect(() => {
    setSelectedTab(defaultTab);
  }, [defaultTab, show]);

  useEffect(() => {
    setPhotoIndex(initialIndex);
  }, [initialIndex, show]);

  const fetchStoragePhotosQuery = useQuery({
    queryKey: [`fetchStoragePhotosQuery${selectedProperty?.property_id}`],
    queryFn: async () => (await getPublicPropertyPhotosFromStorage(selectedProperty?.property_id)) || [],
    initialData: initialPhotos,
    enabled: Boolean(selectedProperty?.property_id) && show,
  });

  const fetchStorageVirtualVisitsQuery = useQuery({
    queryKey: [`fetchStorageVirtualVisitsQuery${selectedProperty?.property_id}`],
    queryFn: async () => (await getPublicPropertyVirtualVisitsFromStorage(selectedProperty?.property_id)) || [],
    initialData: [],
    enabled: Boolean(selectedProperty?.property_id) && show,
  });

  const fetchStorageVideosQuery = useQuery({
    queryKey: [`fetchStorageVideosQuery${selectedProperty?.property_id}`],
    queryFn: async () => (await getPublicPropertyVideosFromStorage(selectedProperty?.property_id)) || [],
    initialData: [],
    enabled: Boolean(selectedProperty?.property_id) && show,
  });

  const fetchStoragePlansQuery = useQuery({
    queryKey: [`fetchStoragePlansQuery${selectedProperty?.property_id}`],
    queryFn: async () => (await getPublicPropertyPlansFromStorage(selectedProperty?.property_id)) || [],
    initialData: [],
    enabled: Boolean(selectedProperty?.property_id) && show,
  });

  const photosList = useMemo(() => {
    const dbPhotos = (selectedProperty?.property_photos || []) as PropertyPhoto[];
    if (dbPhotos.length > 0) {
      return dbPhotos.map((p, idx) => ({
        url: getPropertyMediaSrc(p),
        description: p.description || `Vue ${idx + 1} du logement`,
      }));
    }
    return (fetchStoragePhotosQuery.data || []).map((item, idx) => ({
      url: item.url,
      description: `Vue ${idx + 1} du logement`,
    }));
  }, [selectedProperty?.property_photos, fetchStoragePhotosQuery.data]);

  const virtualVisitsList: PublicMediaFile[] = useMemo(() => {
    if ((fetchStorageVirtualVisitsQuery.data?.length ?? 0) > 0) {
      return fetchStorageVirtualVisitsQuery.data;
    }
    const dbVisits = (selectedProperty?.property_virtual_visits || []) as PropertyVirtualVisit[];
    return dbVisits.map((vv) => ({
      filePath: vv.image_filepath,
      url: getPropertyMediaSrc(vv),
    }));
  }, [fetchStorageVirtualVisitsQuery.data, selectedProperty?.property_virtual_visits]);

  const plansList = useMemo(() => {
    const dbPlans = (selectedProperty?.property_plans || []) as PropertyPlan[];
    const descMap = dbPlans.reduce(
      (acc, p) => {
        if (p.image_filepath) acc[p.image_filepath] = p.description;
        return acc;
      },
      {} as Record<string, string>,
    );
    return (fetchStoragePlansQuery.data || []).map((item, idx) => ({
      url: item.url,
      description: descMap[item.filePath] || `Plan ${idx + 1}`,
    }));
  }, [fetchStoragePlansQuery.data, selectedProperty?.property_plans]);

  const hasPhotos = photosList.length > 0;
  const hasVirtualVisits = virtualVisitsList.length > 0;
  const hasVideos =
    (fetchStorageVideosQuery.data?.length ?? 0) > 0 || (selectedProperty?.property_videos?.length ?? 0) > 0;
  const hasPlans = plansList.length > 0;

  const activeSlides = selectedTab === "plans" ? plansList : photosList;
  const safeIndex = activeSlides.length > 0 ? Math.min(Math.max(0, photoIndex), activeSlides.length - 1) : 0;

  useEffect(() => {
    if (!show) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setShow(false);
      } else if (e.key === "ArrowRight" && (selectedTab === "photos" || selectedTab === "plans")) {
        setPhotoIndex((prev) => (activeSlides.length ? (prev + 1) % activeSlides.length : 0));
      } else if (e.key === "ArrowLeft" && (selectedTab === "photos" || selectedTab === "plans")) {
        setPhotoIndex((prev) => (activeSlides.length ? (prev - 1 + activeSlides.length) % activeSlides.length : 0));
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [show, setShow, selectedTab, activeSlides.length]);

  if (!show) return null;

  const allTabs: Array<{
    value: AppartmentGalerySummaryTabs;
    label: string;
    icon: typeof ImageIcon;
    visible: boolean;
  }> = [
    { value: "photos", label: `Photos (${photosList.length})`, icon: ImageIcon, visible: hasPhotos },
    {
      value: "virtual-visits",
      label: `Visite 360° (${virtualVisitsList.length})`,
      icon: Compass,
      visible: hasVirtualVisits,
    },
    { value: "plans", label: "Plans", icon: Map, visible: hasPlans },
    { value: "videos", label: "Vidéos", icon: Video, visible: hasVideos },
  ];
  const tabs = allTabs.filter((t) => t.visible);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Galerie média — ${selectedProperty?.webpage_title || selectedProperty?.address || "Logement"}`}
      className="fixed inset-0 z-[100] flex h-dvh w-screen flex-col overscroll-contain bg-[#0B1220] text-white"
    >
      {/* Top gallery bar */}
      <header className="flex shrink-0 items-center justify-between gap-4 border-b border-white/10 px-4 py-3 sm:px-6">
        <div className="hidden min-w-0 flex-1 sm:block">
          <p className="truncate text-sm font-medium text-stone-200">
            {selectedProperty?.webpage_title || selectedProperty?.address}
          </p>
        </div>

        <div className="flex items-center gap-1 rounded-full border border-white/15 bg-white/5 p-1">
          {tabs.map(({ value, label, icon: Icon }) => {
            const active = selectedTab === value;
            return (
              <button
                key={value}
                type="button"
                onClick={() => {
                  setSelectedTab(value);
                  setPhotoIndex(0);
                }}
                className={cn(
                  "inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white sm:text-sm",
                  active ? "bg-white text-darkBlueDK shadow-sm" : "text-stone-300 hover:text-white",
                )}
              >
                <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{label}</span>
              </button>
            );
          })}
        </div>

        <div className="flex flex-1 items-center justify-end">
          <button
            type="button"
            onClick={() => setShow(false)}
            aria-label="Fermer la galerie"
            className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-white/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white sm:text-sm"
          >
            <X className="h-4 w-4" aria-hidden="true" />
            <span className="hidden sm:inline">Fermer</span>
          </button>
        </div>
      </header>

      {/* Main viewer stage */}
      <div className="relative flex min-h-0 flex-1 items-center justify-center">
        {selectedTab === "virtual-visits" ? (
          <VirtualVisit property={selectedProperty} images={virtualVisitsList} />
        ) : selectedTab === "videos" ? (
          <div className="h-full w-full max-w-5xl p-4 sm:p-8">
            <VideoViewer videos={fetchStorageVideosQuery.data} />
          </div>
        ) : activeSlides.length > 0 ? (
          <div className="flex h-full w-full flex-col items-center justify-between px-4 py-4 sm:px-10 sm:py-6">
            <div className="relative flex min-h-0 w-full max-w-5xl flex-1 items-center justify-center">
              <img
                src={activeSlides[safeIndex].url}
                alt={activeSlides[safeIndex].description}
                className="max-h-full max-w-full rounded-2xl object-contain shadow-2xl"
              />

              {activeSlides.length > 1 ? (
                <>
                  <button
                    type="button"
                    aria-label="Photo précédente"
                    onClick={() => setPhotoIndex((prev) => (prev - 1 + activeSlides.length) % activeSlides.length)}
                    className="absolute left-2 top-1/2 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-darkBlueDK/80 text-white backdrop-blur-md transition-colors hover:bg-white hover:text-darkBlueDK focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white sm:left-4"
                  >
                    <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    aria-label="Photo suivante"
                    onClick={() => setPhotoIndex((prev) => (prev + 1) % activeSlides.length)}
                    className="absolute right-2 top-1/2 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-darkBlueDK/80 text-white backdrop-blur-md transition-colors hover:bg-white hover:text-darkBlueDK focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white sm:right-4"
                  >
                    <ChevronRight className="h-5 w-5" aria-hidden="true" />
                  </button>
                </>
              ) : null}
            </div>

            <div className="mt-4 flex w-full max-w-5xl flex-col items-center gap-3">
              <div className="flex items-center gap-3 text-center">
                <span className="rounded-full bg-white/10 px-2.5 py-0.5 text-xs font-semibold tabular-nums text-stone-200">
                  {safeIndex + 1} / {activeSlides.length}
                </span>
                <p className="text-sm text-stone-200">{activeSlides[safeIndex].description}</p>
              </div>

              {activeSlides.length > 1 ? (
                <div className="flex max-w-full items-center gap-2 overflow-x-auto pb-1">
                  {activeSlides.map((slide, idx) => (
                    <button
                      key={slide.url}
                      type="button"
                      aria-label={`Afficher la photo ${idx + 1}`}
                      onClick={() => setPhotoIndex(idx)}
                      className={cn(
                        "relative h-14 w-20 shrink-0 overflow-hidden rounded-lg transition-opacity focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white",
                        idx === safeIndex ? "opacity-100 ring-2 ring-white" : "opacity-45 hover:opacity-80",
                      )}
                    >
                      <img src={slide.url} alt={slide.description} className="h-full w-full object-cover" />
                    </button>
                  ))}
                </div>
              ) : null}
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );
}
