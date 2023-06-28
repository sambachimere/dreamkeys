import { useSession } from "@supabase/auth-helpers-react";

import { AuthGuard } from "@/layouts/AuthGuard";
import { Tabs } from "@/components/UI/Tabs";
import { UserSummaryFinances } from "../../../../components/UI/UserSummaryFinances";
import { UserReceivedTransfers } from "@/components/UI/UserReceivedTransfers";
import { UserLevies } from "../../../../components/UI/UserLevies";
import OwnerBaseLayout from "@/components/UI/OwnerBaseLayout";
import { ReactElement } from "react";
import { NextPageWithLayout } from "@/pages/_app";

type Props = {};

const PaymentsPage: NextPageWithLayout = ({}: Props) => {
  const session = useSession();

  const tabsData = [
    {
      label: "Récapitulatif",
      content: <UserSummaryFinances session={session} />,
    },
    {
      label: "Virements reçus",
      content: <UserReceivedTransfers session={session} />,
    },
    {
      label: "Prélèvements",
      content: <UserLevies session={session} />,
    },
  ];

  return (
    <AuthGuard>
      <div className="m-4">
        <div className="text-3xl mb-4">Mes finances</div>

        <div className="pt-4">
          <Tabs tabsData={tabsData} />
        </div>
      </div>
    </AuthGuard>
  );
};

PaymentsPage.getLayout = function getLayout(page: ReactElement) {
  return <OwnerBaseLayout>{page}</OwnerBaseLayout>;
};

export default PaymentsPage;
