import { ApplicationWithAllRelations, getApplicationById, updateApplication } from "@/services/ApplicationService";
import { ApplicationStatuses } from "@/types/database/ApplicationStatuses";
import { SUPABASE_PUBLIC_STORAGE_URL } from "@/utils/supabase";
import { format } from "date-fns";
import type { NextPage } from "next";
import { useRouter } from "next/router";
import { useEffect, useState } from "react";

const ApplicationDetailsPage: NextPage = () => {
  const router = useRouter();
  const [application, setApplication] = useState<ApplicationWithAllRelations>();

  useEffect(() => {
    if (!router.query.applicationId) {
      return;
    }

    getCurrentApplicationDetails();
  }, [router.query.applicationId]);

  async function getCurrentApplicationDetails() {
    const application = await getApplicationById({ applicationId: Number(router.query.applicationId as string) });
    setApplication(application || undefined);
  }

  async function handleApplicationStatusChange(status: ApplicationStatuses) {
    if (!application) {
      // // console.log("No application found");
      return;
    }

    if ("properties" in application) {
      delete application.properties;
    }
    if ("tenant_files" in application) {
      delete application.tenant_files;
    }

    await updateApplication({ application: { ...application, status } });
    getCurrentApplicationDetails();
  }

  return application ? (
    <div className="p-4">
      <p>ApplicationDetailsPage {router.query.applicationId}</p>
      <hr className="my-4" />
      <p>Bien concernée :</p>
      <div className="p-4 border">
        <div className="my-2">
          <p>property_id: {application.properties.property_id}</p>
          <p>construction_year: {application.properties.construction_year}</p>
          <p>address: {application.properties.address}</p>
        </div>
        <div className="grid grid-cols-4 my-2">
          <p>price: {application.properties.price}</p>
          <p>surface: {application.properties.surface}</p>
          <p>floor_nb: {application.properties.floor_nb}</p>
          <p>floor_count: {application.properties.floor_count}</p>
          <p>has_cellar: {String(application.properties.has_cellar)}</p>
          <p>has_elevator: {String(application.properties.has_elevator)}</p>
          <p>has_garage: {String(application.properties.has_garage)}</p>
          <p>has_terrace: {String(application.properties.has_terrace)}</p>
        </div>
        <div className="flex space-x-2">
          {application.properties.property_medias.map((media) => (
            <img
              key={`media-${media["image_filepath"]}`}
              className="w-[15rem] aspect-square"
              src={`${SUPABASE_PUBLIC_STORAGE_URL}/properties/${media["image_filepath"]}`}
              alt={media["image_filepath"]}
            />
          ))}
        </div>
      </div>
      <hr className="my-4" />
      <p className="mb-2">
        Dossiers locataire de
        <span className="text-green-300 font-bold mx-2">
          {application.tenant_files.profiles.first_name} {application.tenant_files.profiles.last_name}
        </span>
        :
      </p>
      <div className="p-4 border">
        <div className="my-2">
          <p>rental_start_date : {format(new Date(application.tenant_files.rental_start_date), "yyyy-MM-dd")}</p>
          <p>rental_end_date : {format(new Date(application.tenant_files.rental_end_date), "yyyy-MM-dd")}</p>
          <p>prefered_move_in_timescope : {application.tenant_files.prefered_move_in_timescope}</p>
          <p>previous_city : {application.tenant_files.previous_city}</p>
          <p>previous_lessor_type : {application.tenant_files.previous_lessor_type}</p>
          <p>previous_lessor_fullname : {application.tenant_files.previous_lessor_fullname}</p>
          <p>previous_lessor_email : {application.tenant_files.previous_lessor_email}</p>
          <p>previous_lessor_phone_number : {application.tenant_files.previous_lessor_phone_number}</p>
        </div>

        <div>
          <p>tenants :</p>
          <div className="flex space-x-2 mt-2">
            {application.tenant_files.tenants.map((tenant) => (
              <div
                key={`tenant-file-${application.tenant_files.tenant_file_id}-tenant-${tenant.tenant_id}`}
                className="p-4 border"
              >
                <p>
                  {tenant.firstname} {tenant.lastname}
                </p>
                <p>salary : {tenant.salary}$/month</p>
                <p>
                  guarantors : (total amount : {tenant.guarantors.reduce((cumul, guarantor) => cumul + guarantor.salary, 0)}
                  $/month)
                </p>
                <div className="flex space-x-2 mt-2">
                  {tenant.guarantors.map((guarantor) => (
                    <div
                      key={`tenant-file-${application.tenant_files.tenant_file_id}-tenant-${tenant.tenant_id}-guarantor-${guarantor.guarantor_id}`}
                      className="border p-4"
                    >
                      <p>
                        {guarantor.firstname} {guarantor.lastname}
                      </p>
                      <p>salary : {guarantor.salary}$/month</p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        <footer className="flex justify-between items-center mt-4">
          <div>
            <p>status : {application.status}</p>
          </div>
          <div className="space-x-2">
            {application.status !== ApplicationStatuses.PENDING && (
              <button
                className="bg-yellow-600 text-white px-4 py-2 rounded-md"
                onClick={() => handleApplicationStatusChange(ApplicationStatuses.PENDING)}
              >
                Mettre le dossier en attente
              </button>
            )}
            <button
              className="bg-red-600 text-white px-4 py-2 rounded-md"
              onClick={() => handleApplicationStatusChange(ApplicationStatuses.REFUSED)}
            >
              Refuser le dossier
            </button>
            <button
              className="bg-green-600 text-white px-4 py-2 rounded-md"
              onClick={() => handleApplicationStatusChange(ApplicationStatuses.VALIDATED)}
            >
              Valider le dossier
            </button>
          </div>
        </footer>
      </div>
    </div>
  ) : (
    <div className="p-4">
      <p>ApplicationDetailsPage {router.query.applicationId}</p>
      <p>No Application found</p>
    </div>
  );
};

export default ApplicationDetailsPage;
