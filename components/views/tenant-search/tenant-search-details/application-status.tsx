import { ApplicationWithAllRelations } from "@/services/client/application-service";
import { ApplicationStatuses } from "@/types/database/application-statuses";
import { useTranslation } from "react-i18next";
import { CheckBadgeIcon, CheckCircleIcon, ClockIcon, XCircleIcon } from "@heroicons/react/24/outline";

export type ApplicationStatusProps = {
  application: ApplicationWithAllRelations;
};
export function ApplicationStatus({ application }: ApplicationStatusProps) {
  const { t } = useTranslation();

  switch (application.status) {
    case ApplicationStatuses.CANCELED:
      return (
        <div className="flex w-full items-center justify-center gap-4 text-red-700">
          <XCircleIcon className="h-5 w-5" />
          <p>{t("_ApplicationStatuses_" + application.status)}</p>
        </div>
      );
    case ApplicationStatuses.CONFIRMED:
      return (
        <div className="flex w-full items-center justify-center gap-4 text-greenDK">
          <CheckBadgeIcon className="h-5 w-5" />
          <p>{t("_ApplicationStatuses_" + application.status)}</p>
        </div>
      );
    case ApplicationStatuses.VALIDATED:
      return (
        <div className="flex flex-col items-center justify-center gap-2">
          <div className="flex w-full items-center justify-center gap-4 text-greenDK">
            <CheckCircleIcon className="h-5 w-5" />
            <p>{t("_ApplicationStatuses_" + application.status)}</p>
          </div>
          <p className="text-center text-xs">En attente de signature par le locataire</p>
        </div>
      );
    case ApplicationStatuses.PENDING:
      return (
        <div className="flex w-full items-center justify-center gap-4 text-orangeDK">
          <ClockIcon className="h-5 w-5" />
          <p>{t("_ApplicationStatuses_" + application.status)}</p>
        </div>
      );
    case ApplicationStatuses.REFUSED:
      return (
        <div className="flex w-full items-center justify-center gap-4 text-red-700">
          <XCircleIcon className="h-5 w-5" />
          <p>{t("_ApplicationStatuses_" + application.status)}</p>
        </div>
      );
  }
}
