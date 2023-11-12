"use client";

import { useRouter } from "next/navigation";
import { SVGTenant } from "@/public/svg-icons";
import Link from "next/link";
import { ChevronRightIcon } from "@heroicons/react/24/outline";
import { classNames } from "@/lib/classNames";

export const TenantHomePage = ({ tenantFile, tenants, userProfile, applications }) => {
  const router = useRouter();

  return (
    <>
      <div className="sm:m-5 flex flex-col gap-10">
        <h1 className="text-3xl sm:text-5xl font-semibold">Bonjour {userProfile?.first_name}</h1>

        {applications?.length > 0 ? (
          <Link href="/user/tenant/applications">
            <p className="bg-greenDK px-5 py-3 text-white rounded-full w-fit text-center text-lg">Voir mes candidatures</p>
          </Link>
        ) : (
          <div className={classNames("border-l-8 rounded-md shadow-shadowDK mb-8 p-4 border-greenDK")}>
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
          <div className="flex items-center space-x-2 mb-5">
            <div className="w-10">
              <SVGTenant />
            </div>
            <h3 className="text-2xl font-semibold">Votre dossier locatif</h3>
          </div>

          <div className="flex flex-col sm:flex-row items-start gap-7">
            <div className="w-full sm:w-1/4 flex flex-col p-7 rounded-[8px] shadow-[0_10px_20px_#0066511a] space-y-5 text-md sm:text-lg">
              <div className="flex flex-col">
                <h3 className="text-grayDK">Composition de la location</h3>
                <p>{tenantFile?.rental_composition ? tenantFile?.rental_composition : "À compléter"}</p>
              </div>
              <div className="flex flex-col">
                <h3 className="text-grayDK"> Emménagement souhaité</h3>
                <p>{tenantFile?.prefered_move_in_timescope ? tenantFile?.prefered_move_in_timescope : "À compléter"}</p>
              </div>
              <div className="flex flex-col">
                <h3 className="text-grayDK">Durée souhaitée</h3>
                <p>{tenantFile?.prefered_rental_duration ? tenantFile?.prefered_rental_duration : "À compléter"}</p>
              </div>
              <Link href="/user/tenant/applicants" className="flex items-center space-x-2 text-greenDK">
                <ChevronRightIcon className="h-6 w-6" aria-hidden="true" />
                <p className="underline hover:no-underline">Voir plus d'informations</p>
              </Link>
            </div>

            {tenants?.length === 0 ? (
              <Link
                href="/user/tenant/applicants"
                className="bg-greenDK px-5 py-3 text-white rounded-full w-fit text-center text-lg"
              >
                Compléter votre dossier locatif
              </Link>
            ) : (
              <div className="w-full shadow-[0_10px_20px_#0066511a]">
                <div className="w-full flex items-center bg-grayDK/10 border-b border-grayDK font-semibold p-4 text-sm">
                  <p className="w-full">Type</p>
                  <p className="w-full">Nom</p>
                  <p className="w-full">Situation pro.</p>
                  <p className="w-full"></p>
                  <p className="w-full"></p>
                </div>

                <ul>
                  {tenants?.map((tenant) => {
                    return (
                      <div key={tenant.tenant_id}>
                        {!tenant.file_is_complete && (
                          <li
                            key={tenant.tenant_id}
                            className="w-full flex items-center gap-4 p-4 text-sm border-b overflow-x-auto"
                          >
                            <p className="w-full">{tenant.tenant_type ? tenant.tenant_type : "/"}</p>
                            <p className="w-full">
                              {tenant.firstname && tenant.lastname ? tenant.firstname + " " + tenant.lastname : "/"}
                            </p>
                            <p className="w-full">{tenant.professional_situation ? tenant.professional_situation : "/"}</p>
                            <div className="w-full flex items-center justify-items-start space-x-3 text-orangeDK">
                              <p className="text-lg font-semibold">!</p>
                              {/* <p>{tenant.number_of_incomplete_documents} documents à compléter</p> */}
                              <p>documents à compléter</p>
                            </div>
                            <div className="w-full">
                              <button
                                className="bg-orangeDK px-4 py-2 rounded-full text-white"
                                onClick={() => router.push(`/user/tenant/applicants/${tenant.tenant_id}?guarantor=false`)}
                              >
                                Compléter
                              </button>
                            </div>
                          </li>
                        )}
                        {tenant?.guarantors?.map(
                          (guarantor) =>
                            !guarantor.file_is_complete &&
                            guarantor.tenant_id === tenant.tenant_id && (
                              <li
                                key={guarantor.guarantor_id}
                                className="w-full flex items-center gap-4 p-4 text-sm border-b overflow-x-auto"
                              >
                                <p className="w-full">{guarantor.guarantor_type ? guarantor.guarantor_type : "/"}</p>
                                <p className="w-full">
                                  {guarantor.firstname && guarantor.lastname
                                    ? guarantor.firstname + " " + guarantor.lastname
                                    : "/"}
                                </p>
                                <p className="w-full">
                                  {guarantor.professional_situation ? guarantor.professional_situation : "/"}
                                </p>
                                <div className="w-full flex items-center justify-items-start space-x-3 text-orangeDK">
                                  <p className="text-lg font-semibold">!</p>
                                  {/* <p>{guarantor.number_of_incomplete_documents} documents à compléter</p> */}
                                  <p>documents à compléter</p>
                                </div>
                                <div className="w-full">
                                  <button
                                    className="bg-orangeDK px-4 py-2 rounded-full text-white"
                                    onClick={() =>
                                      router.push(`/user/tenant/applicants/${guarantor.guarantor_id}?guarantor=true`)
                                    }
                                  >
                                    Compléter
                                  </button>
                                </div>
                              </li>
                            )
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
        "border-l-8 rounded-md shadow-shadowDK mb-8 p-4",
        `${tenantFileIsComplete ? "border-greenDK" : "border-orangeDK"}`
      )}
    >
      {tenantFileIsComplete ? (
        <h2 className="text-md">
          Vous n'avez pas de candidatures en cours. Pour débuter votre recherche,{" "}
          <a href="/appartements" target="_blank" rel="noopener noreferrer" className="text-greenDK underline hover:no-underline">
            cliquez-ici !
          </a>
        </h2>
      ) : (
        <h2 className="text-md">
          Vous pourrez candidater après la validation de votre{" "}
          <Link href="/user/tenant/applicants" className="text-orangeDK underline hover:no-underline">
            dossier
          </Link>
        </h2>
      )}
    </div>
  );
}
