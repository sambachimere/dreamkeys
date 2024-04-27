import { Applications } from "@/services/client/application-service";
import { ApplicationStatusesCountMap } from "@/types/core/applications/applications-statuses-count-map";
import { ApplicationStatuses } from "@/types/database/ApplicationStatuses";

export function getApplicationsStatusesCountMap(
  applications: Applications["Row"][],
): ApplicationStatusesCountMap {
  return applications.reduce(
    (cumul, currentApplication) => {
      if (!currentApplication.status) {
        return {
          ...cumul,
          [ApplicationStatuses.PENDING]: cumul[ApplicationStatuses.PENDING] + 1,
        };
      }

      return {
        ...cumul,
        [currentApplication.status]: cumul[currentApplication.status] + 1,
      };
    },
    {
      [ApplicationStatuses.CANCELED]: 0,
      [ApplicationStatuses.CONFIRMED]: 0,
      [ApplicationStatuses.PENDING]: 0,
      [ApplicationStatuses.REFUSED]: 0,
      [ApplicationStatuses.VALIDATED]: 0,
    },
  );
}
