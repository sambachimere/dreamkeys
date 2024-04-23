import { RoomIconMap } from '@/lib/properties/room-icons/room-icon';
import { cn } from '@/lib/utils';
import { usePropertiesStore } from '@/stores/properties/properties-store';
import { PropertyVirtualVisit } from '@/types/database/Properties/property-medias/PropertyVirtualVisit';
import { RoomType } from '@/types/database/Properties/RoomType';
import { PublicMediaFile } from '@/types/database/storage/public-media-storage';
import { ChevronUpIcon } from '@heroicons/react/24/solid';
import { useCallback, useMemo, useState } from 'react';
import { ReactPhotoSphereViewer } from 'react-photo-sphere-viewer';
import PulseLoader from 'react-spinners/PulseLoader';

type VirtualVisitNavigationItem = {
  filePath: string;
  description: string;
  type: RoomType;
  url: string;
};

export type VirtualVisitProps = {
  images: PublicMediaFile[];
  isError?: boolean;
  isLoading?: boolean;
};
export function VirtualVisit({
  images = [],
  isError = false,
  isLoading = false,
}: VirtualVisitProps) {
  const [selectedProperty] = usePropertiesStore((state) => [
    state.selectedProperty,
  ]);
  const [currentImage, setCurrentImage] = useState(images?.[0].url);
  const [showMobileNavigation, setShowMobileNavigation] = useState(false);

  const virtualVisitsFilepathToDescriptionMap = useMemo(() => {
    const propertyVirtualVisit = (selectedProperty?.property_virtual_visits ||
      []) as PropertyVirtualVisit[];

    const propertyVirtualVisitMap = propertyVirtualVisit.reduce(
      (acc, virtualVisit: PropertyVirtualVisit) => {
        return {
          ...acc,
          [virtualVisit.image_filepath]: virtualVisit,
        };
      },
      {} as { [filepath: string]: PropertyVirtualVisit },
    );

    return propertyVirtualVisitMap;
  }, [selectedProperty]);

  const virtualVisitsNavigation: VirtualVisitNavigationItem[] = useMemo(() => {
    return images.map((image) => {
      const _virtualVisitsFilepathToDescriptionMap =
        virtualVisitsFilepathToDescriptionMap[image.filePath] ?? null;

      return {
        filePath: image.filePath,
        description:
          _virtualVisitsFilepathToDescriptionMap.description || image.filePath,
        type: _virtualVisitsFilepathToDescriptionMap.type || RoomType.Other,
        url: image.url,
      };
    });
  }, [images, virtualVisitsFilepathToDescriptionMap]);

  const currentNavigationItem = useMemo(() => {
    return virtualVisitsNavigation.find((image) => image.url === currentImage);
  }, [virtualVisitsNavigation, currentImage]);

  const DynamicReactPhotoSphereViewer = useCallback(() => {
    return (
      <ReactPhotoSphereViewer //
        src={currentImage}
        height={'100vh'}
        width={'100%'}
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
    return virtualVisitsNavigation.map((image) => {
      const _propertyVirtualVisit =
        virtualVisitsFilepathToDescriptionMap[image.filePath] ?? null;
      const _Icon = () =>
        RoomIconMap[image.type] ?? RoomIconMap[RoomType.Other];

      return (
        <button
          className={cn(
            'grid w-full grid-cols-[1fr_4fr] items-center gap-2 text-center',
            isCurrentImageUrl(image.url) ? 'fill-greenDK text-greenDK' : '',
          )}
          onClick={() => changeImage(image.url)}
        >
          <div className="h-6 w-6">
            <_Icon />
          </div>
          {_propertyVirtualVisit.description || image.filePath}
        </button>
      );
    });
  }, [images, currentImage, virtualVisitsFilepathToDescriptionMap]);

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

      <nav className="virtual-visit-desktop-navigation fixed right-0 top-0 hidden h-full w-[calc(100%/8)] flex-col items-end justify-center gap-8 lg:flex lg:items-center">
        <div className="flex h-full max-w-max flex-col items-end justify-center gap-4 px-4">
          <ImagesNavigation />
        </div>
      </nav>

      <div className="virtual-visit-mobile-navigation-toggler absolute bottom-0 z-[100] h-8 w-36 lg:hidden">
        <button
          className="flex w-full items-center justify-center gap-2"
          onClick={() => setShowMobileNavigation(true)}
        >
          <div className="h-6 w-6">
            {RoomIconMap[currentNavigationItem.type] ||
              RoomIconMap[RoomType.Other]}
          </div>
          <p className="w-full">
            {currentNavigationItem.description ||
              currentNavigationItem.filePath}
          </p>
          <div className="absolute -right-6">
            <ChevronUpIcon className="h-4 w-4" />
          </div>
        </button>
      </div>

      {showMobileNavigation && (
        <div
          className="virtual-visit-mobile-navigation absolute z-20 flex h-full w-full flex-col items-center justify-center bg-black bg-opacity-50"
          onClick={() => setShowMobileNavigation(false)}
        >
          <div className="mb-12 flex h-full w-36 flex-col items-start justify-end gap-5">
            <ImagesNavigation />
          </div>
        </div>
      )}
    </div>
  );
}
