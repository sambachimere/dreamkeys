import Image from 'next/image';

import type { BlogCoverImage } from '@/lib/blog';
import { cn } from '@/lib/utils';

interface CoverImageProps {
  image?: BlogCoverImage | null;
  priority?: boolean;
  className?: string;
}

export default function CoverImage({ image: source, priority, className }: CoverImageProps) {
  const image = source?.src ? (
    <Image
      className={cn('h-auto w-full rounded-3xl', className)}
      width={2000}
      height={1000}
      alt={source.alt || ''}
      src={source.src}
      priority={priority}
    />
  ) : (
    <div className="bg-slate-50" style={{ paddingTop: '50%' }} />
  );

  return (
    <div className="rounded-3xl shadow-2xl shadow-transparent transition-shadow duration-300 group-hover:shadow-gray-600/20">
      {image}
    </div>
  );
}
