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
      <div className="2xl:h-screen flex 2xl:flex-col px-5 2xl:px-0 py-3 2xl:pt-10 fixed w-full 2xl:w-fit bg-white border-b overflow-x-scroll">
        <div className="flex 2xl:flex-col gap-5 2xl:gap-7 items-center 2xl:items-start justify-center">
          <Link href="/user/owner/properties/create/your-property" className="flex items-center gap-4 cursor-pointer">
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
          </Link>
          <Link href="/user/owner/properties/create/project" className="flex items-center gap-4 cursor-pointer">
            <div
              className={classNames(
                "px-[14px] py-[5px] text-white rounded-full text-lg 2xl:text-xl",
                isProjectPage || isEndPage ? "bg-greenDK" : "bg-grayDK"
              )}
            >
              2
            </div>
            <p className={classNames("text-lg 2xl:text-xl", isProjectPage || isEndPage ? "text-greenDK" : "text-grayDK")}>
              Projet
            </p>
          </Link>
          <Link href="/user/owner/properties/create/quote" className="flex items-center gap-4 cursor-pointer">
            <div
              className={classNames(
                "px-[14px] py-[5px] text-white rounded-full text-lg 2xl:text-xl",
                isQuotePage || isEndPage ? "bg-greenDK" : "bg-grayDK"
              )}
            >
              3
            </div>
            <p className={classNames("text-lg 2xl:text-xl", isQuotePage || isEndPage ? "text-greenDK" : "text-grayDK")}>Devis</p>
          </Link>

          <Link href="/user/owner/properties/create/mandate/signature" className="flex items-center gap-4 cursor-pointer">
            <div
              className={classNames(
                "px-[14px] py-[5px] text-white rounded-full text-lg 2xl:text-xl",
                isMandateSignaturePage || isEndPage ? "bg-greenDK" : "bg-grayDK"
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
