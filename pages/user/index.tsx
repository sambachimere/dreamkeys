import Account from "@/components/User/Account";
import { AuthGuard } from "@/layouts/AuthGuard";
import type { NextPage } from "next";

const AccountPage: NextPage = () => {
  return (
    <div className="">
      <AuthGuard>
        <Account />
      </AuthGuard>
    </div>
  );
};

export default AccountPage;
