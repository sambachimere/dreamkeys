import { InfosStatus } from "@/lib/properties/properties-utils";
import { CheckCircleIcon, ExclamationCircleIcon, ClockIcon, QuestionMarkCircleIcon } from "@heroicons/react/24/outline";

export type InfosStatusBadgeProps = {
  children?: React.ReactNode;
  infosStatus: InfosStatus;
};

export function AdminInfosStatusBadge({ children, infosStatus }: InfosStatusBadgeProps) {
  const { documents, medias } = infosStatus;

  if (documents && medias) {
    return (
      <div className="px-2 py-2 w-fit h-fit flex items-center justify-center gap-1 text-green-500 border border-green-500 rounded-full text-sm">
        <CheckCircleIcon className="h-5" />
        <p>Complet</p>
      </div>
    );
  }

  if (!documents) {
    return (
      <div className="px-2 py-2 w-fit h-fit flex items-center justify-center gap-1 text-red-500 border border-red-500 rounded-full text-sm">
        <ExclamationCircleIcon className="h-5" />
        <p>Incomplet</p>
      </div>
    );
  }

  if (!medias) {
    return (
      <div className="px-2 py-2 w-fit h-fit flex items-center justify-center gap-1 text-red-500 border border-red-500 rounded-full text-sm">
        <ClockIcon className="h-5" />
        <p>En attente</p>
      </div>
    );
  }

  return (
    <div className="px-2 py-2 w-fit h-fit flex items-center justify-center gap-1 text-red-500 border border-red-500 rounded-full text-sm">
      <QuestionMarkCircleIcon className="h-5" />
      <p>En attente</p>
    </div>
  );
}
