import { cn } from "@/lib/utils";

export function WindowIcon({ className }: { className?: string }) {
  return (
    <svg className={cn("", className)} xmlns="http://www.w3.org/2000/svg" width="100%" height="100%" viewBox="0 0 30 30">
      <g id="_fenetre" transform="translate(4691 8053)">
        <rect
          id="Rectangle_1350"
          data-name="Rectangle 1350"
          width="30"
          height="30"
          transform="translate(-4691 -8053)"
          fill="none"
        />
        <path
          id="icone-fenetre"
          d="M154.7,851.624V833.963H135.414v17.66H134.1v4.2h21.927v-4.194Zm-1.026-7.809v7.809h-8.09v-7.809Zm0-8.817v7.809h-8.09V835Zm-9.146,8.817v7.809h-8.09v-7.809Zm0-8.817v7.809h-8.09V835Zm-9.408,19.786v-2.152h19.845v2.152Z"
          transform="translate(-4820.891 -8882.763)"
        />
      </g>
    </svg>
  );
}
