import type { NextPage } from "next";
import { useRouter } from "next/router";

const ApplicationDetailsPage: NextPage = () => {
  const router = useRouter();

  return (
    <div className="p-4">
      <p>ApplicationDetailsPage {router.query.applicationId}</p>
    </div>
  );
};

export default ApplicationDetailsPage;
