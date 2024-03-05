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
            className={`flex h-10 w-10 items-center justify-center rounded-full border-2 border-blackDK bg-white font-semibold text-blackDK md:h-12 md:w-12 md:text-2xl`}
          >
            {num}
          </div>
        </div>
        {!last && <div className="h-full w-[2px] bg-[#A8A8A8]" />}
      </div>
      <div className={`ml-5 md:ml-7 ${!last && ""}`}>
        <h3 className="text-lg font-semibold text-blackDK md:text-2xl" dangerouslySetInnerHTML={{ __html: title }} />
        <div className="mt-1 text-sm font-extralight text-[#5B5B5B] md:text-lg" dangerouslySetInnerHTML={{ __html: text }} />
      </div>
    </li>
  );
}
