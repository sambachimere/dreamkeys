"use client";

import { Tabs } from "@/components/UI/Tabs";
import { OwnerSummaryFinances } from "./owner-summary-finances";
import { OwnerReceivedTransfers } from "@/app/user/owner/finances/owner-received-transfers";
import { OwnerLevies } from "./owner-levies";
import { Session } from "@supabase/supabase-js";

type Props = {
  session: Session | null;
  ownerGains: any[];
  ownerSpendings: any[];
};

export const FinancePage = ({ session, ownerGains, ownerSpendings }: Props) => {
  const tabsData = [
    {
      label: "Récapitulatif",
      content: <OwnerSummaryFinances user={session?.user} />,
    },
    {
      label: "Virements reçus",
      content: <OwnerReceivedTransfers user={session?.user} gains={ownerGains} />,
    },
    {
      label: "Prélèvements",
      content: <OwnerLevies user={session?.user} spendings={ownerSpendings} />,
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
