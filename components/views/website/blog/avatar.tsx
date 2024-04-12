import { Image } from 'next-sanity/image';

import { Author } from '@/sanity/lib/queries';
import { urlForImage } from '@/sanity/lib/utils';

export default function Avatar({ name, picture }: Author) {
  return (
    <div className="flex items-center gap-4">
      {picture?.asset?._ref ? (
        <Image
          alt={picture?.alt || ''}
          className="h-10 w-10 rounded-full object-cover"
          width="200"
          height="200"
          src={urlForImage(picture)?.height(96).width(96).fit('crop').url() as string}
        />
      ) : (
        <div className="mr-1">By </div>
      )}
      <h3 className="leading-0 text-lg font-medium text-gray-700 dark:text-white">{name}</h3>
    </div>
  );
}
