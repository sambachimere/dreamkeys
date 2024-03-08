import {
  CheckCircleIcon,
  ExclamationCircleIcon,
  ClockIcon,
  QuestionMarkCircleIcon,
} from '@heroicons/react/24/outline';

import { InfosStatus } from '@/lib/properties/properties-utils';

export type InfosStatusBadgeProps = {
  children?: React.ReactNode;
  infosStatus: InfosStatus;
};

export function AdminInfosStatusBadge({ infosStatus }: InfosStatusBadgeProps) {
  const { documents, medias } = infosStatus;

  if (documents && medias) {
    return (
      <div className="flex h-fit w-fit items-center justify-center gap-1 rounded-full border border-green-500 px-2 py-2 text-sm text-green-500">
        <CheckCircleIcon className="h-5" />
        <p>Complet</p>
      </div>
    );
  }

  if (!documents) {
    return (
      <div className="flex h-fit w-fit items-center justify-center gap-1 rounded-full border border-red-500 px-2 py-2 text-sm text-red-500">
        <ExclamationCircleIcon className="h-5" />
        <p>Incomplet</p>
      </div>
    );
  }

  if (!medias) {
    return (
      <div className="flex h-fit w-fit items-center justify-center gap-1 rounded-full border border-red-500 px-2 py-2 text-sm text-red-500">
        <ClockIcon className="h-5" />
        <p>En attente</p>
      </div>
    );
  }

  return (
    <div className="flex h-fit w-fit items-center justify-center gap-1 rounded-full border border-red-500 px-2 py-2 text-sm text-red-500">
      <QuestionMarkCircleIcon className="h-5" />
      <p>En attente</p>
    </div>
  );
}
