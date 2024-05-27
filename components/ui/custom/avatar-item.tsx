import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

export type AvatarItemProps = {
  avatarSrc?: string;
  alt?: string;
  fallback?: string;
};
export function AvatarItem({ avatarSrc, alt, fallback }: AvatarItemProps) {
  return (
    <Avatar className="-ml-2 h-10 w-10 border border-blackDK">
      <AvatarImage
        src={
          avatarSrc ||
          "https://w7.pngwing.com/pngs/505/761/png-transparent-login-computer-icons-avatar-icon-monochrome-black-silhouette.png"
        }
        alt={alt || "@shadcn"}
      />
      <AvatarFallback>{fallback || "?"}</AvatarFallback>
    </Avatar>
  );
}
