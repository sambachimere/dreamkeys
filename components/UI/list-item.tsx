type ListItemProps = {
  num: number;
  title: string;
  text: string;
  liClassnames?: string;
  last?: boolean;
};

export function ListItem({ num, title, text, liClassnames, last = false }: ListItemProps) {
  return (
    <li className={`flex ${liClassnames}`}>
      <div className="flex flex-col items-center">
        <div className="flex-shrink-0">
          <div
            className={`flex items-center justify-center h-10 w-10 md:h-12 md:w-12 rounded-full bg-white border-2 border-blackDK text-blackDK md:text-2xl font-semibold`}
          >
            {num}
          </div>
        </div>
        {!last && <div className="w-[2px] h-full bg-[#A8A8A8]" />}
      </div>
      <div className={`ml-5 md:ml-7 ${!last && ""}`}>
        <h3 className="text-lg md:text-2xl text-blackDK font-semibold" dangerouslySetInnerHTML={{ __html: title }} />
        <div className="mt-1 text-[#5B5B5B] text-sm md:text-lg font-extralight" dangerouslySetInnerHTML={{ __html: text }} />
      </div>
    </li>
  );
}
