import { cn } from '@/lib/utils';

export function SelectableCard({ onClick, children, name, isSelected }) {
  return (
    <div
      onClick={onClick}
      className={cn(
        'flex cursor-pointer sm:flex-col items-center justify-between gap-3 rounded-[24px] p-5 text-center',
        isSelected
          ? 'border-[2px] border-blackDK bg-[#F7F7F7] text-blackDK'
          : 'border-[2px] border-[#A8A8A8] text-[#A8A8A8]',
      )}
    >
      <div className="h-[40px] w-[40px] lg:h-[50px] lg:w-[50px]">{children}</div>
      <p className="text-lg font-semibold xl:text-xl">{name}</p>
    </div>
  );
}
