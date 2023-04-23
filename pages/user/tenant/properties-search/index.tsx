import { Applications, createApplication, deleteApplication, getApplicationsByUserId } from "@/services/ApplicationService";
import { Guarantors } from "@/services/GuarantorService";
import { Profiles } from "@/services/ProfileService";
import { Properties, getAllProperties } from "@/services/PropertiesService";
import { getTenantFilesByUserId } from "@/services/TenantFilesService";
import { TenantFiles } from "@/services/TenantFilesService";
import { Tenants } from "@/services/TenantService";
import { SUPABASE_PUBLIC_STORAGE_URL, supabase } from "@/utils/supabase";
import { useSession } from "@supabase/auth-helpers-react";
import type { NextPage } from "next";
import { useEffect, useState } from "react";

type TenantFileWithAllRelations = TenantFiles["Row"] & {
  tenants?: (Tenants["Row"] & {
    guarantors?: Guarantors["Row"][];
  })[];
};

const PropertiesSearchPage: NextPage = () => {
  const session = useSession();
  const [selectedTenantFile, setSelectedTenantFile] = useState<TenantFiles["Row"]>();
  const [tenantFiles, setTenantFiles] = useState<TenantFileWithAllRelations[]>([]);
  const [properties, setProperties] = useState<Properties["Row"][]>();
  const [applications, setApplications] = useState<Applications["Row"][]>([]);

  useEffect(() => {
    if (!session?.user?.id) {
      console.log("No user id");
      return;
    }

    _initialFetch();
  }, [session?.user?.id]);

  function _initialFetch() {
    if (!session?.user?.id) {
      console.log("No user id");
      return;
    }

    getTenantFiles();
    getProperties();
    getCurrentUserApplications();
  }

  async function getTenantFiles() {
    // const _tenantFiles = await getTenantFilesByUserId({ userId: session.user.id });
    const { data, error, status } = await supabase //
      .from("tenant_files")
      .select(`*, profiles(*), tenants(*, guarantors(*))`)
      .order("tenant_file_id", { ascending: true });

    if (error) {
      console.warn("error", error);
    }

    setTenantFiles(data as TenantFileWithAllRelations[]);
  }

  async function getProperties() {
    const _properties = await getAllProperties();
    setProperties(_properties);
  }

  async function getCurrentUserApplications() {
    const data = await getApplicationsByUserId({ userId: session.user.id });

    console.log("applications", data);

    setApplications(data as any);
  }

  async function applyToProperty(property: Properties["Row"]) {
    const data = await createApplication({ tenantFile: selectedTenantFile, property });

    if (data) {
      alert("Votre demande a bien été envoyée !");
    }

    _initialFetch();
  }

  async function deleteApplicationById(applicationId: Applications["Row"]["application_id"]) {
    await deleteApplication({ applicationId });
    _initialFetch();
  }

  return (
    <div className="p-4">
      <p>PropertiesSearchPage</p>

      <hr className="my-4" />

      <p>Candidatures en cours</p>
      <div className="flex flex-col p-4 space-y-2">
        {applications?.map((application) => (
          <div key={`application-${application.application_id}`} className="border p-4">
            <p>application_id : {application.application_id}</p>
            <p>property_id : {application.property_id}</p>
            <p>tenant_file_id : {application.tenant_file_id}</p>
            <p>is_validated : {String(application.status)}</p>
            <p>created_at : {application.created_at}</p>

            <button onClick={() => deleteApplicationById(application.application_id)}>Delete</button>
          </div>
        ))}
      </div>

      <hr className="my-4" />

      <p>
        Quelle dossiers souhaitez-vous soumettre ? [<span className="text-green-500">{selectedTenantFile?.tenant_file_id}</span>]
      </p>
      <div className="p-4 flex flex-col space-y-2">
        {tenantFiles?.map((tenantFile) => (
          <div
            key={`tenantFile-${tenantFile.tenant_file_id}`}
            className={
              "p-4 border cursor-pointer " + //
              (selectedTenantFile?.tenant_file_id === tenantFile?.tenant_file_id ? "border-2 border-green-600" : "")
            }
            onClick={() => setSelectedTenantFile(tenantFile)}
          >
            <p>tenant_file_id : {tenantFile.tenant_file_id}</p>
            <p>rental_start_date : {tenantFile.rental_start_date}</p>
            <p>rental_end_date : {tenantFile.rental_end_date}</p>

            <div>
              <p>tenants :</p>
              <div className="flex space-x-2">
                {tenantFile.tenants.map((tenant) => (
                  <div key={`tenant-file-${tenantFile.tenant_file_id}-tenant-${tenant.tenant_id}`} className="p-2 border">
                    <p>
                      {tenant.firstname} {tenant.lastname}
                    </p>
                    <p>salary : {tenant.salary}$/month</p>
                    <p>
                      guarantors : (total amount : {tenant.guarantors.reduce((cumul, guarantor) => cumul + guarantor.salary, 0)}
                      $/month)
                    </p>
                    <div className="flex space-x-2">
                      {tenant.guarantors.map((guarantor) => (
                        <div
                          key={`tenant-file-${tenantFile.tenant_file_id}-tenant-${tenant.tenant_id}-guarantor-${guarantor.guarantor_id}`}
                          className="border p-2"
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
          </div>
        ))}
      </div>

      <hr className="my-4" />

      <p>Liste des proprietes disponibles :</p>
      <div className="flex flex-col space-y-2 p-4">
        {properties?.map((property) => (
          <div key={`property-available-${property.property_id}`} className="flex flex-col space-y-2 p-4 border">
            <p>property_id : {property.property_id}</p>
            <p>address : {property.address}</p>
            <div className="flex space-x-2">
              {property.property_medias.map((media) => (
                <div key={`property-available-${property.property_id}-${property.owner_id}-media-${media["image_filepath"]}`}>
                  <img
                    className="w-[5rem] aspect-square"
                    src={`${SUPABASE_PUBLIC_STORAGE_URL}/properties/${media["image_filepath"]}`}
                    alt={property.address}
                  />
                </div>
              ))}
            </div>

            <button className="border border-green-700" onClick={() => applyToProperty(property)}>
              Soumettre le dossiers locataire [<span className="text-green-500">{selectedTenantFile?.tenant_file_id}</span>] pour
              cette propriete
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PropertiesSearchPage;
