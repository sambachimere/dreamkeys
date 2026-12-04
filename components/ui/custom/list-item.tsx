import { cn } from "@/lib/utils";

type ListItemProps = {
  num: number;
  title: React.ReactNode;
  text: React.ReactNode;
  liClassnames?: string;
  last?: boolean;
};

export function ListItem({ num, title, text, liClassnames, last = false }: ListItemProps) {
  const stepCode = String(num).padStart(2, "0");

  return (
    <li className={cn("flex gap-5 sm:gap-7", liClassnames)}>
      <div className="flex flex-col items-center">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-stone-200 bg-[#F7F5F2] text-xs font-bold tabular-nums tracking-wider text-darkBlueDK">
          {stepCode}
        </div>
        {!last ? <div className="mt-2 h-full w-px bg-stone-200" aria-hidden="true" /> : null}
      </div>
      <div className={cn("max-w-xl", !last && "pb-10")}>
        <h3 className="font-serif text-xl font-medium tracking-tight text-darkBlueDK sm:text-2xl">{title}</h3>
        <div className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-[15px]">{text}</div>
      </div>
    </li>
  );
}
