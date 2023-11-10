"use client";

import { Tabs } from "@/components/UI/Tabs";
import { BankDetailsAndSubscriptions } from "@/app/user/owner/edit/bank-details-and-subscriptions";
import { Notifications } from "@/app/user/owner/edit/notifications";
import { Account } from "@/app/user/owner/edit/account";

export const OwnerEditProfilePage = ({ session, profile, signedMandatesWithProperties }) => {
  const tabsData = [
    {
      label: "Rib et offres",
      content: (
        <BankDetailsAndSubscriptions
          session={session}
          profile={profile}
          signedMandatesWithProperties={signedMandatesWithProperties}
        />
      ),
    },
    {
      label: "Notifications",
      content: <Notifications session={session} profile={profile} />,
    },
    {
      label: "Mon compte",
      content: <Account session={session} profile={profile} />,
    },
  ];

  return (
    <>
      <div className="m-4">
        <div className="text-3xl mb-4">Préférences</div>

        <div className="pt-4">
          <Tabs tabsData={tabsData} />
        </div>
      </div>
    </>
  );
};
