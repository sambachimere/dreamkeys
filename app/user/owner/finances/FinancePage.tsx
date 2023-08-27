"use client";

import { Tabs } from "@/components/UI/Tabs";
import { UserSummaryFinances } from "../../../../components/UI/UserSummaryFinances";
import { UserReceivedTransfers } from "@/components/UI/UserReceivedTransfers";
import { UserLevies } from "../../../../components/UI/UserLevies";
import { Session } from "@supabase/supabase-js";

type Props = {
  session: Session | null;
};

export const FinancePage = ({ session }: Props) => {
  const tabsData = [
    {
      label: "Récapitulatif",
      content: <UserSummaryFinances user={session?.user} />,
    },
    {
      label: "Virements reçus",
      content: <UserReceivedTransfers user={session?.user} />,
    },
    {
      label: "Prélèvements",
      content: <UserLevies user={session?.user} />,
    },
  ];

  return (
    <>
      <div className="m-4">
        <div className="text-3xl mb-4">Mes finances</div>

        <div className="pt-4">
          <Tabs tabsData={tabsData} />
        </div>
      </div>
    </>
  );
};
