import { useState, useCallback, useEffect, useMemo } from "react";
import { XIcon } from "lucide-react";
import { ImageCarousel, ImageCarouselProps } from "@/components/UI/image-carousel/image-carousel";
import { PhotosIcon } from "@/components/UI/svg/photos-icon";
import { PlansIcon } from "@/components/UI/svg/plans-icon";
import { cn } from "@/lib/utils";
import { VirtualVisitIcon } from "@/components/UI/svg/virtual-visit-icon";
import { VirtualVisitProps, VirtualVisit } from "@/components/UI/virtual-visit/virtual-visit";
import { ArrowDownIcon, ChevronDownIcon } from "@heroicons/react/24/solid";
import { CustomCarousel } from "@/components/UI/custom-carousel/custom-carousel";
import { usePropertiesStore } from "@/stores/PropertiesStore";
import { PropertyPhoto } from "@/types/database/Properties/PropertyPhoto";
import { PropertyPlan } from "@/types/database/Properties/PropertyPlan";

export type AppartmentGalerySummaryTabs = "photos" | "virtual-visits" | "plans" | "videos";
export type GaleryViewerNavigationItem = {
  label: string;
  value: AppartmentGalerySummaryTabs;
  icon: JSX.Element;
  disabled: boolean;
};

export type AppartementGaleryViewerProps = {
  // root features
  show?: boolean;
  setShow?: (show: boolean) => void;
  defaultTab?: AppartmentGalerySummaryTabs;

  // images carousel features
  photosCarouselProps?: ImageCarouselProps;

  // virtual visit features
  virtualVisitCarouselProps?: VirtualVisitProps;

  // plans carousel features
  plansCarouselProps?: ImageCarouselProps;
};
export function AppartementGaleryViewer({
  show = false,
  setShow = () => {},
  defaultTab = "photos",
  photosCarouselProps,
  virtualVisitCarouselProps,
  plansCarouselProps,
}: AppartementGaleryViewerProps) {
  const [selectedProperty] = usePropertiesStore((state) => [state.selectedProperty]);
  const [selectedTab, setSelectedTab] = useState(defaultTab);
  const [showMobileNavigation, setShowMobileNavigation] = useState(false);

  const hasPhotos = useMemo(() => photosCarouselProps?.images?.length > 0, [photosCarouselProps]);
  const hasVirtualVisits = useMemo(() => virtualVisitCarouselProps?.images?.length > 0, [virtualVisitCarouselProps]);
  const hasPlans = useMemo(() => plansCarouselProps?.images?.length > 0, [plansCarouselProps]);

  const navigationItems: GaleryViewerNavigationItem[] = useMemo(() => {
    return [
      {
        label: "Photos",
        value: "photos",
        icon: <PhotosIcon />,
        disabled: !hasPhotos,
      },
      {
        label: "Visite virtuelle",
        value: "virtual-visits",
        icon: <VirtualVisitIcon />,
        disabled: !hasVirtualVisits,
      },
      {
        label: "Plans",
        value: "plans",
        icon: <PlansIcon />,
        disabled: !hasPlans,
      },
    ];
  }, [hasPhotos, hasVirtualVisits, hasPlans]);

  // TODO maybe create a computed value automatically recalculated when selectedProperty changes
  const propertyPhotosFilepathToDataMap = useMemo(() => {
    const propertyPhotos = (selectedProperty?.property_photos || []) as PropertyPhoto[];

    const propertyPhotosMap = propertyPhotos.reduce(
      (acc, photo: PropertyPhoto) => {
        return {
          ...acc,
          [photo.image_filepath]: photo,
        };
      },
      {} as { [filepath: string]: PropertyPhoto },
    );

    return propertyPhotosMap;
  }, [selectedProperty]);

  // TODO maybe create a computed value automatically recalculated when selectedProperty changes
  const propertyPlansFilepathToDataMap = useMemo(() => {
    const propertyPlans = (selectedProperty?.property_plans || []) as PropertyPlan[];

    const propertyPlansMap = propertyPlans.reduce(
      (acc, plan: PropertyPlan) => {
        return {
          ...acc,
          [plan.image_filepath]: plan,
        };
      },
      {} as { [filepath: string]: PropertyPlan },
    );

    return propertyPlansMap;
  }, [selectedProperty]);

  const currentNavigationItem = useMemo(() => {
    if (!navigationItems) return null;
    if (!selectedTab) return navigationItems[0];

    return navigationItems.find((navItem) => navItem.value === selectedTab);
  }, [selectedTab, navigationItems]);

  useEffect(() => {
    setSelectedTab(defaultTab);
  }, [defaultTab]);

  function isSelectedTab(tab: AppartmentGalerySummaryTabs) {
    return selectedTab === tab;
  }

  const ViewerComponent = useCallback(() => {
    switch (selectedTab) {
      case "photos":
        const photosSlides = photosCarouselProps.images.map((image) => {
          return {
            imageSrc: image.url,
            description: propertyPhotosFilepathToDataMap[image.filePath]?.description || "Autre",
          };
        });
        return <CustomCarousel slides={photosSlides} />;

      case "virtual-visits":
        return <VirtualVisit {...virtualVisitCarouselProps} />;

      case "plans":
        const plansSlides = plansCarouselProps.images.map((image) => {
          return {
            imageSrc: image.url,
            description: propertyPlansFilepathToDataMap[image.filePath]?.description || "Autre",
          };
        });
        return <CustomCarousel slides={plansSlides} />;

      default:
        setSelectedTab("photos");
        return null;
    }
  }, [photosCarouselProps, selectedTab, propertyPhotosFilepathToDataMap]);

  const NavigationItems = useCallback(() => {
    return navigationItems.map((navItem) => (
      <button
        className={cn(
          "grid w-full grid-cols-[1fr_4fr] items-center justify-items-center gap-2 text-center lg:grid-cols-1",
          isSelectedTab(navItem.value) ? "fill-greenDK text-greenDK" : "",
          navItem.disabled ? "cursor-default fill-gray-500 text-gray-500" : "",
        )}
        title={navItem.disabled ? `Indisponible pour ce bien` : ""}
        onClick={() => {
          if (!navItem.disabled) {
            setSelectedTab(navItem.value);
            setShowMobileNavigation(false);
          }
        }}
      >
        <div className="h-6 w-6 lg:h-12 lg:w-12">{navItem.icon}</div>
        <p className="w-full text-center">{navItem.label}</p>
      </button>
    ));
  }, [navigationItems, selectedTab]);

  return (
    show && (
      <div className="fixed left-0 top-0 z-10 h-100dvh w-100dvw bg-black bg-opacity-80 fill-white text-white">
        <header className="fixed top-0 z-10 flex h-12 w-full items-center justify-center">
          <button className="absolute right-0 top-0 h-12 px-4 hover:text-greenDK" onClick={() => setShow(false)}>
            <XIcon />
          </button>

          <div className="galery-viewer-mobile-navigation-toggler flex w-36 items-center justify-center gap-2 lg:hidden">
            <button
              className="relative grid w-full grid-cols-[1fr_4fr] items-center justify-items-center gap-2 text-center lg:grid-cols-1"
              onClick={() => setShowMobileNavigation(true)}
            >
              <div className="h-6 w-6">{currentNavigationItem.icon}</div>
              <p className="w-full">{currentNavigationItem.label}</p>
              <div className="absolute -right-6">
                <ChevronDownIcon className="h-4 w-4" />
              </div>
            </button>
          </div>
        </header>

        {showMobileNavigation && (
          <div
            className="galery-viewer-mobile-navigation absolute z-20 flex h-full w-full flex-col items-center justify-center bg-black bg-opacity-50"
            onClick={() => setShowMobileNavigation(false)}
          >
            <div className="mt-16 flex h-full w-36 flex-col items-start justify-start gap-8">
              <NavigationItems />
            </div>
          </div>
        )}

        <div className="flex h-full items-center justify-center">
          <nav className="galery-viewer-desktop-navigation fixed left-0 top-0 hidden h-full w-[calc(100%/8)] flex-col items-center justify-center gap-8 lg:flex">
            <div className="flex h-full max-w-max flex-col items-start justify-center gap-8 pl-4">
              <NavigationItems />
            </div>
          </nav>

          <div className="content-container h-full w-full lg:w-3/4">
            <ViewerComponent />
          </div>
        </div>
      </div>
    )
  );
}
