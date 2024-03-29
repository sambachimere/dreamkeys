'use client';

import useMounted from '@/hooks/useMounted';
import { initI18n } from '@/i18n/i18n';

initI18n();

export type ClientSideWrapperProps = {
  children?: React.ReactNode;
};
export function ClientSideWrapper({ children }: ClientSideWrapperProps) {
  const mounted = useMounted();

  return mounted && <>{children}</>;
}
