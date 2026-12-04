import Image from "next/image";

import DreamKeysMapPinLogo from "@/public/logos/dreamkeys-map-pin.svg";
import type { BlogAuthor } from "@/lib/blog";

export default function Avatar({ name, picture }: BlogAuthor) {
  const isBrandTeam = !picture || /dreamkeys/i.test(name || "");

  return (
    <div className="flex items-center gap-3">
      {isBrandTeam ? (
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-stone-200/90 bg-[#F7F5F2] p-1.5">
          <Image
            src={DreamKeysMapPinLogo}
            alt="Logo DreamKeys"
            width={24}
            height={24}
            className="h-5 w-5 object-contain"
          />
        </span>
      ) : (
        <Image
          alt={name}
          className="h-9 w-9 shrink-0 rounded-full object-cover ring-1 ring-stone-200"
          width={72}
          height={72}
          src={picture}
        />
      )}
      <span className="text-sm font-semibold text-darkBlueDK">{name}</span>
    </div>
  );
}
