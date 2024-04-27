import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

export type AvatarItemProps = {
  avatarSrc?: string;
  alt?: string;
  fallback?: string;
};
export function AvatarItem({ avatarSrc, alt, fallback }: AvatarItemProps) {
  return (
    <Avatar className="-ml-2 h-10 w-10 border border-blackDK">
      <AvatarImage src={avatarSrc || "https://github.com/shadcn.png"} alt={alt || "@shadcn"} />
      <AvatarFallback>{fallback || "?"}</AvatarFallback>
    </Avatar>
  );
}
