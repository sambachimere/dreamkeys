import Account from "@/components/User/Account";
import { Tabs } from "@/components/UI/Tabs";
import { Notifications } from "@/components/User/Notifications";
import OwnerBaseLayout from "@/components/UI/OwnerBaseLayout";
import { ReactElement } from "react";
import { NextPageWithLayout } from "@/pages/_app";

const AccountPage: NextPageWithLayout = () => {
  const tabsData = [
    {
      label: "Notifications",
      content: <Notifications />,
    },
    {
      label: "Mon compte",
      content: <Account />,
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

AccountPage.getLayout = function getLayout(page: ReactElement) {
  return <OwnerBaseLayout>{page}</OwnerBaseLayout>;
};

export default AccountPage;
