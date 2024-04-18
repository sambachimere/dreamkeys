import { ClientSideWrapper } from "@/components/utils/client-side-wrapper";
import { ApplicantInfosDetailsPage } from "./applicant-infos-details-page";

export default async function Page() {
  return (
    <ClientSideWrapper>
      <ApplicantInfosDetailsPage />
    </ClientSideWrapper>
  );
}
