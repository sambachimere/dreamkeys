import { ApplicationWithAllRelations, Applications, getApplicationsByOwnerId } from "@/services/ApplicationService";
import { PropertiesWithAllRelations, getUserPropertiesWithAllRelations } from "@/services/PropertiesService";
import { ApplicationStatuses } from "@/types/database/ApplicationStatuses";
import { SUPABASE_PUBLIC_STORAGE_URL } from "@/utils/supabase";
import { useSession } from "@supabase/auth-helpers-react";
import { format } from "date-fns";
import type { NextPage } from "next";
import Link from "next/link";
import { useRouter } from "next/router";
import { useEffect, useState } from "react";

const TenantSearchPage: NextPage = () => {
  const session = useSession();
  const router = useRouter();
  const [properties, setProperties] = useState<PropertiesWithAllRelations[]>([]);

  useEffect(() => {
    if (!session?.user?.id) {
      console.log("No user id");
      return;
    }

    getOwnerApplicationsByProperty();
  }, [session?.user?.id]);

  async function getOwnerApplicationsByProperty() {
    const data = await getUserPropertiesWithAllRelations({ userId: session.user.id });
    setProperties(data || []);
  }

  function getApplicationStatusLabel(status: ApplicationStatuses) {
    switch (status) {
      case ApplicationStatuses.PENDING:
        // return "En attente";
        return "Dossier reçu";
      case ApplicationStatuses.VALIDATED:
        return "Acceptée";
      case ApplicationStatuses.REFUSED:
        return "Refusée";
      default:
        return "";
    }
  }

  function getTenantTotalSalary(application: ApplicationWithAllRelations) {
    return new Intl.NumberFormat("fr-FR", { style: "currency", currency: "EUR" }).format(
      application.tenant_files.tenants.reduce((cumul, tenant) => cumul + tenant.salary, 0)
    );
  }

  function getGuarantCount(application: ApplicationWithAllRelations) {
    return application.tenant_files.tenants.reduce((cumul, tenant) => {
      const _guarantCount = tenant.guarantors.length;

      return cumul + _guarantCount;
    }, 0);
  }

  function getGuarantorTotalSalary(application: ApplicationWithAllRelations) {
    return new Intl.NumberFormat("fr-FR", { style: "currency", currency: "EUR" }).format(
      application.tenant_files.tenants.reduce((cumul, tenant) => {
        const _guarantSalaryCumul = tenant.guarantors.reduce((guarantorCumul, guarantor) => guarantorCumul + guarantor.salary, 0);

        return cumul + _guarantSalaryCumul;
      }, 0)
    );
  }

  return (
    <div className="flex flex-col p-4">
      <p>TenantSearchPage</p>

      <hr className="my-4" />

      <div className="flex flex-col space-y-2 p-4">
        {properties.map((property) => (
          <div key={`property-${property.property_id}`} className="border p-4">
            <p>property_id: {property.property_id}</p>
            <p>address: {property.address}</p>
            <div className="flex space-x-2">
              {property.property_medias.map((media) => (
                <img
                  className="w-[5rem] aspect-square"
                  key={`media-${media["image_filepath"]}`}
                  src={`${SUPABASE_PUBLIC_STORAGE_URL}/properties/${media["image_filepath"]}`}
                  alt={media["image_filepath"]}
                />
              ))}
            </div>

            <hr className="my-2" />

            <p>Candidatures</p>
            <div className="flex flex-col p-4">
              <div className="border grid grid-cols-[1fr_2fr_3fr_3fr_1fr_2fr_1fr_2fr_1fr_3fr] justify-items-center">
                <p className="w-full flex justify-center items-center text-center border">ID</p>
                <p className="w-full flex justify-center items-center text-center border">Nom du dossier</p>
                <p className="w-full flex justify-center items-center text-center border">Date de debut</p>
                <p className="w-full flex justify-center items-center text-center border">Date de fin</p>
                <p className="w-full flex justify-center items-center text-center border">Nombre de locataires</p>
                <p className="w-full flex justify-center items-center text-center border">Revenu total des locataires</p>
                <p className="w-full flex justify-center items-center text-center border">Nombre de garants</p>
                <p className="w-full flex justify-center items-center text-center border">Revenu total des garants</p>
                <p className="w-full flex justify-center items-center text-center border">Status</p>
                <p className="w-full flex justify-center items-center text-center border">Status</p>
              </div>
              <div className="border flex flex-col">
                {property.applications.length > 0 ? (
                  property.applications.map((application) => (
                    <div
                      key={`application-${application.application_id}`}
                      className="grid grid-cols-[1fr_2fr_3fr_3fr_1fr_2fr_1fr_2fr_1fr_3fr] gap-0 justify-items-center"
                    >
                      <div className="w-full flex justify-center items-center p-3 border overflow-hidden">
                        {application.application_id}
                      </div>
                      <div className="w-full flex justify-center items-center p-3 border overflow-hidden">
                        {application.tenant_files.profiles.first_name} {application.tenant_files.profiles.last_name}
                      </div>
                      <div className="w-full flex justify-center items-center p-3 border overflow-hidden">
                        {format(new Date(application.tenant_files.rental_start_date), "yyyy-MM-dd")}
                      </div>
                      <div className="w-full flex justify-center items-center p-3 border overflow-hidden">
                        {format(new Date(application.tenant_files.rental_end_date), "yyyy-MM-dd")}
                      </div>
                      <div className="w-full flex justify-center items-center p-3 border overflow-hidden">
                        {application.tenant_files.tenants.length}
                      </div>
                      <div className="w-full flex justify-center items-center p-3 border overflow-hidden">
                        {getTenantTotalSalary(application as ApplicationWithAllRelations)}
                      </div>
                      <div className="w-full flex justify-center items-center p-3 border overflow-hidden">
                        {getGuarantCount(application as ApplicationWithAllRelations)}
                      </div>
                      <div className="w-full flex justify-center items-center p-3 border overflow-hidden">
                        {getGuarantorTotalSalary(application as ApplicationWithAllRelations)}
                      </div>
                      <div className="w-full flex justify-center items-center p-3 border overflow-hidden">
                        {getApplicationStatusLabel(application.status as ApplicationStatuses)}
                      </div>
                      <div className="w-full flex justify-center items-center p-3 border overflow-hidden">
                        <Link href={`${router.asPath}/${application.application_id}`}>
                          <p>Consulter la candidature {"->"}</p>
                        </Link>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="flex justify-center p-2">Aucune candidature</div>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TenantSearchPage;
