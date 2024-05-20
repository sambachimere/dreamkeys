import { ApplicationStatuses } from "@/types/database/application-statuses";

export type ApplicationStatusesCountMap = {
  [ApplicationStatuses.CANCELED]: number;
  [ApplicationStatuses.CONFIRMED]: number;
  [ApplicationStatuses.PENDING]: number;
  [ApplicationStatuses.REFUSED]: number;
  [ApplicationStatuses.VALIDATED]: number;
};
