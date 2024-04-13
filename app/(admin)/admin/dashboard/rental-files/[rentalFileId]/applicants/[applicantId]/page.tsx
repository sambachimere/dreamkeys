import { ClientSideWrapper } from "@/components/utils/client-side-wrapper";
import { AdminApplicantInfosDetails } from "./admin-applicant-infos-details";

export default async function Page() {
  return (
    <ClientSideWrapper>
      <AdminApplicantInfosDetails />
    </ClientSideWrapper>
  );
}
