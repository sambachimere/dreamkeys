import { cn } from "@/lib/utils";
import Link from "next/link";

export function StyledLink({
  href,
  name,
  className,
  children,
}: {
  href: string;
  name: string;
  className?: string;
  children?: any;
}) {
  return (
    <Link
      href={href}
      className={cn(
        `inline-flex items-center justify-center rounded-md text-sm font-medium text-white ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50`,
        className,
      )}
    >
      {children}
      {name}
    </Link>
  );
}
