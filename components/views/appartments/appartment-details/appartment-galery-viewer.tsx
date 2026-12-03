import { useState, useCallback, useEffect, useMemo } from 'react';
import { XIcon } from 'lucide-react';
import { PhotosIcon } from '@/components/ui/custom/svgs/photos-icon';
import { PlansIcon } from '@/components/ui/custom/svgs/plans-icon';
import { cn } from '@/lib/utils';
import { VirtualVisitIcon } from '@/components/ui/custom/svgs/virtual-visit-icon';
import { VirtualVisit } from '@/components/ui/custom/virtual-visit/virtual-visit';
import { ChevronDownIcon } from '@heroicons/react/24/solid';
import { CustomCarousel, CustomCarouselSlide } from '@/components/ui/custom/custom-carousel/custom-carousel';
import { usePropertiesStore } from '@/stores/properties/properties-store';
import { PropertyPhoto } from '@/types/database/Properties/property-medias/PropertyPhoto';
import { PropertyPlan } from '@/types/database/Properties/property-medias/PropertyPlan';
import { VideoViewer } from './video-viewer';
import {
  getPublicPropertyPhotosFromStorage,
  getPublicPropertyPlansFromStorage,
  getPublicPropertyVideosFromStorage,
  getPublicPropertyVirtualVisitsFromStorage,
} from '@/services/client/properties-service';
import { useQuery } from '@tanstack/react-query';
import { VideosIcon } from '@/components/ui/custom/svgs/videos-icon';

export type AppartmentGalerySummaryTabs = 'photos' | 'virtual-visits' | 'plans' | 'videos';
export type GaleryViewerNavigationItem = {
  label: string;
  value: AppartmentGalerySummaryTabs;
  icon: JSX.Element;
  disabled: boolean;
};

import { Properties } from '@/services/client/properties-service';

