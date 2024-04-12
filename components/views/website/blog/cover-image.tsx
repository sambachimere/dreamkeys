import { Image } from 'next-sanity/image';

import { urlForImage } from '@/sanity/lib/utils';
import { cn } from '@/lib/utils';

interface CoverImageProps {
  image: any;
  priority?: boolean;
  className?: string;
}

export default function CoverImage(props: CoverImageProps) {
  const { image: source, priority } = props;
  const image = source?.asset?._ref ? (
    <Image
      className={cn('h-auto w-full rounded-3xl', props.className)}
      width={2000}
      height={1000}
      alt={source?.alt || ''}
      src={urlForImage(source)?.height(1000).width(2000).url() as string}
      // sizes="100vw"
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
