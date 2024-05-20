import { MediaWithDescription } from '@/types/database/media-with-description';
import { MagnifyingGlassIcon, TrashIcon } from '@heroicons/react/24/outline';
import FsLightbox from 'fslightbox-react';
import { useState } from 'react';

export type MediaPreviewProps = {
  mediaWithDescriptions: MediaWithDescription[];
  onMediasDelete?: (deletedMedia?: MediaWithDescription) => any;
};

export function MediaPreview({
  mediaWithDescriptions,
  onMediasDelete,
}: MediaPreviewProps) {
  // Lightbox Image Viewer controller
  const [lightboxController, setLightboxController] = useState({
    toggler: false,
    slide: 1,
  });

  function toggleLightboxOnSlide(index: number) {
    setLightboxController({
      toggler: !lightboxController.toggler,
      slide: index + 1,
    });
  }

  function handleMediasDelete(media: MediaWithDescription) {
    console.log('handleMediasDelete', media);
    onMediasDelete?.(media);
  }

  return (
    <div className="flex h-full w-full flex-wrap gap-2">
      {mediaWithDescriptions.map(
        (media: MediaWithDescription, index: number) => (
          <div
            key={`intervention_medias-${media.description}-${media.filepath}`}
            className="group relative"
          >
            <img
              src={media.filepath}
              alt={media.filepath}
              className="aspect-square max-h-52 w-full object-contain"
            />
            <div className="absolute left-0 top-0 flex h-full w-full items-center justify-center gap-4 opacity-0 group-hover:bg-[rgba(0,0,0,0.5)] group-hover:opacity-100">
              <button
                type="button"
                onClick={() => toggleLightboxOnSlide(index)}
              >
                <MagnifyingGlassIcon className="hover:text-greenDK w-7 text-white" />
              </button>
              {Boolean(onMediasDelete) && (
                <button type="button" onClick={() => handleMediasDelete(media)}>
                  <TrashIcon className="hover:text-greenDK w-7 text-white" />
                </button>
              )}
            </div>
          </div>
        ),
      )}

      <FsLightbox
        toggler={lightboxController.toggler}
        sources={[
          ...mediaWithDescriptions.map(
            (media: MediaWithDescription) => media.filepath,
          ),
        ]}
        types={[...new Array(mediaWithDescriptions.length).fill('image')]}
        slide={lightboxController.slide}
      />
    </div>
  );
}
