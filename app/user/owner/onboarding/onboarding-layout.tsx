"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { classNames } from "@/lib/classNames";
import { updateUserProfileByUserId } from "@/services/client/profile-service";
import toast from "react-hot-toast";
import { useRouter } from "next/navigation";

export enum OnboardingRoutes {
  YOUR_PROPERTY = "/user/owner/onboarding/your-property",
  CONTACT = "/user/owner/onboarding/contact",
  PROJECT = "/user/owner/onboarding/project",
  QUOTE = "/user/owner/onboarding/quote",
  MANDATE_NEXT_STEPS = "/user/owner/onboarding/mandate/next-steps",
  MANDATE_SIGNATURE = "/user/owner/onboarding/mandate/signature",
  END = "/user/owner/onboarding/end",
}

export function OnboardingLayout({ children, profile }: { children: React.ReactNode; profile: any }) {
  const router = useRouter();
  const pathname = usePathname();

  // console.log("OnboardingLayout -> pathname", pathname);

  async function redirectAndUpdateUserLastOnboardingPage(route) {
    try {
      await updateUserProfileByUserId({
        userId: profile.profile_id,
        updateParams: {
          ...profile,
          last_onboarding_page: route,
        },
      });
      toast.success("Vos informations ont bien été mises à jour");

      console.log();
      router.push(route);
    } catch (error) {
      console.error(error);
      toast.error(
        `Une erreur est survenue lors de la mise à jour de vos informations. Veuillez réessayer ou contacter nos équipes: +33 1 84 60 06 06.`
      );
    }
  }

  const isYourPropertyPage = pathname === OnboardingRoutes.YOUR_PROPERTY;
  const isContactPage = pathname === OnboardingRoutes.CONTACT;
  const isProjectPage = pathname === OnboardingRoutes.PROJECT;
  const isQuotePage = pathname === OnboardingRoutes.QUOTE;
  const isMandateNextStepsPage = pathname === OnboardingRoutes.MANDATE_NEXT_STEPS;
  const isMandateSignaturePage = pathname === OnboardingRoutes.MANDATE_SIGNATURE;
  const isEndPage = pathname === OnboardingRoutes.END;

  return (
    <section className="md:px-5">
      <div className="2xl:h-screen flex 2xl:flex-col px-5 2xl:px-0 py-3 2xl:pt-10 fixed w-full 2xl:w-fit bg-white border-b overflow-x-scroll">
        <div className="flex 2xl:flex-col gap-5 2xl:gap-7 items-center 2xl:items-start justify-center">
          <button
            onClick={() => redirectAndUpdateUserLastOnboardingPage(OnboardingRoutes.YOUR_PROPERTY)}
            className="flex items-center gap-4 cursor-pointer"
          >
            <div
              className={classNames(
                "px-[14px] py-[5px] text-white rounded-full text-lg 2xl:text-xl",
                isYourPropertyPage || isEndPage ? "bg-greenDK" : "bg-grayDK"
              )}
            >
              1
            </div>
            <p className={classNames("text-lg 2xl:text-xl", isYourPropertyPage || isEndPage ? "text-greenDK" : "text-grayDK")}>
              Logement
            </p>
          </button>
          <button
            onClick={() => redirectAndUpdateUserLastOnboardingPage(OnboardingRoutes.CONTACT)}
            className="flex items-center gap-4 cursor-pointer"
          >
            <div
              className={classNames(
                "px-[14px] py-[5px] text-white rounded-full text-lg 2xl:text-xl",
                isContactPage || isEndPage ? "bg-greenDK" : "bg-grayDK"
              )}
            >
              2
            </div>
            <p className={classNames("text-lg 2xl:text-xl", isContactPage || isEndPage ? "text-greenDK" : "text-grayDK")}>
              Contact
            </p>
          </button>
          <button
            onClick={() => redirectAndUpdateUserLastOnboardingPage(OnboardingRoutes.PROJECT)}
            className="flex items-center gap-4 cursor-pointer"
          >
            <div
              className={classNames(
                "px-[14px] py-[5px] text-white rounded-full text-lg 2xl:text-xl",
                isProjectPage || isEndPage ? "bg-greenDK" : "bg-grayDK"
              )}
            >
              3
            </div>
            <p className={classNames("text-lg 2xl:text-xl", isProjectPage || isEndPage ? "text-greenDK" : "text-grayDK")}>
              Projet
            </p>
          </button>
          <button
            onClick={() => redirectAndUpdateUserLastOnboardingPage(OnboardingRoutes.QUOTE)}
            className="flex items-center gap-4 cursor-pointer"
          >
            <div
              className={classNames(
                "px-[14px] py-[5px] text-white rounded-full text-lg 2xl:text-xl",
                isQuotePage || isEndPage ? "bg-greenDK" : "bg-grayDK"
              )}
            >
              4
            </div>
            <p className={classNames("text-lg 2xl:text-xl", isQuotePage || isEndPage ? "text-greenDK" : "text-grayDK")}>Devis</p>
          </button>

          <div>
            <button
              onClick={() => redirectAndUpdateUserLastOnboardingPage(OnboardingRoutes.MANDATE_NEXT_STEPS)}
              className="flex items-center gap-4 cursor-pointer"
            >
              <div
                className={classNames(
                  "px-[14px] py-[5px] text-white rounded-full text-lg 2xl:text-xl",
                  isMandateNextStepsPage || isMandateSignaturePage || isEndPage ? "bg-greenDK" : "bg-grayDK"
                )}
              >
                5
              </div>
              <p
                className={classNames(
                  "text-lg 2xl:text-xl",
                  isMandateNextStepsPage || isMandateSignaturePage || isEndPage ? "text-greenDK" : "text-grayDK"
                )}
              >
                Mandat
              </p>
            </button>

            {isMandateNextStepsPage || isMandateSignaturePage || isEndPage ? (
              <div className="hidden 2xl:flex items-start flex-col gap-1 text-sm ml-14">
                <button
                  onClick={() => redirectAndUpdateUserLastOnboardingPage(OnboardingRoutes.MANDATE_NEXT_STEPS)}
                  className={`${(isMandateNextStepsPage || isEndPage) && "text-greenDK"}`}
                >
                  Prochaines étapes
                </button>
                <button
                  onClick={() => redirectAndUpdateUserLastOnboardingPage(OnboardingRoutes.MANDATE_SIGNATURE)}
                  className={`${(isMandateSignaturePage || isEndPage) && "text-greenDK"}`}
                >
                  Signature du mandat
                </button>
              </div>
            ) : null}
          </div>
        </div>
      </div>
      {children}
    </section>
  );
}
