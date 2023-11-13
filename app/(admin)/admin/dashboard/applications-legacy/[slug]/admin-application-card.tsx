import Link from "next/link";

import { classNames } from "@/lib/classNames";
import {
  ClockIcon,
  CheckCircleIcon,
  ExclamationCircleIcon,
  HomeIcon,
  CurrencyEuroIcon,
  ArrowsPointingOutIcon,
} from "@heroicons/react/24/outline";
import { PropertyStates } from "@/types/database/OwnerOnboarding/PropertyStates";
import { ApplicationStatuses } from "@/types/database/ApplicationStatuses";
import { formatDate } from "@/lib/utils";
import { showApplicationToOwner } from "@/app/(admin)/supabase-admin";
import { revalidatePath } from "next/cache";

export function AdminApplicationCard({ application }) {
  // const { pending } = useFormStatus();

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
            href={`/admin/dashboard/rental-files/${application.tenant_file_id}/applicants`}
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
            href={`/admin/dashboard/rental-files/${application.tenant_file_id}/applicants`}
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
    // console.log("handleDeleteApplication -> applicationId: ", application.application_id);
    try {
      const _application = await showApplicationToOwner({
        applicationId: application.application_id,
        updates: { show_to_owner: !application.show_to_owner },
      });
      // console.log("handleShowApplicationToOwner -> application: ", _application);

      revalidatePath("/admin/dashboard/applications");
    } catch (err) {
      console.error(err);
      throw new Error("Could not update application");
    }
  }

  function applicationButtonOrTextToDisplay() {
    switch (application.application_status) {
      case ApplicationStatuses.PENDING:
        return application.show_to_owner ? (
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
    <div>
      <div
        className={classNames("rounded-md shadow-shadowDK mb-8 [&>*]:p-5 flex flex-col md:flex-row")}
        key={`${application.application_id}-${application.property_address}`}
      >
        <div className="border-b md:border-r w-full flex flex-col justify-between">
          <div className="flex flex-col gap-3">
            <h2 className="text-lg font-semibold text-greenDK">
              Candidature déposée le {formatDate(application.application_created_at)}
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
              <span className="text-greenDK underline">{formatDate(application.application_rental_start_date)}</span>
            </p>
          </div>

          {applicationButtonOrTextToDisplay()}
        </div>

        {/* <div className="flex flex-col gap-3 w-full">
          <p className="text-lg font-semibold">Informations sur le logement</p>
          <div className="flex flex-col gap-3">
            <div className="flex gap-2">
              <HomeIcon className="h-5 w-5 text-greenDK" />
              <p className="">
                {application.properties.number_of_rooms === "1" ? "Studio" : "T" + application.properties.number_of_rooms} ●{" "}
                {application.properties.furnished === PropertyStates.FURNISHED ? "Meublé" : "Non meublé"}
              </p>
            </div>

            <div className="flex gap-2">
              <CurrencyEuroIcon className="h-5 w-5 text-greenDK" />
              <div>
                <p className="text-greenDK">{application.properties.rent}€/mois</p>
                <p className="text-grayDK">Dont {application.properties.charges}€ de charges</p>
              </div>
            </div>
            <div className="flex gap-2">
              <ArrowsPointingOutIcon className="h-5 w-5 text-greenDK" />
              <p className="">{application.properties.surface}m2</p>
            </div>
          </div>
          {application.properties?.webpage_slug ? (
            <Link
              href={`/appartements/${application?.properties?.webpage_slug}`}
              className="border border-greenDK px-5 py-3 text-greenDK rounded-full w-full text-center text-lg"
            >
              Voir le logement
            </Link>
          ) : null}
        </div> */}
      </div>
    </div>
  );
}
