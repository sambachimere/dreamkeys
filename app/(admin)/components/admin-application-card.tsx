import Link from "next/link";

import { ClockIcon, CheckCircleIcon, ExclamationCircleIcon } from "@heroicons/react/24/outline";

import { classNames } from "@/lib/classNames";
import { ApplicationStatuses } from "@/types/database/ApplicationStatuses";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/UI/table";
import { formatDate, calculateAge } from "@/lib/utils";
import { showApplicationToOwner } from "@/app/(admin)/supabase-admin";
import { revalidatePath } from "next/cache";

export function AdminApplicationCard({ application, params }) {
  console.log("AdminApplicationCard application", application);

  function displayTenantFileStatus() {
    if (application?.tenant_file_is_completed) {
      return (
        <div>
          <div className="flex gap-3 items-center">
            <p className="font-semibold">Statut du dossier locatif:</p>
            <div className="px-2 py-2 w-fit h-fit flex items-center justify-center gap-1 text-green-500 border border-green-500 rounded-full">
              <CheckCircleIcon className="h-6" />
              <p>Complet</p>
            </div>
          </div>
          <Link
            href={`/admin/dashboard/rental-files/${application?.tenant_file_id}/applicants`}
            className="px-4 py-2 border bg-greenDK text-white rounded-full hidden sm:block w-fit"
          >
            Voir le dossier
          </Link>
        </div>
      );
    } else {
      return (
        <div>
          <div className="flex gap-3 items-center">
            <p className="font-semibold">Statut du dossier locatif:</p>
            <div className="px-2 py-2 w-fit h-fit flex items-center justify-center gap-1 text-red-500 border border-red-500 rounded-full">
              <ExclamationCircleIcon className="h-6" />
              <p>Incomplet</p>
            </div>
          </div>
          <Link
            href={`/admin/dashboard/rental-files/${application?.tenant_file_id}/applicants`}
            className="px-4 py-2 border bg-greenDK text-white rounded-full hidden sm:block w-fit"
          >
            Voir le dossier
          </Link>
        </div>
      );
    }
  }

  function displayApplicationStatus(application) {
    if (application?.application_status === ApplicationStatuses.PENDING) {
      return (
        <div className="px-2 py-2 w-fit h-fit flex items-center justify-center gap-1 text-blue-500 border border-blue-500 rounded-full">
          <ClockIcon className="h-6" />
          <p>En attente</p>
        </div>
      );
    } else if (application?.application_status === ApplicationStatuses.VALIDATED) {
      return (
        <div className="px-2 py-2 w-fit h-fit flex items-center justify-center gap-1 text-greenDK border border-greenDK rounded-full">
          <CheckCircleIcon className="h-6" />
          <p>Acceptée</p>
        </div>
      );
    } else if (application?.application_status === ApplicationStatuses.REFUSED) {
      return (
        <div className="px-2 py-2 w-fit h-fit flex items-center justify-center gap-1 text-red-500 border border-red-500 rounded-full">
          <ExclamationCircleIcon className="h-6" />
          <p>Refusée</p>
        </div>
      );
    }
  }

  async function handleShowApplicationToOwner() {
    "use server";
    // console.log("handleDeleteApplication -> applicationId: ", application?.application_id);
    try {
      const _application = await showApplicationToOwner({
        applicationId: application?.application_id,
        updates: { show_to_owner: !application?.show_to_owner },
      });
      // console.log("handleShowApplicationToOwner -> application: ", _application);

      // revalidatePath("/admin/dashboard/applications");
      params.id
        ? revalidatePath(`/admin/dashboard/applications/${params.slug}/application/${params.id}`)
        : revalidatePath(`/admin/dashboard/applications/${params.slug}`);
    } catch (err) {
      console.error(err);
      throw new Error("Could not update application");
    }
  }

  function applicationButtonOrTextToDisplay() {
    switch (application?.application_status) {
      case ApplicationStatuses.PENDING:
        return application?.show_to_owner ? (
          <form action={handleShowApplicationToOwner}>
            <button type="submit" className="bg-red-500 px-5 py-3 text-white rounded-full w-full text-center text-lg">
              Cacher au propriétaire
            </button>
          </form>
        ) : (
          <form action={handleShowApplicationToOwner}>
            <button type="submit" className="bg-greenDK px-5 py-3 text-white rounded-full w-full text-center text-lg">
              Envoyer au propriétaire
            </button>
          </form>
        );
      case ApplicationStatuses.VALIDATED:
        return (
          <div>
            <p className="text-lg text-greenDK underline">Cette candidature a été acceptée.</p>
          </div>
        );
      case ApplicationStatuses.REFUSED:
        return (
          <div>
            <p className="text-lg text-red-500 underline">Cette candidature a été refusée.</p>
          </div>
        );
    }
  }

  return (
    <div className={classNames("border-t pt-4 flex flex-col gap-4")}>
      <div>
        <div
          className={classNames("rounded-md shadow-shadowDK [&>*]:p-5 mb-5 flex flex-col md:flex-row")}
          key={`${application?.application_id}-${application?.property_address}`}
        >
          <div className="border-b md:border-r w-full flex flex-col justify-between">
            <div className="flex flex-col gap-3">
              <h2 className="text-lg font-semibold text-greenDK">
                Candidature déposée le {formatDate(application?.application_created_at)}
              </h2>
            </div>

            <div className="mt-5">{displayTenantFileStatus()}</div>
          </div>

          <div className="border-b md:border-r w-full flex flex-col justify-between space-y-3">
            <div className="space-y-3">
              <p className="text-lg font-semibold">Statut de la candidature</p>
              {displayApplicationStatus(application)}
            </div>

            <div>
              <p className="text-lg font-medium">
                Date souhaitée d'emménagement:{" "}
                <span className="text-greenDK underline">{formatDate(application?.application_rental_start_date)}</span>
              </p>
            </div>

            {applicationButtonOrTextToDisplay()}
          </div>
        </div>
        <div className="flex gap-4 justify-between">
          <div className="shadow-shadowDK p-4 rounded-md flex flex-col gap-2 w-full">
            <p className="text-greenDK">Locataires</p>
            <Table className="border">
              <TableHeader>
                <TableRow className="bg-grayDK/10">
                  <TableHead>Nom</TableHead>
                  <TableHead>Âge</TableHead>
                  <TableHead>Revenu</TableHead>
                  <TableHead>Emploi</TableHead>
                  <TableHead>Depuis le</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {application?.tenants
                  .filter((tenant) => tenant !== null)
                  .map((tenant) => (
                    <TableRow key={tenant.firstname}>
                      <TableCell className="font-medium">{tenant.firstname}</TableCell>
                      <TableCell className="font-medium">{calculateAge(tenant.date_of_birth)}</TableCell>
                      <TableCell className="font-medium">{tenant.salary}€</TableCell>
                      <TableCell className="font-medium">{tenant.professional_situation}</TableCell>
                      <TableCell className="font-medium">{formatDate(tenant.job_start_date)}</TableCell>
                    </TableRow>
                  ))}
              </TableBody>
            </Table>
          </div>
          <div className="shadow-shadowDK p-4 rounded-md flex flex-col gap-2 w-full">
            <p className="text-greenDK">Garants</p>
            <Table className="border">
              <TableHeader>
                <TableRow className="bg-grayDK/10">
                  <TableHead>Nom</TableHead>
                  <TableHead>Âge</TableHead>
                  <TableHead>Revenu</TableHead>
                  <TableHead>Emploi</TableHead>
                  <TableHead>Depuis le</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {application?.guarantors
                  .filter((guarantor) => guarantor !== null)
                  .map((guarantor) => (
                    <TableRow key={guarantor.firstname}>
                      <TableCell className="font-medium">{guarantor.firstname}</TableCell>
                      <TableCell className="font-medium">{calculateAge(guarantor.date_of_birth)}</TableCell>
                      <TableCell className="font-medium">{guarantor.salary}€</TableCell>
                      <TableCell className="font-medium">{guarantor.professional_situation}</TableCell>
                      <TableCell className="font-medium">{formatDate(guarantor.job_start_date)}</TableCell>
                    </TableRow>
                  ))}
              </TableBody>
            </Table>
          </div>
        </div>
      </div>
    </div>
  );
}