export type AppartementGaleryViewerProps = {
  property?: Properties['Row'];
  show?: boolean;
  setShow?: (show: boolean) => void;
  defaultTab?: AppartmentGalerySummaryTabs;
};
export function AppartementGaleryViewer({
  property,
  show = false,
  setShow = () => {},
  defaultTab = 'photos',
}: AppartementGaleryViewerProps) {
  const [storeProperty] = usePropertiesStore((state) => [state.selectedProperty]);
  const selectedProperty = property || storeProperty;
  const [selectedTab, setSelectedTab] = useState(defaultTab);
  const [showMobileNavigation, setShowMobileNavigation] = useState(false);

  const fetchStoragePhotosQuery = useQuery({
    queryKey: [`fetchStoragePhotosQuery${selectedProperty?.property_id}`],
    queryFn: fetchPropertyPhotos,
    initialData: [],
    enabled: Boolean(selectedProperty?.property_id),
    staleTime: 0,
  });

  const fetchStorageVirtualVisitsQuery = useQuery({
    queryKey: [`fetchStorageVirtualVisitsQuery${selectedProperty?.property_id}`],
    queryFn: fetchPropertyVirtualVisits,
    initialData: [],
    enabled: Boolean(selectedProperty?.property_id),
    staleTime: 0,
  });

  const fetchStorageVideosQuery = useQuery({
    queryKey: [`fetchStorageVideosQuery${selectedProperty?.property_id}`],
    queryFn: fetchPropertyVideos,
    initialData: [],
    enabled: Boolean(selectedProperty?.property_id),
    staleTime: 0,
  });

  const fetchStoragePlansQuery = useQuery({
    queryKey: [`fetchStoragePlansQuery${selectedProperty?.property_id}`],
    queryFn: fetchPropertyPlans,
    initialData: [],
    enabled: Boolean(selectedProperty?.property_id),
    staleTime: 0,
  });

  const hasPhotos = useMemo(() => (fetchStoragePhotosQuery.data?.length ?? 0) > 0, [fetchStoragePhotosQuery.data]);
  const hasVirtualVisits = useMemo(
    () => (fetchStorageVirtualVisitsQuery.data?.length ?? 0) > 0,
    [fetchStorageVirtualVisitsQuery.data],
  );
  const hasVideos = useMemo(
    () => (fetchStorageVideosQuery.data?.length ?? 0) > 0 || (selectedProperty?.property_videos?.length ?? 0) > 0,
    [fetchStorageVideosQuery.data, selectedProperty?.property_videos],
  );
  const hasPlans = useMemo(() => (fetchStoragePlansQuery.data?.length ?? 0) > 0, [fetchStoragePlansQuery.data]);

  const navigationItems: GaleryViewerNavigationItem[] = useMemo(() => {
    return [
      {
        label: 'Photos',
        value: 'photos',
        icon: <PhotosIcon />,
        disabled: !hasPhotos,
      },
      {
        label: 'Visite virtuelle',
        value: 'virtual-visits',
        icon: <VirtualVisitIcon />,
        disabled: !hasVirtualVisits,
      },
      {
        label: 'Vidéos',
        value: 'videos',
        icon: <VideosIcon />,
        disabled: !hasVideos,
      },
      {
        label: 'Plans',
        value: 'plans',
        icon: <PlansIcon />,
        disabled: !hasPlans,
      },
    ];
  }, [hasPhotos, hasVirtualVisits, hasVideos, hasPlans]);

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

    return navigationItems.find((navItem) => navItem.value === selectedTab) || navigationItems[0];
  }, [selectedTab, navigationItems]);

  useEffect(() => {
    setSelectedTab(defaultTab);
  }, [defaultTab]);

  async function fetchPropertyPhotos() {
    return (await getPublicPropertyPhotosFromStorage(selectedProperty?.property_id)) || [];
  }

  async function fetchPropertyVirtualVisits() {
    return (await getPublicPropertyVirtualVisitsFromStorage(selectedProperty?.property_id)) || [];
  }

  async function fetchPropertyVideos() {
    return (await getPublicPropertyVideosFromStorage(selectedProperty?.property_id)) || [];
  }

  async function fetchPropertyPlans() {
    return (await getPublicPropertyPlansFromStorage(selectedProperty?.property_id)) || [];
  }

  function isSelectedTab(tab: AppartmentGalerySummaryTabs) {
    return selectedTab === tab;
  }

  const ViewerComponent = useCallback(() => {
    switch (selectedTab) {
      case 'photos':
        const photosSlides: CustomCarouselSlide[] = fetchStoragePhotosQuery.data?.map((image) => {
          return {
            imageSrc: image.url,
            description: propertyPhotosFilepathToDataMap[image.filePath]?.description || 'Autre',
          };
        });
        return <CustomCarousel slides={photosSlides} />;

      case 'virtual-visits':
        return <VirtualVisit images={fetchStorageVirtualVisitsQuery.data} />;

      case 'videos':
        return <VideoViewer videos={fetchStorageVideosQuery.data} />;

      case 'plans':
        const plansSlides: CustomCarouselSlide[] = fetchStoragePlansQuery.data?.map((image) => {
          return {
            imageSrc: image.url,
            description: propertyPlansFilepathToDataMap[image.filePath]?.description || 'Autre',
          };
        });
        return <CustomCarousel slides={plansSlides} />;

      default:
        setSelectedTab('photos');
        return null;
    }
  }, [
    fetchStoragePhotosQuery.data,
    fetchStorageVirtualVisitsQuery.data,
    fetchStorageVideosQuery.data,
    fetchStoragePlansQuery.data,
    selectedTab,
    propertyPhotosFilepathToDataMap,
  ]);

  const NavigationItems = useCallback(() => {
    return navigationItems.map((navItem) => (
      <button
        key={`appatment-galary-navigation-item-${navItem.value}`}
        className={cn(
          'grid w-full grid-cols-[1fr_4fr] items-center justify-items-center gap-2 text-center lg:grid-cols-1',
          isSelectedTab(navItem.value) ? 'fill-greenDK text-greenDK' : '',
          navItem.disabled ? 'cursor-default fill-gray-500 text-gray-500' : '',
        )}
        title={navItem.disabled ? `Indisponible pour ce bien` : ''}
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
      <div className="fixed left-0 top-0 z-50 h-100dvh w-100dvw bg-black bg-opacity-80 fill-white text-white">
        <header className="fixed top-0 z-50 flex h-12 w-full items-center justify-center">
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
