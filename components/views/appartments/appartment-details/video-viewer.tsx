import { RoomIconMap } from '@/lib/properties/room-icons/room-icon';
import { cn } from '@/lib/utils';
import { usePropertiesStore } from '@/stores/PropertiesStore';
import { PropertyVideo } from '@/types/database/Properties/property-medias/PropertyVideo';
import { VideoOrigin } from '@/types/database/Properties/property-medias/VideoOrigin';
import { RoomType } from '@/types/database/Properties/RoomType';
import { PublicMediaFile } from '@/types/database/storage/public-media-storage';
import { ChevronUpIcon } from '@heroicons/react/24/solid';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { ReactPhotoSphereViewer } from 'react-photo-sphere-viewer';
import ReactPlayer from 'react-player';
import PulseLoader from 'react-spinners/PulseLoader';

type VideoViewerNavigationItem = {
  filePath: string;
  description: string;
  type: RoomType;
  url: string;
};

export type VideoViewerProps = {
  videos: PublicMediaFile[];
  isError?: boolean;
  isLoading?: boolean;
};
export function VideoViewer({
  videos = [],
  isError = false,
  isLoading = false,
}: VideoViewerProps) {
  const [selectedProperty] = usePropertiesStore((state) => [
    state.selectedProperty,
  ]);
  const [currentVideo, setCurrentVideo] = useState(null);
  const [showMobileNavigation, setShowMobileNavigation] = useState(false);

  const propertyVideos = useMemo(() => {
    const mergedPropertyVideos: { [filepath: string]: PropertyVideo } = {};

    videos.forEach((video) => {
      mergedPropertyVideos[video.filePath] = {
        video_filepath: video.url,
        description: null,
        type: null || RoomType.Other,
        origin: VideoOrigin.STORAGE,
      };
    });

    selectedProperty?.property_videos?.forEach((video: PropertyVideo) => {
      mergedPropertyVideos[video.video_filepath] = video;
    });

    return Object.values(mergedPropertyVideos);
  }, [videos, selectedProperty?.property_videos]);

  const videosNavigation: VideoViewerNavigationItem[] = useMemo(() => {
    return propertyVideos.map((video) => {
      return {
        filePath: video.video_filepath,
        description: video.description,
        type: video.type,
        url: video.video_filepath,
      };
    });
  }, [propertyVideos]);

  const currentNavigationItem = useMemo(() => {
    return videosNavigation.find((video) => video.url === currentVideo);
  }, [videosNavigation, currentVideo]);

  const DynamicReactPlayer = useCallback(() => {
    return (
      <div className="aspect-video w-full">
        <ReactPlayer
          url={currentVideo}
          controls={true}
          config={{
            vimeo: {
              playerOptions: {
                byline: true,
                controls: true,
                cc: true,
                chapters: true,
                chromecast: true,
                fullscreen: true,
                interactive_markers: true,
                keyboard: true,
                playsinline: true,
                progress_bar: true,
                quality_selector: true,
                responsive: true,
                speed: true,
                title: true,
                transcript: true,
                vimeo_logo: true,
                volume: true,
              },
            },
          }}
          width={'100%'}
          height={'100%'}
        />
      </div>
    );
  }, [currentVideo]);

  useEffect(() => {
    setCurrentVideo(videosNavigation[0]?.url);
  }, [videosNavigation]);

  function changeVideo(url: string) {
    setCurrentVideo(url);
  }

  function isCurrentVideoUrl(url: string) {
    return currentVideo === url;
  }

  const VideosNavigation = useCallback(() => {
    return videosNavigation.map((video) => {
      const _Icon = () =>
        RoomIconMap[video.type] ?? RoomIconMap[RoomType.Other];

      return (
        <button
          key={`video-navigation-${video.url}`}
          className={cn(
            'grid w-full grid-cols-[1fr_4fr] items-center gap-2 text-center',
            isCurrentVideoUrl(video.url) ? 'fill-greenDK text-greenDK' : '',
          )}
          onClick={() => changeVideo(video.url)}
        >
          <div className="h-6 w-6">
            <_Icon />
          </div>
          {video.description || video.filePath}
        </button>
      );
    });
  }, [propertyVideos, currentVideo, videosNavigation]);

  if (!selectedProperty) {
    return (
      <div className="flex h-full w-full items-center justify-center">
        <PulseLoader color="#00b28e" />
      </div>
    );
  }

  if (videosNavigation.length === 0 || !currentNavigationItem) {
    return (
      <div className="flex h-full w-full items-center justify-center">
        <p className="text-white">Aucune vidéo</p>
      </div>
    );
  }

  return (
    <div className="flex h-full w-full items-center justify-center">
      <DynamicReactPlayer />

      <nav className="video-desktop-navigation fixed right-0 top-0 hidden h-full w-[calc(100%/8)] flex-col items-end justify-center gap-8 lg:flex lg:items-center">
        <div className="flex h-full max-w-max flex-col items-end justify-center gap-4 px-4">
          <VideosNavigation />
        </div>
      </nav>

      <div className="video-mobile-navigation-toggler absolute bottom-0 z-[100] h-8 w-36 lg:hidden">
        <button
          className="flex w-full items-center justify-center gap-2"
          onClick={() => setShowMobileNavigation(true)}
        >
          <div className="h-6 w-6">
            {RoomIconMap[currentNavigationItem?.type] ||
              RoomIconMap[RoomType.Other]}
          </div>
          <p className="w-full">
            {currentNavigationItem?.description ||
              currentNavigationItem?.filePath}
          </p>
          <div className="absolute -right-6">
            <ChevronUpIcon className="h-4 w-4" />
          </div>
        </button>
      </div>

      {showMobileNavigation && (
        <div
          className="video-mobile-navigation absolute z-20 flex h-full w-full flex-col items-center justify-center bg-black bg-opacity-50"
          onClick={() => setShowMobileNavigation(false)}
        >
          <div className="mb-12 flex h-full w-36 flex-col items-start justify-end gap-5">
            <VideosNavigation />
          </div>
        </div>
      )}
    </div>
  );
}
