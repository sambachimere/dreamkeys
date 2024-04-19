import { getSession } from "@/services/server/auth-service";
import { OwnerHomePage } from "./owner-home-page";
import {
  getOwnerAnnualBenefit,
  getOwnerCurrentMonthlyBenefit,
  getOwnerMonthlyProfitByDatetime,
} from "@/services/server/payments-service";
import { subMonths } from "date-fns";
import { getProfileByUserId } from "@/services/client/profile-service";

export default async function Page() {
  const session = await getSession();

  if (!session?.user?.id) {
    return { redirect: "/login" };
  }

  const userProfile = await getProfileByUserId({ userId: session.user.id });
  const ownerAnnualBenefit = await getOwnerAnnualBenefit({ ownerId: session.user.id });
  // console.log("ownerAnnualBenefit", ownerAnnualBenefit);
  const currentYear = new Date().getFullYear();
  // TODO check - this might be wrong
  const currentYearBenefit = (ownerAnnualBenefit as any[]).filter((result) => {
    const resultYear = new Date(result.year).getFullYear();
    return resultYear === currentYear;
  })[0];
  console.log("currentYearBenefit: ", currentYearBenefit);

  // TODO check - this might be wrong
  let currentMonthlyBenefit: any = await getOwnerCurrentMonthlyBenefit({ ownerId: session.user.id });
  currentMonthlyBenefit = currentMonthlyBenefit?.[0]?.monthly_benefit;
  // console.log("currentMonthlyBenefit", currentMonthlyBenefit);

  return (
    <OwnerHomePage
      session={session}
      userProfile={userProfile}
      currentMonthlyBenefit={currentMonthlyBenefit}
      currentYearBenefit={currentYearBenefit}
    />
  );
}

// 024be305-b385-44f7-9ff6-49f882cdd648
