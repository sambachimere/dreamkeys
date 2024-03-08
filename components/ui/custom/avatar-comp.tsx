'use client';

import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { cn } from '@/lib/utils';

type AvatarCompProps = {
  classnames?: string;
  avatarFallbackClassnames?: string;
  avatarImage?: string;
  initials: string;
};

export function AvatarComp({
  classnames,
  avatarFallbackClassnames,
  avatarImage,
  initials,
}: AvatarCompProps) {
  return (
    <Avatar className={cn('object-cover', classnames)}>
      <AvatarImage
        src={avatarImage}
        alt={`${initials} avatar image`}
        className="object-cover"
      />
      <AvatarFallback className={avatarFallbackClassnames}>
        {initials}
      </AvatarFallback>
    </Avatar>
  );
}
