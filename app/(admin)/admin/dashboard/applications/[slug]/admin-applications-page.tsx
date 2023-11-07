// "use client";

import Link from "next/link";

import { TenantApplicationSteps } from "@/components/UI/TenantApplicationSteps";
import { classNames } from "@/lib/classNames";
import {
  ClockIcon,
  CheckCircleIcon,
  ExclamationCircleIcon,
  HomeIcon,
  MapPinIcon,
  CurrencyEuroIcon,
  ArrowsPointingOutIcon,
  CalendarIcon,
} from "@heroicons/react/24/outline";
import { ApplicationStatuses } from "@/types/database/ApplicationStatuses";
import { formatDate } from "@/lib/utils";
import { PropertyStates } from "@/types/database/OwnerOnboarding/PropertyStates";
import { AdminApplicationCard } from "./admin-application-card";

export function AdminApplicationsPage({ applications, propertyInformations }) {
  function displayTenantFileStatus(tenantFile) {
    if (tenantFile?.file_is_complete) {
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
            href={`/admin/dashboard/rental-files/${tenantFile.tenant_file_id}/applicants`}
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
            href={`/admin/dashboard/rental-files/${tenantFile.tenant_file_id}/applicants`}
            className="px-4 py-2 border bg-greenDK text-white rounded-full hidden sm:block w-fit"
          >
            Voir le dossier
          </Link>
        </div>
      );
    }
  }

  function displayApplicationStatus(application) {
    if (application?.status === ApplicationStatuses.PENDING) {
      return (
        <div className="px-2 py-2 w-fit h-fit flex items-center justify-center gap-1 text-blue-500 border border-blue-500 rounded-full">
          <ClockIcon className="h-6" />
          <p>En attente</p>
        </div>
      );
    } else if (application?.status === ApplicationStatuses.VALIDATED) {
      return (
        <div className="px-2 py-2 w-fit h-fit flex items-center justify-center gap-1 text-red-500 border border-red-500 rounded-full">
          <ExclamationCircleIcon className="h-6" />
          <p>Acceptée</p>
        </div>
      );
    } else if (application?.status === ApplicationStatuses.REFUSED) {
      return (
        <div className="px-2 py-2 w-fit h-fit flex items-center justify-center gap-1 text-red-500 border border-red-500 rounded-full">
          <ExclamationCircleIcon className="h-6" />
          <p>Refusée</p>
        </div>
      );
    }
  }

  return (
    <>
      <div className="sm:m-5 space-y-10">
        <header className="flex flex-col gap-4">
          <Link href="/admin/dashboard/applications" className="text-grayDK text-lg">
            ← Revenir aux propriétés avec candidatures
          </Link>
          <h2 className="text-4xl">Candidatures</h2>
          <div className="flex items-center gap-2 text-greenDK text-xl">
            <h3>{propertyInformations.address}</h3> - <h3>{propertyInformations.surface}m2</h3> -{" "}
            <h3>{propertyInformations.rent}€</h3>
          </div>
        </header>
        {/* <TenantApplicationSteps /> */}

        {applications?.length > 0 ? (
          applications.map((application) => (
            <AdminApplicationCard application={application} key={`${application.application_id}-${application.property_id}`} />
          ))
        ) : (
          <div className={classNames("border-l-8 rounded-md shadow-shadowDK mb-8 p-4 border-greenDK")}>
            <h2 className="text-md">Pas de candidatures.</h2>
          </div>
        )}
      </div>
    </>
  );
}
