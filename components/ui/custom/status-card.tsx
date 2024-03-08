import { DocumentStatus } from '@/lib/PropertiesDocumentsUtils';
import { classNames } from '@/lib/classNames';
import { MinusSmallIcon } from '@heroicons/react/20/solid';
import {
  CheckCircleIcon,
  ExclamationCircleIcon,
  ClockIcon,
  ExclamationTriangleIcon,
} from '@heroicons/react/24/outline';

export type StatusCardInput = {
  title: string;
  statuses: {
    label: string;
    status: DocumentStatus | null;
  }[];
};

export type StatusCardsProps = {
  children?: React.ReactNode;
  statuses: StatusCardInput[];
  isPendingValid?: boolean;
};
export function StatusCards({
  children,
  statuses,
  isPendingValid,
}: StatusCardsProps) {
  // console.log("StatusCards -> statuses", statuses);
  function isCurrentGroupValid(statusCardInput: StatusCardInput) {
    const isNotValid = statusCardInput.statuses.some((status) =>
      isPendingValid
        ? status.status === DocumentStatus.MISSING ||
          status.status === DocumentStatus.REJECTED ||
          status.status === null
        : status.status === DocumentStatus.MISSING ||
          status.status === DocumentStatus.REJECTED ||
          status.status === DocumentStatus.PENDING ||
          status.status === null,
    );

    return !isNotValid;
  }

  const _IconByDocumentStatus = ({
    documentStatus,
  }: {
    documentStatus: DocumentStatus;
  }) => {
    switch (documentStatus) {
      case DocumentStatus.APPROVED:
        return <CheckCircleIcon className="w-6 text-green-500" />;
      case DocumentStatus.MISSING:
        return <ExclamationCircleIcon className="w-6 text-red-500" />;
      case DocumentStatus.PENDING:
        return <ClockIcon className="w-6 text-yellow-500" />;
      case DocumentStatus.REJECTED:
        return <ExclamationTriangleIcon className="w-6 text-red-500" />;
      case null:
        return <MinusSmallIcon className="text-grayDK w-6" />;
    }
  };

  return statuses ? (
    <div
      className="gap-4 sm:grid"
      style={{
        gridTemplateColumns: `repeat(${statuses.length}, minmax(auto, 1fr))`,
      }}
    >
      {statuses.map((statusGroup) => (
        <div className="flex flex-col" key={`status-${statusGroup.title}`}>
          <div
            className={classNames(
              'flex justify-center rounded-md px-10 py-4',
              isCurrentGroupValid(statusGroup)
                ? 'bg-greenDK text-white'
                : 'bg-gray-200',
            )}
          >
            <h2>{statusGroup.title}</h2>
          </div>

          <div className="flex flex-col p-2">
            {/* temp-error-type-fix? */}
            {statusGroup.statuses.map((status: any) => (
              <div
                className="flex items-center gap-2"
                key={`${statusGroup.title}-${status.label}`}
              >
                <div className="min-w-6">
                  <_IconByDocumentStatus documentStatus={status.status} />
                </div>
                <p className="text-sm">{status.label}</p>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  ) : (
    <div className="">
      <p className="text-center">Aucun status</p>
    </div>
  );
}
