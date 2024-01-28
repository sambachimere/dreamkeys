import { cn } from "@/lib/utils";
import { usePropertiesStore } from "@/stores/PropertiesStore";
import { PropertyVirtualVisit } from "@/types/database/Properties/PropertyVirtualVisit";
import { PublicMediaFile } from "@/types/database/storage/public-media-storage";
import { useCallback, useMemo, useState } from "react";
import { ReactPhotoSphereViewer } from "react-photo-sphere-viewer";
import PulseLoader from "react-spinners/PulseLoader";

type VirtualVisitNavigationItem = {
  filePath: string;
  description: string;
  url: string;
};

export type VirtualVisitProps = {
  images: PublicMediaFile[];
  isError?: boolean;
  isLoading?: boolean;
};
export function VirtualVisit({ images = [], isError = false, isLoading = false }: VirtualVisitProps) {
  const [selectedProperty] = usePropertiesStore((state) => [state.selectedProperty]);
  console.log("VirtualVisit", images, isError, isLoading, selectedProperty);
  const [currentImage, setCurrentImage] = useState(images?.[0].url);
  const [showMobileNavigation, setShowMobileNavigation] = useState(false);

  const virtualVisitsFilepathToDescriptionMap = useMemo(() => {
    const propertyVirtualVisit = (selectedProperty?.property_virtual_visits || []) as PropertyVirtualVisit[];

    const propertyVirtualVisitMap = propertyVirtualVisit.reduce(
      (acc, virtualVisit: PropertyVirtualVisit) => {
        acc[virtualVisit.image_filepath] = virtualVisit.description;
        return acc;
      },
      {} as { [filepath: string]: string },
    );

    return propertyVirtualVisitMap;
  }, [selectedProperty]);

  const virtualVisitsNavigation: VirtualVisitNavigationItem[] = useMemo(() => {
    return images.map((image) => ({
      filePath: image.filePath,
      description: virtualVisitsFilepathToDescriptionMap[image.filePath] || image.filePath,
      url: image.url,
    }));
  }, [images, virtualVisitsFilepathToDescriptionMap]);

  const currentNavigationItem = useMemo(() => {
    return virtualVisitsNavigation.find((image) => image.url === currentImage);
  }, [virtualVisitsNavigation, currentImage]);

  const DynamicReactPhotoSphereViewer = useCallback(() => {
    return (
      <ReactPhotoSphereViewer //
        src={currentImage}
        height={"100vh"}
        width={"100%"}
        defaultZoomLvl={0}
      ></ReactPhotoSphereViewer>
    );
  }, [currentImage]);

  function changeImage(url: string) {
    setCurrentImage(url);
  }

  function isCurrentImageUrl(url: string) {
    return currentImage === url;
  }

  const ImagesNavigation = useCallback(() => {
    return virtualVisitsNavigation.map((image) => (
      <button className={cn(isCurrentImageUrl(image.url) ? "text-greenDK" : "")} onClick={() => changeImage(image.url)}>
        {virtualVisitsFilepathToDescriptionMap[image.filePath] || image.filePath}
      </button>
    ));
  }, [images, currentImage]);

  if (!selectedProperty) {
    return (
      <div className="flex h-full w-full items-center justify-center">
        <PulseLoader color="#00b28e" />
      </div>
    );
  }

  return (
    <div className="flex h-full w-full items-center justify-center">
      <DynamicReactPhotoSphereViewer />

      <nav className="virtual-visit-desktop-navigation fixed right-0 top-0 hidden h-full w-[calc(100%/8)] flex-col items-end justify-center gap-8 lg:flex">
        <div className="flex h-full max-w-max flex-col items-end justify-center gap-4 pr-4">
          <ImagesNavigation />
        </div>
      </nav>

      <div className="virtual-visit-mobile-navigation-toggler absolute bottom-16 lg:hidden">
        <button className="flex items-center justify-center gap-2" onClick={() => setShowMobileNavigation(true)}>
          <p>{currentNavigationItem.description}</p>
        </button>
      </div>

      {showMobileNavigation && (
        <div
          className="virtual-visit-mobile-navigation absolute z-20 flex h-full w-full flex-col items-center justify-center bg-black bg-opacity-50"
          onClick={() => setShowMobileNavigation(false)}
        >
          <div className="flex h-full max-w-max flex-col items-start justify-center gap-8">
            <ImagesNavigation />
          </div>
        </div>
      )}
    </div>
  );
}
