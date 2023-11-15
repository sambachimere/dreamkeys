"use client";

import Link from "next/link";
import Image from "next/image";

import { HomeIcon, CurrencyEuroIcon, ArrowsPointingOutIcon } from "@heroicons/react/24/outline";
import { ClockIcon, CheckCircleIcon, ExclamationCircleIcon } from "@heroicons/react/24/outline";
import { Select, SelectContent, SelectGroup, SelectItem, SelectLabel, SelectTrigger, SelectValue } from "@/components/UI/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/UI/table";

import { PropertyStates } from "@/types/database/OwnerOnboarding/PropertyStates";
import { getPropertyMediaSrc } from "@/services/client/properties-service";
import { PropertyMedia } from "@/types/database/PropertyMedia";
import { ApplicationStatuses } from "@/types/database/ApplicationStatuses";
import DreamKeysLogo from "@/public/logo.png";
import FacebookLogo from "@/public/facebook.png";
import AVendreALouer from "@/public/a-vendre-a-louer-logo.png";
import { LeBonCoin, LogicImmo, SeLoger } from "@/public/svg-icons";
import { formatDate } from "@/lib/utils";
import { createClient } from "@/lib/supabase/client";
import { useEffect, useState } from "react";

export type PropertyCardProps = {
  property: any;
};
export function OwnerTenantSearchPropertyCard({ property }: PropertyCardProps) {
  // console.log("applications summaries", property.applications_summaries);
  const supabase = createClient();
  const [propertyImage, setPropertyImage] = useState("");

  useEffect(() => {
    (async () => {
      const { data, error } = await supabase.storage.from("properties").list(String(property.property_id));
      // console.log("fetchFileImages 0", { data });
      if (error) {
        console.error(error.message);
        return;
      }
      const _propertyImage = `${process.env.NEXT_PUBLIC_SUPABASE_URL}/storage/v1/object/public/properties/${property.property_id}/${data[0].name}`;
      // console.log("propertyImage", _propertyImage);
      setPropertyImage(_propertyImage);
    })();
  }, [property]);

  function displayApplicationsStatus(pendingCount, refusedCount, validatedCount) {
    if (pendingCount > 0) {
      return (
        <div className="px-2 py-2 w-fit h-fit flex items-center justify-center gap-1 text-blue-500 border border-blue-500 rounded-full">
          <ClockIcon className="h-6" />
          <p>
            {pendingCount} candidature{pendingCount > 1 ? "s" : ""} en attente
          </p>
        </div>
      );
    } else if (pendingCount === 0 && validatedCount === 1) {
      return (
        <div>
          <div className="px-2 py-2 w-fit h-fit flex items-center justify-center gap-1 text-greenDK border border-greenDK rounded-full">
            <CheckCircleIcon className="h-6" />
            <p>En location</p>
          </div>
          {/* {refusedCount > 0 ? (
            <p className="text-orangeDK">
              {refusedCount} {refusedCount > 1 ? "candidatures ont été refusées" : "candidature a été refusée"}
            </p>
          ) : null} */}
        </div>
      );
    } else {
      return (
        <div>
          <div className="px-4 py-2 w-fit h-fit flex items-center justify-center gap-1 text-orangeDK border border-orangeDK rounded-full">
            {/* <ExclamationCircleIcon className="h-6" /> */}
            <p>Aucune candidature</p>
          </div>
        </div>
      );
    }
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

  const hasApplications = property.applications_summaries[0].application_id !== null;

  return (
    <div className="overflow-hidden rounded-lg bg-white shadow-shadowDK">
      <div className="flex flex-col sm:flex-row [&>*]:p-4 border-b">
        <div className="w-full flex flex-col justify-between gap-4">
          <div className="sm:flex gap-4">
            <div className="sm:w-64 aspect-[4/3] flex border overflow-hidden">
              <div className="h-full aspect-[4/3] flex items-center justify-center">
                <Image
                  src={propertyImage}
                  width={400}
                  height={300}
                  className="h-full aspect-[4/3] object-cover"
                  alt={`Property ${property.address} image`}
                />
              </div>
            </div>

            <div className="flex flex-col gap-3 ">
              <p className="text-greenDK font-semibold text-xl">{property.address}</p>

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
                className="border border-greenDK px-5 py-2 text-greenDK rounded-full w-52 text-center"
              >
                Voir le logement
              </a>
            </div>
          </div>
        </div>

        <div className="sm:w-1/2 flex flex-col sm:border-l-2 border-lightGrayDK">
          {property.publication_date ? (
            <p className="font-semibold text-lg text-center">
              Publié le <span className="text-greenDK">{formatDate(property.publication_date)}</span> sur
            </p>
          ) : (
            <p className="font-semibold text-lg text-center">Sera bientôt publié sur</p>
          )}

          <div className="flex items-center justify-center h-full">
            <div className="grid grid-cols-2 gap-5 justify-center items-center">
              <div className="w-32 mx-auto">
                <Image src={DreamKeysLogo} alt="Logo DreamKeys" />
              </div>
              <div className="w-24 mx-auto">
                <LeBonCoin />
              </div>
              <div className="w-16 mx-auto">
                <LogicImmo />
              </div>
              <div className="w-24 mx-auto">
                <SeLoger />
              </div>
              <div className="w-20 mx-auto">
                <Image src={AVendreALouer} alt="Logo DreamKeys" />
              </div>
              <div className="w-24 mx-auto">
                <Image src={FacebookLogo} alt="Logo DreamKeys" />
              </div>
            </div>
          </div>
        </div>
        <div className="sm:w-1/2 flex flex-col justify-between sm:border-l-2 border-lightGrayDK">
          <div className="space-y-2">
            <p className="font-semibold text-lg">Statut du logement </p>
            {displayApplicationsStatus(property.pending_count, property.refused_count, property.validated_count)}
          </div>

          {hasApplications ? (
            <Link
              href={`/user/owner/tenant-search/${property?.webpage_slug}`}
              className="w-full px-4 py-2 bg-greenDK rounded-full text-white text-center"
            >
              Voir toutes les candidatures
            </Link>
          ) : null}
        </div>
      </div>
      <div className="p-4 space-y-4">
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
              {property.applications_summaries.map((application_summary, i) => (
                <TableRow key={`application_summary-${application_summary?.application_name}-${i}`}>
                  <TableCell className="font-medium">{application_summary?.application_name}</TableCell>
                  <TableCell className="font-medium">{application_summary?.number_of_tenants}</TableCell>
                  <TableCell className="font-medium">{application_summary?.total_tenant_salaries}€</TableCell>
                  <TableCell className="font-medium">{application_summary?.number_of_guarantors}</TableCell>
                  <TableCell className="font-medium">{application_summary?.total_guarantor_salaries}€</TableCell>
                  <TableCell className="font-medium">
                    {textApplicationStatusColumn(application_summary?.application_status)}
                  </TableCell>
                  <TableCell className="font-medium underline text-greenDK">
                    <Link
                      href={`/user/owner/tenant-search/${property?.webpage_slug}/application/${application_summary?.application_id}`}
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
