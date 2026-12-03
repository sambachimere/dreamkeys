import Image from 'next/image';

import type { BlogAuthor } from '@/lib/blog';

export default function Avatar({ name, picture }: BlogAuthor) {
  return (
    <div className="flex items-center gap-4">
      {picture ? (
        <Image
          alt={name}
          className="h-10 w-10 rounded-full object-cover"
          width={96}
          height={96}
          src={picture}
        />
      ) : (
        <div className="mr-1">Par </div>
      )}
      <h3 className="leading-0 text-lg font-medium text-gray-700 dark:text-white">{name}</h3>
    </div>
  );
}
