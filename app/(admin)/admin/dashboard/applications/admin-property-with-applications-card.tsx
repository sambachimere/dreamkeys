"use client";

import Link from "next/link";
import Image from "next/image";
import { useCallback, useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";

import { HomeIcon, CurrencyEuroIcon, ArrowsPointingOutIcon } from "@heroicons/react/24/outline";
import { ClockIcon, CheckCircleIcon } from "@heroicons/react/24/outline";

import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { toast } from "@/components/ui/use-toast";

import { PropertyStates } from "@/types/database/owner-onboarding/property-states";
import { ApplicationStatuses } from "@/types/database/application-statuses";

import { formatDateFromDbToInput } from "@/lib/utils";
import {
  Properties,
  PropertiesWithAllRelations,
  getPublicPropertyPhotosFromStorage,
} from "@/services/client/properties-service";

import DreamKeysLogo from "@/public/logos/logo.png";
import FacebookLogo from "@/public/logos/facebook.png";
import AVendreALouer from "@/public/logos/a-vendre-a-louer-logo.png";
import { LeBonCoin, LogicImmo, SeLoger } from "@/components/ui/custom/svgs/svg-icons";
import { Tenants } from "@/services/client/tenant-service";
import { TenantFilesWithAllRelations } from "@/services/client/tenant-files-service";

export type PropertyCardProps = {
  property: PropertiesWithAllRelations;
};
export function AdminPropertyWithApplicationsCard({ property }: PropertyCardProps) {
  const router = useRouter();
  const [publicationDate, setPublicationDate] = useState(property.publication_date);
  const [propertyPhotoUrl, setPropertyPhotosUrl] = useState("");

  useEffect(() => {
    initPropertyCardPhoto();
  }, [property]);

  async function initPropertyCardPhoto() {
    const _propertyPhotosUrls = await getPublicPropertyPhotosFromStorage(property.property_id);
    const _firstImageUrl = _propertyPhotosUrls?.[0]?.url;

    setPropertyPhotosUrl(_firstImageUrl);
  }

  function textApplicationStatusColumn(status) {
    if (status === ApplicationStatuses.PENDING) {
      return <p className="text-blue-500">En attente</p>;
    } else if (status === ApplicationStatuses.VALIDATED) {
      return <p className="text-greenDK">Validée</p>;
    } else if (status === ApplicationStatuses.REFUSED) {
      return <p className="text-orangeDK">Refusée</p>;
    }
  }

  async function updateProperty() {
    try {
      const _trimmedProperty: Properties["Update"] = {
        property_id: property.property_id,
        publication_date: publicationDate,
      };

      const res = await fetch("/api/admin/update-property", {
        method: "POST",
        headers: new Headers({ "Content-Type": "application/json" }),
        credentials: "same-origin",
        body: JSON.stringify({
          property: _trimmedProperty,
        }),
      });

      if (!res.ok) {
        throw Error(res.statusText);
      }

      const { updatedProperty } = await res.json();

      router.refresh();

      toast({
        title: "Date de publication mise à jour",
        description: "La date de publication a été mise à jour avec succès",
      });
    } catch (error) {
      return alert((error as Error)?.message);
    }
  }

  const [pendingCount, refusedCount, validatedCount] = useMemo(() => {
    const statusCountsMap = property.applications.reduce(
      (cumul, application) => {
        const _counts = {
          ...cumul,
        };

        if (application.status === ApplicationStatuses.PENDING) {
          _counts.pendingCount++;
        } else if (application.status === ApplicationStatuses.REFUSED) {
          _counts.refusedCount++;
        } else if (application.status === ApplicationStatuses.VALIDATED) {
          _counts.validatedCount++;
        }

        return _counts;
      },
      {
        pendingCount: 0,
        refusedCount: 0,
        validatedCount: 0,
      },
    );

    return [statusCountsMap.pendingCount, statusCountsMap.refusedCount, statusCountsMap.validatedCount];
  }, []);

  const _RenderCountsStatus = useCallback(() => {
    if (pendingCount > 0) {
      return (
        <div className="flex h-fit w-fit items-center justify-center gap-1 rounded-full border border-blue-500 px-2 py-2 text-blue-500">
          <ClockIcon className="h-6" />
          <p>
            {pendingCount} candidature{pendingCount > 1 ? "s" : ""} en attente
          </p>
        </div>
      );
    } else if (pendingCount === 0 && validatedCount === 1) {
      return (
        <div>
          <div className="flex h-fit w-fit items-center justify-center gap-1 rounded-full border border-greenDK px-2 py-2 text-greenDK">
            <CheckCircleIcon className="h-6" />
            <p>Une candidature a été acceptée</p>
          </div>
          {refusedCount > 0 ? (
            <p className="text-orangeDK">
              {refusedCount} {refusedCount > 1 ? "candidatures ont été refusées" : "candidature a été refusée"}
            </p>
          ) : null}
        </div>
      );
    } else {
      return (
        <div>
          <div className="flex h-fit w-fit items-center justify-center gap-1 rounded-full border border-orangeDK px-4 py-2 text-orangeDK">
            <p>Aucune candidature</p>
          </div>
        </div>
      );
    }
  }, [pendingCount, refusedCount, validatedCount]);

  function getTenantFileGuarantorCount(tenantFile: TenantFilesWithAllRelations) {
    return tenantFile.tenants.reduce((cumul, currentTenant) => {
      return cumul + currentTenant.guarantors.length;
    }, 0);
  }

  function getTenantsTotalSalaries(tenants: Tenants["Row"][]) {
    return tenants.reduce((cumul, currentTenant) => {
      return cumul + currentTenant.salary;
    }, 0);
  }

  function getTenantFilesTotalGuarantorsSalaries(tenantFile: TenantFilesWithAllRelations) {
    return tenantFile.tenants.reduce((cumul, currentTenant) => {
      return (
        cumul +
        currentTenant.guarantors.reduce((cumul, currentGuarantor) => {
          return cumul + currentGuarantor.salary;
        }, 0)
      );
    }, 0);
  }

  // const hasApplications = property.applications_summaries[0].application_id !== null;
  const hasApplications = property.applications.length > 0;

  return (
    <div className="overflow-hidden rounded-lg bg-white shadow-shadowDK">
      <div className="flex flex-col border-b sm:flex-row [&>*]:p-4">
        <div className="flex w-full flex-col justify-between gap-4">
          <div className="gap-4 sm:flex">
            <div className="flex aspect-[4/3] h-full min-w-60 overflow-hidden border sm:w-64">
              {propertyPhotoUrl && (
                <img
                  src={propertyPhotoUrl}
                  className="h-full w-full object-cover"
                  alt={`Property ${property.address} image`}
                />
              )}
            </div>

            <div className="flex flex-col gap-3 ">
              <p className="text-xl font-semibold text-greenDK">{property.address}</p>
              <div className="flex flex-col text-sm">
                <p>
                  ID / Reference :{" "}
                  <span className="font-semibold">
                    {property.property_id} / {property.reference}
                  </span>
                </p>
                <p>
                  propriétaire :{" "}
                  <span className="font-semibold">
                    {property.profiles.first_name} {property.profiles.last_name}
                  </span>
                </p>
              </div>

              <div className="flex flex-col gap-3">
                <div className="flex gap-2">
                  <HomeIcon className="h-5 w-5 text-greenDK" />
                  <p className="">
                    {property.number_of_rooms === "1" ? "Studio" : "T" + property.number_of_rooms} ●{" "}
                    {property.furnished === PropertyStates.FURNISHED ? "Meublé" : "Non meublé"}
                  </p>
                </div>

                <div className="flex gap-2">
                  <CurrencyEuroIcon className="h-5 w-5 text-greenDK" />
                  <div>
                    <p className="text-greenDK">{property.rent}€/mois</p>
                    <p className="text-grayDK">Dont {property.charges}€ de charges</p>
                  </div>
                </div>
                <div className="flex gap-2">
                  <ArrowsPointingOutIcon className="h-5 w-5 text-greenDK" />
                  <p className="">{property.surface}m2</p>
                </div>
              </div>

              <a
                href={`/appartements/${property?.webpage_slug}`}
                target="_blank"
                rel="noreferrer noopener"
                className="w-52 rounded-full border border-greenDK px-5 py-2 text-center text-greenDK"
              >
                Voir le logement
              </a>
            </div>
          </div>
        </div>

        {/* TODO ? */}
        {/* <div className="flex flex-col gap-5 border-lightGrayDK sm:w-1/2 sm:border-l-2">
          <p className="text-center text-lg font-semibold">
            Publié le{" "}
            <input
              type="date"
              value={formatDateFromDbToInput(publicationDate)}
              onChange={(e) => setPublicationDate(e.target.value)}
              className="rounded-full border border-greenDK px-5 py-2 text-center text-greenDK"
            />{" "}
            sur
          </p>

          <div className="flex h-full items-center justify-center">
            <div className="grid grid-cols-2 items-center justify-center gap-3">
              <div className="mx-auto w-32">
                <Image src={DreamKeysLogo} alt="Logo DreamKeys" />
              </div>
              <div className="mx-auto w-24">
                <LeBonCoin />
              </div>
              <div className="mx-auto w-16">
                <LogicImmo />
              </div>
              <div className="mx-auto w-24">
                <SeLoger />
              </div>
              <div className="mx-auto w-20">
                <Image src={AVendreALouer} alt="Logo DreamKeys" />
              </div>
              <div className="mx-auto w-24">
                <Image src={FacebookLogo} alt="Logo DreamKeys" />
              </div>
            </div>
          </div>
          <button onClick={updateProperty} className="w-full rounded-full bg-greenDK px-4 py-2 text-center text-white">
            {property?.publication_date ? "Modifier la date de publication" : "Enregistrer la date de publication"}
          </button>
        </div> */}

        <div className="flex flex-col justify-between border-lightGrayDK sm:w-1/2 sm:border-l-2">
          <div className="space-y-2">
            <p className="text-lg font-semibold">Statut</p>
            {/* {displayApplicationsStatus(property.pending_count, property.refused_count, property.validated_count)} */}
            <_RenderCountsStatus />
          </div>

          {hasApplications ? (
            <Link
              href={`/admin/dashboard/applications/${property?.webpage_slug}`}
              className="w-full rounded-full bg-greenDK px-4 py-2 text-center text-white"
            >
              Voir toutes les candidatures
            </Link>
          ) : null}
        </div>
      </div>

      <div className="space-y-4 p-4">
        {/* TODO: delete if not needed anymore */}
        {/* <div className="flex items-center gap-3">
          <h2 className="text-xl">Cycle de location</h2>
          <Select defaultValue="juin-2023">
            <SelectTrigger className="w-[180px] text-xl text-greenDK">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectGroup>
                <SelectItem value="juin-2023">Juin 2023</SelectItem>
              </SelectGroup>
            </SelectContent>
          </Select>
        </div> */}
        {hasApplications ? (
          <Table className="border">
            <TableHeader>
              <TableRow className="bg-grayDK/10">
                <TableHead>Nom du dossier</TableHead>
                <TableHead>Locataires</TableHead>
                <TableHead>Revenus locataires</TableHead>
                <TableHead>Garants</TableHead>
                <TableHead>Revenus garants</TableHead>
                <TableHead>Statut</TableHead>
                <TableHead></TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {property?.applications?.map((application, i) => (
                <TableRow key={`application_summary-${application?.name}-${i}`}>
                  <TableCell className="font-medium">{application?.name}</TableCell>
                  <TableCell className="font-medium">{application?.tenant_files.tenants.length}</TableCell>
                  <TableCell className="font-medium">
                    {getTenantsTotalSalaries(application.tenant_files.tenants).toLocaleString("fr")} €
                  </TableCell>
                  <TableCell className="font-medium">{getTenantFileGuarantorCount(application.tenant_files)}</TableCell>
                  <TableCell className="font-medium">
                    {getTenantFilesTotalGuarantorsSalaries(application.tenant_files).toLocaleString("fr")}€
                  </TableCell>
                  <TableCell className="font-medium">{textApplicationStatusColumn(application?.status)}</TableCell>
                  <TableCell className="font-medium">{textApplicationStatusColumn(application?.status)}</TableCell>
                  <TableCell className="font-medium text-greenDK underline">
                    <Link
                      href={`/admin/dashboard/applications/${property?.webpage_slug}/application/${application?.application_id}`}
                    >
                      Voir la candidature
                    </Link>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        ) : (
          <p className="text-lg">Aucune candidature pour le moment </p>
        )}
      </div>
    </div>
  );
}
