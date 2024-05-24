import { cn } from "@/lib/utils";

export type SpinnerProps = {
  loadingMessage?: string;
} & React.HTMLAttributes<HTMLDivElement>;
export function Spinner({ loadingMessage, className }: SpinnerProps) {
  return (
    <div className={cn(className, "relative aspect-square min-h-8 min-w-8")}>
      <div className="absolute inset-0 z-30 flex aspect-square h-full w-full items-center justify-center">
        <div className="flex items-center justify-center gap-2">
          <div className="h-8 w-8 animate-spin rounded-full border-2 border-t-[4px] border-pinkDK"></div>
          {loadingMessage && <span>{loadingMessage}</span>}
        </div>
      </div>
    </div>
  );
}
