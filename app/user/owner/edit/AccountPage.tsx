"use client";

import Account from "@/components/User/Account";
import { Tabs } from "@/components/UI/Tabs";
import { Notifications } from "@/components/User/Notifications";

export const AccountPage = ({ session }) => {
  const tabsData = [
    {
      label: "Notifications",
      content: <Notifications />,
    },
    {
      label: "Mon compte",
      content: <Account session={session} />,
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
