import { cn } from "@/lib/utils";

export type PhotosIconProps = {
  className?: string;
};
export function PhotosIcon({ className }: PhotosIconProps) {
  return (
    <svg className={cn("", className)} xmlns="http://www.w3.org/2000/svg" width="100%" height="100%" viewBox="0 0 40 40">
      <g id="_photos" transform="translate(4137 7653)">
        <rect
          id="Rectangle_1375"
          data-name="Rectangle 1375"
          width="40"
          height="40"
          transform="translate(-4137 -7653)"
          fill="none"
        />
        <g id="icone-photo" transform="translate(-4137 -7649.264)">
          <g id="Groupe_8889" data-name="Groupe 8889" transform="translate(0 0)">
            <path
              id="Tracé_27963"
              data-name="Tracé 27963"
              d="M45.053,16.634h-9.14l-2.22-4.606a.811.811,0,0,0-.733-.457H20.5a.824.824,0,0,0-.733.457l-2.22,4.606H8.411a1.684,1.684,0,0,0-1.683,1.683v24.1A1.684,1.684,0,0,0,8.411,44.1H45.045a1.684,1.684,0,0,0,1.683-1.683v-24.1a1.673,1.673,0,0,0-1.676-1.683ZM21.019,13.188H32.452l1.661,3.446H19.358ZM45.053,42.474H8.419a.057.057,0,0,1-.058-.058v-24.1a.057.057,0,0,1,.058-.058H45.053a.057.057,0,0,1,.058.058v6.152Z"
              transform="translate(-6.728 -11.571)"
            />
          </g>
          <path
            id="Tracé_27964"
            data-name="Tracé 27964"
            d="M32.486,43.473a7.659,7.659,0,1,0-7.659-7.659A7.669,7.669,0,0,0,32.486,43.473Zm0-13.076A5.407,5.407,0,1,1,27.079,35.8,5.415,5.415,0,0,1,32.486,30.4Z"
            transform="translate(-12.479 -17.018)"
          />
        </g>
      </g>
    </svg>
  );
}
