export function SelectableCard({ onClick, children, name, isSelected }) {
  return (
    <div
      onClick={onClick}
      className={`rounded-[24px] ${isSelected ? 'border-blackDK text-blackDK border-[2px] bg-[#F7F7F7]' : 'border-[2px] border-[#A8A8A8] text-[#A8A8A8]'} flex cursor-pointer flex-col items-center justify-between gap-3 p-5 text-center`}
    >
      <div className="h-[40px] w-[40px] lg:h-[50px] lg:w-[50px]">
        {children}
      </div>
      <p className="text-lg font-semibold xl:text-xl">{name}</p>
    </div>
  );
}
