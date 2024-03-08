import { cn } from '@/lib/utils';

type ListItemProps = {
  num: number;
  title: string;
  text: string;
  liClassnames?: string;
  last?: boolean;
};

export function ListItem({
  num,
  title,
  text,
  liClassnames,
  last = false,
}: ListItemProps) {
  return (
    <li className={`flex ${liClassnames} gap-5 md:gap-10`}>
      <div className="flex flex-col items-center">
        <div className="flex-shrink-0">
          <div
            className={`border-blackDK text-blackDK flex h-10 w-10 items-center justify-center rounded-full border-2 bg-white font-semibold md:h-12 md:w-12 md:text-2xl`}
          >
            {num}
          </div>
        </div>
        {!last && <div className="h-full w-[2px] bg-[#A8A8A8]" />}
      </div>
      <div
        className={cn(
          'max-w-[295px] sm:max-w-md md:max-w-xl',
          !last && 'pb-10',
        )}
      >
        <h3
          className="text-blackDK text-lg font-semibold md:text-2xl"
          dangerouslySetInnerHTML={{ __html: title }}
        />
        <div
          className="mt-1 text-[15px] font-extralight text-[#5B5B5B] md:text-base"
          dangerouslySetInnerHTML={{ __html: text }}
        />
      </div>
    </li>
  );
}
