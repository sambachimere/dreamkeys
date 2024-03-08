'use client';

import useMounted from '@/hooks/useMounted';

export type ClientSideWrapperProps = {
  children?: React.ReactNode;
};
export function ClientSideWrapper({ children }: ClientSideWrapperProps) {
  const mounted = useMounted();

  return mounted && <>{children}</>;
}
