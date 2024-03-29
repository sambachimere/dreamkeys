'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';

import {
  HomeIcon,
  CurrencyEuroIcon,
  ArrowsPointingOutIcon,
} from '@heroicons/react/24/outline';
import { ClockIcon, CheckCircleIcon } from '@heroicons/react/24/outline';

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { toast } from '@/components/ui/use-toast';

import { PropertyStates } from '@/types/database/owner-onboarding/property-states';
import { ApplicationStatuses } from '@/types/database/ApplicationStatuses';

import { formatDateFromDbToInput } from '@/lib/utils';
import {
  Properties,
  getPropertyImagesUrlsFromStorage,
} from '@/services/client/properties-service';

import DreamKeysLogo from '@/public/logos/logo.png';
import FacebookLogo from '@/public/logos/facebook.png';
import AVendreALouer from '@/public/logos/a-vendre-a-louer-logo.png';
import {
  LeBonCoin,
  LogicImmo,
  SeLoger,
} from '@/components/ui/custom/svgs/svg-icons';

export type PropertyCardProps = {
  property: any;
};
export function AdminPropertyWithApplicationsCard({
  property,
}: PropertyCardProps) {
  const router = useRouter();
  const [publicationDate, setPublicationDate] = useState(
    property.publication_date,
  );
  const [propertyImage, setPropertyImage] = useState('');

  useEffect(() => {
    setPropertyCardImage();
  }, [property]);

  async function setPropertyCardImage() {
    const _propertyImages = await getPropertyImagesUrlsFromStorage(
      property.property_id,
    );
    const _firstImageUrl = _propertyImages[0].url;
    setPropertyImage(_firstImageUrl);
  }

  function displayApplicationsStatus(
    pendingCount,
    refusedCount,
    validatedCount,
  ) {
    if (pendingCount > 0) {
      return (
        <div className="flex h-fit w-fit items-center justify-center gap-1 rounded-full border border-blue-500 px-2 py-2 text-blue-500">
          <ClockIcon className="h-6" />
          <p>
            {pendingCount} candidature{pendingCount > 1 ? 's' : ''} en attente
          </p>
        </div>
      );
    } else if (pendingCount === 0 && validatedCount === 1) {
      return (
        <div>
          <div className="border-greenDK text-greenDK flex h-fit w-fit items-center justify-center gap-1 rounded-full border px-2 py-2">
            <CheckCircleIcon className="h-6" />
            <p>Une candidature a été acceptée</p>
          </div>
          {refusedCount > 0 ? (
            <p className="text-orangeDK">
              {refusedCount}{' '}
              {refusedCount > 1
                ? 'candidatures ont été refusées'
                : 'candidature a été refusée'}
            </p>
          ) : null}
        </div>
      );
    } else {
      return (
        <div>
          <div className="border-orangeDK text-orangeDK flex h-fit w-fit items-center justify-center gap-1 rounded-full border px-4 py-2">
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

  async function updateProperty() {
    try {
      const _trimmedProperty: Properties['Update'] = {
        property_id: property.property_id,
        publication_date: publicationDate,
      };

      // console.log("updateProperty", { _trimmedProperty });

      const res = await fetch('/api/admin/update-property', {
        method: 'POST',
        headers: new Headers({ 'Content-Type': 'application/json' }),
        credentials: 'same-origin',
        body: JSON.stringify({
          property: _trimmedProperty,
        }),
      });

      if (!res.ok) {
        // console.log("Error in updateProperty", { res });
        throw Error(res.statusText);
      }

      const { updatedProperty } = await res.json();

      // console.log("updatedProperty", { updatedProperty });

      router.refresh();

      toast({
        title: 'Date de publication mise à jour',
        description: 'La date de publication a été mise à jour avec succès',
      });
    } catch (error) {
      // console.error("updateProperty error: ", error);
      return alert((error as Error)?.message);
    }
  }

  const hasApplications =
    property.applications_summaries[0].application_id !== null;

  return (
    <div className="shadow-shadowDK overflow-hidden rounded-lg bg-white">
      <div className="flex flex-col border-b sm:flex-row [&>*]:p-4">
        <div className="flex w-full flex-col justify-between gap-4">
          <div className="gap-4 sm:flex">
            <div className="flex aspect-[4/3] overflow-hidden border sm:w-64">
              <div className="flex aspect-[4/3] h-full items-center justify-center">
                <Image
                  src={propertyImage}
                  width={400}
                  height={300}
                  className="aspect-[4/3] h-full object-cover"
                  alt={`Property ${property.address} image`}
                />
              </div>
            </div>

            <div className="flex flex-col gap-3 ">
              <p className="text-greenDK text-xl font-semibold">
                {property.address}
              </p>

              <div className="flex flex-col gap-3">
                <div className="flex gap-2">
                  <HomeIcon className="text-greenDK h-5 w-5" />
                  <p className="">
                    {property.number_of_rooms === '1'
                      ? 'Studio'
                      : 'T' + property.number_of_rooms}{' '}
                    ●{' '}
                    {property.furnished === PropertyStates.FURNISHED
                      ? 'Meublé'
                      : 'Non meublé'}
                  </p>
                </div>

                <div className="flex gap-2">
                  <CurrencyEuroIcon className="text-greenDK h-5 w-5" />
                  <div>
                    <p className="text-greenDK">{property.rent}€/mois</p>
                    <p className="text-grayDK">
                      Dont {property.charges}€ de charges
                    </p>
                  </div>
                </div>
                <div className="flex gap-2">
                  <ArrowsPointingOutIcon className="text-greenDK h-5 w-5" />
                  <p className="">{property.surface}m2</p>
                </div>
              </div>

              <a
                href={`/appartements/${property?.webpage_slug}`}
                target="_blank"
                rel="noreferrer noopener"
                className="border-greenDK text-greenDK w-52 rounded-full border px-5 py-2 text-center"
              >
                Voir le logement
              </a>
            </div>
          </div>
        </div>

        <div className="border-lightGrayDK flex flex-col gap-5 sm:w-1/2 sm:border-l-2">
          <p className="text-center text-lg font-semibold">
            Publié le{' '}
            <input
              type="date"
              value={formatDateFromDbToInput(publicationDate)}
              onChange={(e) => setPublicationDate(e.target.value)}
              className="border-greenDK text-greenDK rounded-full border px-5 py-2 text-center"
            />{' '}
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
          <button
            onClick={updateProperty}
            className="bg-greenDK w-full rounded-full px-4 py-2 text-center text-white"
          >
            {property?.publication_date
              ? 'Modifier la date de publication'
              : 'Enregistrer la date de publication'}
          </button>
        </div>
        <div className="border-lightGrayDK flex flex-col justify-between sm:w-1/2 sm:border-l-2">
          <div className="space-y-2">
            <p className="text-lg font-semibold">Statut</p>
            {displayApplicationsStatus(
              property.pending_count,
              property.refused_count,
              property.validated_count,
            )}
          </div>

          {hasApplications ? (
            <Link
              href={`/admin/dashboard/applications/${property?.webpage_slug}`}
              className="bg-greenDK w-full rounded-full px-4 py-2 text-center text-white"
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
              {property.applications_summaries &&
                property.applications_summaries.map(
                  (application_summary, i) => (
                    <TableRow
                      key={`application_summary-${application_summary?.application_name}-${i}`}
                    >
                      <TableCell className="font-medium">
                        {application_summary?.application_name}
                      </TableCell>
                      <TableCell className="font-medium">
                        {application_summary?.number_of_tenants}
                      </TableCell>
                      <TableCell className="font-medium">
                        {application_summary?.total_tenant_salaries}€
                      </TableCell>
                      <TableCell className="font-medium">
                        {application_summary?.number_of_guarantors}
                      </TableCell>
                      <TableCell className="font-medium">
                        {application_summary?.total_guarantor_salaries}€
                      </TableCell>
                      <TableCell className="font-medium">
                        {textApplicationStatusColumn(
                          application_summary?.application_status,
                        )}
                      </TableCell>
                      <TableCell className="text-greenDK font-medium underline">
                        <Link
                          href={`/admin/dashboard/applications/${property?.webpage_slug}/application/${application_summary?.application_id}`}
                        >
                          Voir la candidature
                        </Link>
                      </TableCell>
                    </TableRow>
                  ),
                )}
            </TableBody>
          </Table>
        ) : (
          <p className="text-lg">Aucune candidature pour le moment </p>
        )}
      </div>
    </div>
  );
}
