import type { NextPage } from "next";
import { ReactElement, use, useEffect, useState } from "react";
import { SVGTenant } from "@/public/SVGIcons";
import Link from "next/link";
import { ChevronRightIcon } from "@heroicons/react/24/outline";

import { AuthGuard } from "@/layouts/AuthGuard";
import { useTenantFilesStore } from "@/stores/TenantFilesStore";
import { useSession } from "@supabase/auth-helpers-react";
import { Tenants, getTenantsByTenantFileId } from "@/services/TenantService";
import { Guarantors, getGuarantorsByTenantFileId } from "@/services/GuarantorService";
import router from "next/router";
import TenantBaseLayout from "@/components/UI/TenantBaseLayout";
import { NextPageWithLayout } from "@/pages/_app";

const TenantHomePage: NextPageWithLayout = () => {
  const session = useSession();

  const [userTenantFiles, fetchUserTenantFiles] = useTenantFilesStore((state) => [
    state.userTenantFiles,
    state.fetchUserTenantFiles,
  ]);
  const [tenants, setTenants] = useState<Tenants["Row"][]>([]);
  const [guarantors, setGuarantors] = useState<Guarantors["Row"][]>([]);

  useEffect(() => {
    if (!session?.user?.id) {
      return;
    }

    fetchUserTenantFiles(session.user.id);
  }, [session?.user?.id]);

  useEffect(() => {
    console.log("tenant file: ", userTenantFiles[0]);

    if (!userTenantFiles[0]?.tenant_file_id) {
      return;
    }

    getTenants();
    getGuarantors();
  }, [userTenantFiles]);

  async function getTenants() {
    const tenants = await getTenantsByTenantFileId({ tenantFileId: userTenantFiles[0]?.tenant_file_id as number });

    let numberOfIncompleteFiles = 0;
    console.log("tenants", tenants);
    setTenants(tenants);
  }

  async function getGuarantors() {
    const guarantors = await getGuarantorsByTenantFileId({ tenantFileId: userTenantFiles[0]?.tenant_file_id as number });

    console.log("guarantors", guarantors);
    setGuarantors(guarantors);
  }

  return (
    <AuthGuard>
      <div className="sm:m-5 space-y-10">
        <h1 className="text-3xl sm:text-5xl font-semibold">Bonjour Joël !</h1>

        <div className="border-l-8 border-orange-600 rounded-md shadow-shadowDK mb-8 p-4">
          <h2 className="text-md">
            Vous n'avez pas de candidatures en cours. Pour débuter votre recherche,{" "}
            <Link href="/flats" className="text-orangeDK underline hover:no-underline">
              cliquez-ici !
            </Link>
          </h2>
        </div>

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
                <p>{userTenantFiles[0]?.rental_composition}</p>
              </div>
              <div className="flex flex-col">
                <h3 className="text-grayDK"> Emménagement souhaité</h3>
                <p>{userTenantFiles[0]?.prefered_move_in_timescope}</p>
              </div>
              <div className="flex flex-col">
                <h3 className="text-grayDK">Durée souhaitée</h3>
                <p>{userTenantFiles[0]?.prefered_rental_duration}</p>
              </div>
              <Link href="/user/tenant/applicants" className="flex items-center space-x-2 text-greenDK">
                <ChevronRightIcon className="h-6 w-6" aria-hidden="true" />
                <p className="underline hover:no-underline">Voir plus d'informations</p>
              </Link>
            </div>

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
                    <>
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
                            <p>{tenant.number_of_incomplete_documents} documents à compléter</p>
                          </div>
                          <div className="w-full">
                            <button
                              className="bg-orangeDK px-4 py-2 rounded-full text-white"
                              onClick={() =>
                                router.push({
                                  pathname: "/user/tenant/applicants/[applicantId]",
                                  query: { applicantId: tenant.tenant_id, guarantor: false },
                                })
                              }
                            >
                              Compléter
                            </button>
                          </div>
                        </li>
                      )}
                      {guarantors?.map(
                        (guarantor) =>
                          !guarantor.file_is_complete &&
                          guarantor.tenant_id === tenant.tenant_id && (
                            <li
                              key={guarantor.guarantor_id}
                              className="w-full flex items-center gap-4 p-4 text-sm border-b overflow-x-auto"
                            >
                              <p className="w-full">{guarantor.guarantor_type ? guarantor.guarantor_type : "/"}</p>
                              <p className="w-full">
                                {guarantor.firstname && guarantor.lastname ? guarantor.firstname + " " + guarantor.lastname : "/"}
                              </p>
                              <p className="w-full">
                                {guarantor.professional_situation ? guarantor.professional_situation : "/"}
                              </p>
                              <div className="w-full flex items-center justify-items-start space-x-3 text-orangeDK">
                                <p className="text-lg font-semibold">!</p>
                                <p>{guarantor.number_of_incomplete_documents} documents à compléter</p>
                              </div>
                              <div className="w-full">
                                <button
                                  className="bg-orangeDK px-4 py-2 rounded-full text-white"
                                  onClick={() =>
                                    router.push({
                                      pathname: "/user/tenant/applicants/[applicantId]",
                                      query: { applicantId: guarantor.guarantor_id, guarantor: true },
                                    })
                                  }
                                >
                                  Compléter
                                </button>
                              </div>
                            </li>
                          )
                      )}
                    </>
                  );
                })}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </AuthGuard>
  );
};

TenantHomePage.getLayout = function getLayout(page: ReactElement) {
  return <TenantBaseLayout>{page}</TenantBaseLayout>;
};

export default TenantHomePage;
