"use client";

import { useRouter } from "next/navigation";
import { SVGTenant } from "@/components/ui/custom/svgs/svg-icons";
import Link from "next/link";
import { UserIcon, PlusCircleIcon } from "@heroicons/react/24/solid";
import { classNames } from "@/lib/classNames";
import { useTranslation } from "react-i18next";
import { TenantFiles } from "@/services/client/tenant-files-service";
import { Tenants } from "@/services/client/tenant-service";
import { Profiles } from "@/services/client/profile-service";
import { Applications } from "@/services/client/application-service";
import { Guarantors } from "@/services/client/guarantor-service";
import { CheckCircleIcon } from "@heroicons/react/24/outline";

export type TenantHomePageProps = {
  tenantFile: TenantFiles["Row"];
  tenants: (Tenants["Row"] & { guarantors: Guarantors["Row"][] })[];
  userProfile: Profiles["Row"];
  applications: Applications["Row"][];
};
export const TenantHomePage = ({ tenantFile, tenants, userProfile, applications }: TenantHomePageProps) => {
  const router = useRouter();
  const { t } = useTranslation();

  return (
    <>
      <div className="flex flex-col gap-10 p-5 text-blackDK lg:p-10">
        <h1 className="text-3xl font-semibold sm:text-5xl">
          Bonjour <span className="text-pinkDK">{userProfile?.first_name}</span>
        </h1>

        {applications?.length > 0 ? (
          <Link href="/user/tenant/applications" className="w-fit">
            <p className="w-fit rounded-full bg-pinkDK px-5 py-3 text-center text-lg text-white">
              Voir mes candidatures
            </p>
          </Link>
        ) : (
          <div className={classNames("mb-8 rounded-md border-l-8 border-greenDK p-4 shadow-shadowDK")}>
            <h2 className="text-md">
              Vous n'avez pas de candidatures en cours. Pour débuter votre recherche,{" "}
              <a
                href="/appartements"
                target="_blank"
                rel="noopener noreferrer"
                className="text-greenDK underline hover:no-underline"
              >
                cliquez-ici !
              </a>
            </h2>
          </div>
        )}

        <div>
          <div className="mb-5 flex items-center space-x-2">
            <div className="w-10">
              <UserIcon />
            </div>
            <h3 className="text-2xl font-semibold">Votre dossier locatif</h3>
          </div>

          <div className="flex flex-col items-start gap-7 md:flex-row">
            <div className="text-md flex w-full flex-col space-y-5 rounded-[22px] border-[2px] border-[#E1E1E1] p-7 sm:text-lg md:w-2/4 xl:w-1/4">
              <div className="flex flex-col">
                <h3 className="font-semibold">Composition de la location</h3>
                <p>
                  {tenantFile?.rental_composition
                    ? t("_RentalCompositions_" + tenantFile?.rental_composition)
                    : "À compléter"}
                </p>
              </div>
              <div className="flex flex-col">
                <h3 className="font-semibold"> Emménagement souhaité</h3>
                <p>
                  {tenantFile?.prefered_move_in_timescope
                    ? t("_PreferedMoveInTimescopes_" + tenantFile?.prefered_move_in_timescope)
                    : "À compléter"}
                </p>
              </div>
              <div className="flex flex-col">
                <h3 className="font-semibold">Durée souhaitée</h3>
                <p>
                  {tenantFile?.prefered_rental_duration
                    ? t("_PreferedRentalDurations_" + tenantFile?.prefered_rental_duration)
                    : "À compléter"}
                </p>
              </div>
              <Link
                href="/user/tenant/applicants"
                className="mx-auto flex w-fit items-center justify-between gap-2 rounded-full bg-[#EFEFF2] px-4 py-2 font-semibold text-blackDK"
              >
                <span>Détails</span>
                <PlusCircleIcon className="w-6 text-pinkDK" />
              </Link>
            </div>

            {tenants?.length === 0 ? (
              <Link
                href="/user/tenant/applicants"
                className="w-fit rounded-full bg-greenDK px-5 py-3 text-center text-lg text-white"
              >
                Compléter votre dossier locatif
              </Link>
            ) : (
              <div className="w-full rounded-[22px] border-[2px] border-[#E1E1E1]">
                <div className="flex w-full items-center bg-grayDK/10 p-4 text-sm font-semibold">
                  <p className="w-full">Type</p>
                  <p className="w-full">Nom</p>
                  <p className="w-full text-nowrap">Situation pro.</p>
                  <p className="w-full"></p>
                  <p className="w-full"></p>
                </div>

                <ul>
                  {tenants?.map((tenant) => {
                    return (
                      <div key={tenant.tenant_id}>
                        {
                          <li
                            key={tenant.tenant_id}
                            className="flex w-full items-center gap-4 overflow-x-auto border-b p-4 text-sm"
                          >
                            <p className="w-full">
                              {tenant.tenant_type ? t("_TenantTypes_" + tenant.tenant_type) : "/"}
                            </p>
                            <p className="w-full">
                              {tenant.firstname && tenant.lastname ? tenant.firstname + " " + tenant.lastname : "/"}
                            </p>
                            <p className="w-full">
                              {tenant.professional_situation
                                ? t("_ProfessionalSituations_" + tenant.professional_situation)
                                : "/"}
                            </p>
                            {!tenant.file_is_complete ? (
                              <>
                                <div className="flex w-full items-center justify-items-start space-x-3 text-pinkDK">
                                  <p className="text-lg font-semibold">!</p>
                                  {/* <p>{tenant.number_of_incomplete_documents} documents à compléter</p> */}
                                  <p>documents à compléter</p>
                                </div>
                                <div className="w-full">
                                  <button
                                    className="rounded-full bg-pinkDK px-4 py-2 text-white"
                                    onClick={() =>
                                      router.push(`/user/tenant/applicants/${tenant.tenant_id}?guarantor=false`)
                                    }
                                  >
                                    Compléter
                                  </button>
                                </div>
                              </>
                            ) : (
                              <>
                                <div className="flex w-full items-center justify-items-start space-x-3 text-greenDK">
                                  <p className="text-lg font-semibold">
                                    <CheckCircleIcon className="w-5" />
                                  </p>
                                  {/* <p>{guarantor.number_of_incomplete_documents} documents à compléter</p> */}
                                  <p>documents complet</p>
                                </div>
                                <div className="w-full">
                                  <button
                                    className="rounded-full bg-pinkDK px-4 py-2 text-white"
                                    onClick={() =>
                                      router.push(`/user/tenant/applicants/${tenant.tenant_id}?guarantor=false`)
                                    }
                                  >
                                    Modifier
                                  </button>
                                </div>
                              </>
                            )}
                          </li>
                        }

                        {tenant?.guarantors?.map(
                          (guarantor) =>
                            guarantor.file_is_complete &&
                            guarantor.tenant_id === tenant.tenant_id && (
                              <li
                                key={guarantor.guarantor_id}
                                className="flex w-full items-center gap-4 overflow-x-auto border-b p-4 text-sm"
                              >
                                <p className="w-full">
                                  {guarantor.guarantor_type ? t("_GuarantorTypes_" + guarantor.guarantor_type) : "/"}
                                </p>
                                <p className="w-full">
                                  {guarantor.firstname && guarantor.lastname
                                    ? guarantor.firstname + " " + guarantor.lastname
                                    : "/"}
                                </p>
                                <p className="w-full">
                                  {guarantor.professional_situation ? guarantor.professional_situation : "/"}
                                </p>
                                {!guarantor.file_is_complete ? (
                                  <>
                                    <div className="flex w-full items-center justify-items-start space-x-3 text-pinkDK">
                                      <p className="text-lg font-semibold">!</p>
                                      {/* <p>{guarantor.number_of_incomplete_documents} documents à compléter</p> */}
                                      <p>documents à compléter</p>
                                    </div>
                                    <div className="w-full">
                                      <button
                                        className="rounded-full bg-pinkDK px-4 py-2 text-white"
                                        onClick={() =>
                                          router.push(
                                            `/user/tenant/applicants/${guarantor.guarantor_id}?guarantor=true`,
                                          )
                                        }
                                      >
                                        Compléter
                                      </button>
                                    </div>
                                  </>
                                ) : (
                                  <>
                                    <div className="flex w-full items-center justify-items-start space-x-3 text-greenDK">
                                      <p className="text-lg font-semibold">
                                        <CheckCircleIcon className="w-5" />
                                      </p>
                                      {/* <p>{guarantor.number_of_incomplete_documents} documents à compléter</p> */}
                                      <p>documents complet</p>
                                    </div>
                                    <div className="w-full">
                                      <button
                                        className="rounded-full bg-pinkDK px-4 py-2 text-white"
                                        onClick={() =>
                                          router.push(
                                            `/user/tenant/applicants/${guarantor.guarantor_id}?guarantor=true`,
                                          )
                                        }
                                      >
                                        Modifier
                                      </button>
                                    </div>
                                  </>
                                )}
                              </li>
                            ),
                        )}
                      </div>
                    );
                  })}
                </ul>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
};

export function ConditionnalApplicationTextLegacy({ tenantFileIsComplete }) {
  return (
    <div
      className={classNames(
        "mb-8 rounded-md border-l-8 p-4 shadow-shadowDK",
        `${tenantFileIsComplete ? "border-greenDK" : "border-pinkDK"}`,
      )}
    >
      {tenantFileIsComplete ? (
        <h2 className="text-md">
          Vous n'avez pas de candidatures en cours. Pour débuter votre recherche,{" "}
          <a
            href="/appartements"
            target="_blank"
            rel="noopener noreferrer"
            className="text-greenDK underline hover:no-underline"
          >
            cliquez-ici !
          </a>
        </h2>
      ) : (
        <h2 className="text-md">
          Vous pourrez candidater après la validation de votre{" "}
          <Link href="/user/tenant/applicants" className="text-pinkDK underline hover:no-underline">
            dossier
          </Link>
        </h2>
      )}
    </div>
  );
}
