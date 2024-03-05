"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { classNames } from "@/lib/classNames";
import { updateUserProfileByUserId } from "@/services/client/profile-service";
import toast from "react-hot-toast";
import { useRouter } from "next/navigation";

export enum CreatePropertyRoutes {
  YOUR_PROPERTY = "/user/owner/properties/create/your-property",
  PROJECT = "/user/owner/properties/create/project",
  QUOTE = "/user/owner/properties/create/quote",
  MANDATE_SIGNATURE = "/user/owner/properties/create/mandate/signature",
  END = "/user/owner/properties/create/end",
}

export function CreatePropertyLayout({ children, profile }: { children: React.ReactNode; profile: any }) {
  const router = useRouter();
  const pathname = usePathname();

  // console.log("OnboardingLayout -> pathname", pathname);

  const isYourPropertyPage = pathname === CreatePropertyRoutes.YOUR_PROPERTY;
  const isProjectPage = pathname === CreatePropertyRoutes.PROJECT;
  const isQuotePage = pathname === CreatePropertyRoutes.QUOTE;
  const isMandateSignaturePage = pathname === CreatePropertyRoutes.MANDATE_SIGNATURE;
  const isEndPage = pathname === CreatePropertyRoutes.END;

  return (
    <section className="md:px-5">
      <div className="fixed flex w-full overflow-x-scroll border-b bg-white px-5 py-3 2xl:h-screen 2xl:w-fit 2xl:flex-col 2xl:px-0 2xl:pt-10">
        <div className="flex items-center justify-center gap-5 2xl:flex-col 2xl:items-start 2xl:gap-7">
          <Link href="/user/owner/properties/create/your-property" className="flex cursor-pointer items-center gap-4">
            <div
              className={classNames(
                "rounded-full px-[14px] py-[5px] text-lg text-white 2xl:text-xl",
                isYourPropertyPage || isEndPage ? "bg-greenDK" : "bg-grayDK",
              )}
            >
              1
            </div>
            <p className={classNames("text-lg 2xl:text-xl", isYourPropertyPage || isEndPage ? "text-greenDK" : "text-grayDK")}>
              Logement
            </p>
          </Link>
          <Link href="/user/owner/properties/create/project" className="flex cursor-pointer items-center gap-4">
            <div
              className={classNames(
                "rounded-full px-[14px] py-[5px] text-lg text-white 2xl:text-xl",
                isProjectPage || isEndPage ? "bg-greenDK" : "bg-grayDK",
              )}
            >
              2
            </div>
            <p className={classNames("text-lg 2xl:text-xl", isProjectPage || isEndPage ? "text-greenDK" : "text-grayDK")}>
              Projet
            </p>
          </Link>
          <Link href="/user/owner/properties/create/quote" className="flex cursor-pointer items-center gap-4">
            <div
              className={classNames(
                "rounded-full px-[14px] py-[5px] text-lg text-white 2xl:text-xl",
                isQuotePage || isEndPage ? "bg-greenDK" : "bg-grayDK",
              )}
            >
              3
            </div>
            <p className={classNames("text-lg 2xl:text-xl", isQuotePage || isEndPage ? "text-greenDK" : "text-grayDK")}>Devis</p>
          </Link>

          <Link href="/user/owner/properties/create/mandate/signature" className="flex cursor-pointer items-center gap-4">
            <div
              className={classNames(
                "rounded-full px-[14px] py-[5px] text-lg text-white 2xl:text-xl",
                isMandateSignaturePage || isEndPage ? "bg-greenDK" : "bg-grayDK",
              )}
            >
              4
            </div>
            <p
              className={classNames("text-lg 2xl:text-xl", isMandateSignaturePage || isEndPage ? "text-greenDK" : "text-grayDK")}
            >
              Mandat
            </p>
          </Link>
        </div>
      </div>
      {children}
    </section>
  );
}
