import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

export type AvatarItemProps = {
  avatarSrc?: string;
  alt?: string;
  fallback?: string;
};

export function AvatarItem({ avatarSrc, alt = "Candidat DreamKeys", fallback = "DK" }: AvatarItemProps) {
  return (
    <Avatar className="h-10 w-10 border border-stone-200 bg-darkBlueDK text-white">
      {avatarSrc ? <AvatarImage src={avatarSrc} alt={alt} /> : null}
      <AvatarFallback className="bg-darkBlueDK text-xs font-semibold text-white">{fallback}</AvatarFallback>
    </Avatar>
  );
}
