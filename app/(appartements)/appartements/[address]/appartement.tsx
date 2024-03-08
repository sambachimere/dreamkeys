'use client';

import { useEffect, useState } from 'react';
import {
  HomeIcon,
  MapPinIcon,
  CurrencyEuroIcon,
  ArrowsPointingOutIcon,
  CalendarIcon,
} from '@heroicons/react/24/outline';
import { XMarkIcon } from '@heroicons/react/24/outline';

import { Modal } from '@/components/ui/custom/modals/modal';
import { AuthModal } from '@/components/ui/custom/modals/auth-modal';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { Separator } from '@/components/ui/separator';
import { Table, TableBody, TableCell, TableRow } from '@/components/ui/table';
import { Card } from '@/components/ui/card';
// import { Footer } from '@/components/views/website/footer';
import { AlternateFooter } from '@/components/views/website/alternate-footer';
import { PropertyStates } from '@/types/database/OwnerOnboarding/PropertyStates';
import {
  chargesDetailsKeyMapping,
  equipementKeyMapping,
  bedding,
  kitchen,
  furnishings,
} from '@/lib/utils';
import { classNames } from '@/lib/classNames';
import {
  Applications,
  createApplication,
} from '@/services/client/application-service';
import { toast } from '@/components/ui/use-toast';
import Link from 'next/link';
import { ApplicationStatuses } from '@/types/database/ApplicationStatuses';
import { formatDateFromDbToInput } from '@/lib/utils';
import { Session } from '@supabase/supabase-js';
import { Properties } from '@/services/client/properties-service';
import { TenantFiles } from '@/services/client/tenant-files-service';
import { AppartmentGalerySummary } from '@/components/views/appartments/appartment-details/appartment-galery-summary';
import { usePropertiesStore } from '@/stores/PropertiesStore';

export type AppartementProps = {
  children?: React.ReactNode;
  session: Session;
  property: Properties['Row'];
  tenantFile: TenantFiles['Row'];
  application: Applications['Row'];
};
export function Appartement({
  session,
  property,
  tenantFile,
  application,
}: AppartementProps) {
  const [selectedProperty, setSelectedProperty] = usePropertiesStore(
    (state) => [state.selectedProperty, state.setSelectedProperty],
  );

  const [propertyData, setPropertyData] = useState(property);
  const [applicationData, setApplicationData] = useState(application);

  const [showAuthModal, setShowAuthModal] = useState(false);
  const [showApplicationModal, setShowApplicationModal] = useState(false);

  const includedChargesDetails = Object.entries(
    propertyData?.charges_details,
  ).filter(([key, value]) => value === true);
  const nonIncludedChargesDetails = Object.entries(
    propertyData?.charges_details,
  ).filter(([key, value]) => value === false || value === null);

  const [includedEquipement, setIncludedEquipement] = useState([]);
  const [nonIncludedEquipement, setNonIncludedEquipement] = useState([]);
  const [includedBedding, setIncludedBedding] = useState([]);
  const [nonIncludedBedding, setNonIncludedBedding] = useState([]);
  const [includedKitchen, setIncludedKitchen] = useState([]);
  const [nonIncludedKitchen, setNonIncludedKitchen] = useState([]);
  const [includedFurnishings, setIncludedFurnishings] = useState([]);
  const [nonIncludedFurnishings, setNonIncludedFurnishings] = useState([]);

  const [lightboxController, setLightboxController] = useState({
    toggler: false,
    slide: 1,
  });

  useEffect(() => {
    if (!property) return;

    setSelectedProperty(property);
  }, [property]);

  useEffect(() => {
    _initIncludedEquipement();
  }, [propertyData]);

  async function _initIncludedEquipement() {
    const _includedEquipement = propertyData?.furniture_and_equipment?.[
      'equipement'
    ]
      ? Object.entries(
          propertyData?.furniture_and_equipment?.['equipement'],
        ).filter(([key, value]) => value === true)
      : [];
    const _nonIncludedEquipement = propertyData?.furniture_and_equipment?.[
      'equipement'
    ]
      ? Object.entries(
          propertyData?.furniture_and_equipment?.['equipement'],
        ).filter(([key, value]) => value === false || value === null)
      : [];
    const _includedBedding = propertyData?.furniture_and_equipment?.[
      'equipement'
    ]
      ? Object.entries(
          propertyData?.furniture_and_equipment?.['bedding'],
        ).filter(([key, value]) => value === true)
      : [];
    const _nonIncludedBedding = propertyData?.furniture_and_equipment?.[
      'equipement'
    ]
      ? Object.entries(
          propertyData?.furniture_and_equipment?.['bedding'],
        ).filter(([key, value]) => value === false || value === null)
      : [];
    const _includedKitchen = propertyData?.furniture_and_equipment?.[
      'equipement'
    ]
      ? Object.entries(
          propertyData?.furniture_and_equipment?.['kitchen'],
        ).filter(([key, value]) => value === true)
      : [];
    const _nonIncludedKitchen = propertyData?.furniture_and_equipment?.[
      'equipement'
    ]
      ? Object.entries(
          propertyData?.furniture_and_equipment?.['kitchen'],
        ).filter(([key, value]) => value === false || value === null)
      : [];
    const _includedFurnishings = propertyData?.furniture_and_equipment?.[
      'equipement'
    ]
      ? Object.entries(
          propertyData?.furniture_and_equipment?.['furnishings'],
        ).filter(([key, value]) => value === true)
      : [];
    const _nonIncludedFurnishings = propertyData?.furniture_and_equipment?.[
      'equipement'
    ]
      ? Object.entries(
          propertyData?.furniture_and_equipment?.['furnishings'],
        ).filter(([key, value]) => value === false || value === null)
      : [];

    setIncludedEquipement(_includedEquipement);
    setNonIncludedEquipement(_nonIncludedEquipement);
    setIncludedBedding(_includedBedding);
    setNonIncludedBedding(_nonIncludedBedding);
    setIncludedKitchen(_includedKitchen);
    setNonIncludedKitchen(_nonIncludedKitchen);
    setIncludedFurnishings(_includedFurnishings);
    setNonIncludedFurnishings(_nonIncludedFurnishings);
  }

  function displayConsumption() {
    const consumption = propertyData?.energy_expenses?.['consumption'];

    if (consumption?.letter === 'A') {
      return (
        <div className="flex items-center gap-2">
          <div className="bg-[#319834] px-2 py-[2px] text-center text-white">
            A
          </div>
          <p className="text-lg">{consumption?.number}</p>
        </div>
      );
    } else if (consumption?.letter === 'B') {
      return (
        <div className="flex items-center gap-2">
          <div className="bg-[#33cc31] px-2 py-[2px] text-center text-white">
            B
          </div>
          <p className="text-lg">{consumption?.number}</p>
        </div>
      );
    } else if (consumption?.letter === 'C') {
      return (
        <div className="flex items-center gap-2">
          <div className="bg-[#9FE855] px-2 py-[2px] text-center text-white">
            C
          </div>
          <p className="text-lg">{consumption?.number}</p>
        </div>
      );
    } else if (consumption?.letter === 'D') {
      return (
        <div className="flex items-center gap-2">
          <div className="bg-[#F7E600] px-2 py-[2px] text-center text-white">
            D
          </div>
          <p className="text-lg">{consumption?.number}</p>
        </div>
      );
    } else if (consumption?.letter === 'E') {
      return (
        <div className="flex items-center gap-2">
          <div className="bg-[#fbcc05] px-2 py-[2px] text-center text-white">
            E
          </div>
          <p className="text-lg">{consumption?.number}</p>
        </div>
      );
    } else if (consumption?.letter === 'F') {
      return (
        <div className="flex items-center gap-2">
          <div className="bg-[#fc9935] px-2 py-[2px] text-center text-white">
            F
          </div>
          <p className="text-lg">{consumption?.number}</p>
        </div>
      );
    } else if (consumption?.letter === 'G') {
      return (
        <div className="flex items-center gap-2">
          <div className="bg-[#fc0205] px-2 py-[2px] text-center text-white">
            G
          </div>
          <p className="text-lg">{consumption?.number}</p>
        </div>
      );
    }
  }
  function displayEmission() {
    const emission = propertyData?.energy_expenses?.['emission'];

    if (emission?.letter === 'A') {
      return (
        <div className="flex items-center gap-2">
          <div className="bg-[#319834] px-2 py-[2px] text-center text-white">
            A
          </div>
          <p className="text-lg">{emission?.number}</p>
        </div>
      );
    } else if (emission?.letter === 'B') {
      return (
        <div className="flex items-center gap-2">
          <div className="bg-[#33cc31] px-2 py-[2px] text-center text-white">
            B
          </div>
          <p className="text-lg">{emission?.number}</p>
        </div>
      );
    } else if (emission?.letter === 'C') {
      return (
        <div className="flex items-center gap-2">
          <div className="bg-[#9FE855] px-2 py-[2px] text-center text-white">
            C
          </div>
          <p className="text-lg">{emission?.number}</p>
        </div>
      );
    } else if (emission?.letter === 'D') {
      return (
        <div className="flex items-center gap-2">
          <div className="bg-[#F7E600] px-2 py-[2px] text-center text-white">
            D
          </div>
          <p className="text-lg">{emission?.number}</p>
        </div>
      );
    } else if (emission?.letter === 'E') {
      return (
        <div className="flex items-center gap-2">
          <div className="bg-[#fbcc05] px-2 py-[2px] text-center text-white">
            E
          </div>
          <p className="text-lg">{emission?.number}</p>
        </div>
      );
    } else if (emission?.letter === 'F') {
      return (
        <div className="flex items-center gap-2">
          <div className="bg-[#fc9935] px-2 py-[2px] text-center text-white">
            F
          </div>
          <p className="text-lg">{emission?.number}</p>
        </div>
      );
    } else if (emission?.letter === 'G') {
      return (
        <div className="flex items-center gap-2">
          <div className="bg-[#fc0205] px-2 py-[2px] text-center text-white">
            G
          </div>
          <p className="text-lg">{emission?.number}</p>
        </div>
      );
    }
  }

  const energyPerformanceDiagnosticsLetter =
    propertyData?.energy_expenses?.['consumption']?.letter;

  function toggleLightboxOnSlide(index: number) {
    setLightboxController({
      toggler: !lightboxController.toggler,
      slide: index + 1,
    });
  }

  async function handleApplicationCreation() {
    // console.log("handleApplicationCreation -> property: ", propertyData);
    // console.log("handleApplicationCreation -> tenantFile: ", tenantFile);

    try {
      const applicationName =
        session?.user?.user_metadata?.first_name +
        ' ' +
        session?.user?.user_metadata?.last_name;
      const application = await createApplication({
        tenantFile: tenantFile,
        property: propertyData,
        rentalStartDate: applicationData?.rental_start_date,
        name: applicationName,
      });
      // console.log("application: ", application);

      setShowApplicationModal(false);

      toast({
        title: 'Candidature envoyée !',
        description:
          'Votre candidature a bien été envoyée, nous vous recontacterons rapidement.',
      });

      setApplicationData(application || null);
    } catch (err) {
      console.error(err);

      toast({
        title: 'Erreur',
        description: 'Une erreur est survenue, veuillez réessayer.',
        variant: 'orange',
      });

      throw new Error('Could not create application');
    }
  }

  function displayApplicationButton() {
    if (!session) {
      return (
        <button
          onClick={() => setShowAuthModal(true)}
          className="w-full rounded-full bg-greenDK py-3 text-white"
        >
          Déposer ma candidature
        </button>
      );
    }

    if (applicationData?.status === ApplicationStatuses.VALIDATED) {
      return (
        <Link href="/user/tenant">
          <p className="w-full rounded-full text-center text-lg font-semibold text-greenDK">
            Vous êtes locataire de ce bien
          </p>
          <p className="w-full rounded-full bg-greenDK py-3 text-center text-white">
            Voir votre dashboard
          </p>
        </Link>
      );
    } else if (applicationData) {
      return (
        <Link href="/user/tenant/applications">
          <p className="w-full rounded-full bg-greenDK py-3 text-center text-white">
            Voir ma candidature
          </p>
        </Link>
      );
    } else {
      return (
        <button
          onClick={() => setShowApplicationModal(true)}
          className="w-full rounded-full bg-greenDK py-3 text-white"
        >
          Déposer ma candidature
        </button>
      );
    }
  }

  if (!selectedProperty) {
    return (
      <p className="text-xl text-greenDK">Bien en cours de chargement...</p>
    );
  }

  return (
    <div className="">
      <AppartmentGalerySummary />

      <div className="mx-auto flex max-w-6xl gap-10 px-5 py-5 sm:py-10 2xl:px-0">
        <div className="w-full">
          <div className="lg:hidden">
            <div className="space-y-3">
              <div className="flex gap-2">
                <HomeIcon className="h-5 w-5 text-greenDK" />
                <p className="">T2 ● Meublé</p>
              </div>
              <div className="flex gap-2">
                <MapPinIcon className="h-5 w-5 text-greenDK" />
                <p className="text-greenDK">{propertyData?.address}</p>
              </div>
              <div className="flex gap-2">
                <CurrencyEuroIcon className="h-5 w-5 text-greenDK" />
                <div>
                  <p className="text-greenDK">1490,0€/mois</p>
                  <p className="text-grayDK">Dont 195 € de charges</p>
                </div>
              </div>
              <div className="flex gap-2">
                <ArrowsPointingOutIcon className="h-5 w-5 text-greenDK" />
                <p className="">53m2</p>
              </div>
              <div className="flex gap-2">
                <CalendarIcon className="h-5 w-5 text-greenDK" />
                <p>Disponibilité : immédiate</p>
              </div>
            </div>
            <Separator className="my-5" />
          </div>

          <h1 className="mb-3 text-xl text-greenDK lg:text-3xl">
            {propertyData?.webpage_title}
          </h1>
          <p>DK{propertyData?.reference}</p>

          <Separator className="my-5" />

          <h3 className="text-xl text-greenDK">Description de l'appartement</h3>
          <p className="mt-5 text-sm lg:text-base">
            {propertyData?.webpage_description
              ? propertyData?.webpage_description
              : 'Description à venir'}
          </p>
          <Separator className="my-5" />
          <div className="flex items-center gap-3">
            <Avatar>
              <AvatarImage src="https://github.com/shadcn.png" />
              <AvatarFallback>CN</AvatarFallback>
            </Avatar>
            <div className="text-greenDK">
              <p className="text-sm lg:text-base">
                Présenté par votre expert en location
              </p>
              <p className="text-lg lg:text-2xl">Valentin</p>
            </div>
          </div>
          <Separator className="my-5" />

          <h3 className="text-xl text-greenDK">Caractéristiques du bien</h3>

          <Accordion type="single" collapsible>
            <AccordionItem value="item-1">
              <AccordionTrigger>Général</AccordionTrigger>
              <AccordionContent>
                <Table>
                  <TableBody className="border">
                    <TableRow className="flex flex-col items-center justify-between sm:flex-row">
                      <TableCell className="flex w-full items-center justify-between border-b font-medium sm:border-b-0 sm:border-r">
                        <p>Parking</p>
                        <p className="font-semibold">
                          {propertyData?.general_features?.['parking']
                            ? 'Oui'
                            : 'Non'}
                        </p>
                      </TableCell>
                      <TableCell className="flex w-full items-center justify-between font-medium">
                        <p>Colocation acceptée</p>
                        <p className="font-semibold">
                          {propertyData?.general_features?.['roommate_accepted']
                            ? 'Oui'
                            : 'Non'}
                        </p>
                      </TableCell>
                    </TableRow>
                    <TableRow className="flex flex-col items-center justify-between sm:flex-row">
                      <TableCell className="flex w-full items-center justify-between border-b font-medium sm:border-b-0 sm:border-r">
                        <p>Box / garage</p>
                        <p className="font-semibold">
                          {propertyData?.general_features?.['garage']
                            ? 'Oui'
                            : 'Non'}
                        </p>
                      </TableCell>
                      <TableCell className="flex w-full items-center justify-between font-medium">
                        <p>Étage</p>
                        <p className="font-semibold">
                          {propertyData?.general_features?.['floor']}
                        </p>
                      </TableCell>
                    </TableRow>
                    <TableRow className="flex flex-col items-center justify-between sm:flex-row">
                      <TableCell className="flex w-full items-center justify-between border-b font-medium sm:border-b-0 sm:border-r">
                        <p>Cave</p>
                        <p className="font-semibold">
                          {propertyData?.general_features?.['cellar']
                            ? 'Oui'
                            : 'Non'}
                        </p>
                      </TableCell>
                      <TableCell className="flex w-full items-center justify-between font-medium">
                        <p>Gardiennage</p>
                        <p className="font-semibold">
                          {propertyData?.general_features?.['security']
                            ? 'Oui'
                            : 'Non'}
                        </p>
                      </TableCell>
                    </TableRow>
                    <TableRow className="flex flex-col items-center justify-between sm:flex-row">
                      <TableCell className="flex w-full items-center justify-between border-b font-medium sm:border-b-0 sm:border-r">
                        <p>Honoraires de location</p>
                        <p className="font-semibold">
                          {propertyData?.general_features?.['rental_fees']} €
                        </p>
                      </TableCell>
                      <TableCell className="flex w-full items-center justify-between font-medium">
                        <p>Ascenseur</p>
                        <p className="font-semibold">
                          {propertyData?.general_features?.['elevator']
                            ? 'Oui'
                            : 'Non'}
                        </p>
                      </TableCell>
                    </TableRow>
                    <TableRow className="flex flex-col items-center justify-between sm:flex-row">
                      <TableCell className="flex w-full items-center justify-between border-b font-medium sm:border-b-0 sm:border-r">
                        <p>Durée du bail</p>
                        <p className="font-semibold">
                          {propertyData?.general_features?.['lease_term']} mois
                        </p>
                      </TableCell>
                      <TableCell className="flex w-full items-center justify-between font-medium">
                        <p>Dépôt de garantie</p>
                        <p className="font-semibold">
                          {propertyData?.general_features?.['security_deposit']}{' '}
                          €
                        </p>
                      </TableCell>
                    </TableRow>
                    <TableRow className="flex flex-col items-center justify-between sm:flex-row">
                      <TableCell className="flex w-full items-center justify-between font-medium sm:border-r">
                        <p>Accessible PMR</p>
                        <p className="font-semibold">
                          {propertyData?.general_features?.['PMR_accessible']
                            ? 'Oui'
                            : 'Non'}
                        </p>
                      </TableCell>
                      <TableCell className="hidden w-full items-center justify-between font-medium sm:flex">
                        <p></p>
                        <p className="font-semibold"></p>
                      </TableCell>
                    </TableRow>
                  </TableBody>
                </Table>
              </AccordionContent>
            </AccordionItem>
          </Accordion>
          <Accordion type="single" collapsible>
            <AccordionItem value="item-1">
              <AccordionTrigger>Détail des charges</AccordionTrigger>
              <AccordionContent>
                <Table>
                  <TableBody className="border">
                    <TableRow className="flex flex-col items-center justify-between sm:flex-row">
                      <TableCell className="flex w-full items-center justify-between border-b font-medium sm:border-b-0 sm:border-r">
                        <p>Montant</p>
                        <p className="font-semibold">
                          {propertyData?.charges}€ / mois
                        </p>
                      </TableCell>
                      <TableCell className="flex w-full items-center justify-between font-medium">
                        <p>Type de charges</p>
                        <p className="font-semibold">
                          {propertyData?.charges_details?.['charges_types']}
                        </p>
                      </TableCell>
                    </TableRow>
                    <TableRow className="">
                      <TableCell className="w-full space-y-3 border-b font-medium">
                        <p>Inclus dans les charges</p>
                        <div className="flex flex-wrap items-center gap-3 font-semibold text-greenDK">
                          {includedChargesDetails.map(([key, value]) => (
                            <p key={`includedChargesDetails-${key}`}>
                              {chargesDetailsKeyMapping[key]}
                            </p>
                          ))}
                        </div>
                      </TableCell>
                    </TableRow>
                    <TableRow className="">
                      <TableCell className="w-full space-y-3 border-b font-medium">
                        <p>Non inclus dans les charges</p>
                        <div className="flex flex-wrap items-center gap-3 text-grayDK">
                          {nonIncludedChargesDetails.map(([key, value]) => (
                            <p key={`nonIncludedChargesDetails-${key}`}>
                              {chargesDetailsKeyMapping[key]}
                            </p>
                          ))}
                        </div>
                      </TableCell>
                    </TableRow>
                  </TableBody>
                </Table>
              </AccordionContent>
            </AccordionItem>
          </Accordion>
          <Accordion type="single" collapsible>
            <AccordionItem value="item-1">
              <AccordionTrigger>Mobilier et équipement</AccordionTrigger>
              <AccordionContent>
                <Table>
                  <TableBody className="border">
                    <TableRow className="">
                      <TableCell className="w-full space-y-3 border-b font-medium">
                        <p>Équipement</p>
                        <div className="flex flex-wrap items-center gap-3">
                          {includedEquipement.map(([key, value]) => (
                            <p
                              key={`includedEquipement-${key}`}
                              className="font-semibold text-greenDK"
                            >
                              {equipementKeyMapping[key]}
                            </p>
                          ))}
                          {nonIncludedEquipement.map(([key, value]) => (
                            <p
                              key={`nonIncludedEquipement-${key}`}
                              className="font-semibold text-grayDK line-through"
                            >
                              {equipementKeyMapping[key]}
                            </p>
                          ))}
                        </div>
                      </TableCell>
                    </TableRow>
                    <TableRow className="">
                      <TableCell className="w-full space-y-3 border-b font-medium">
                        <p>Couchage</p>
                        <div className="flex flex-wrap items-center gap-3">
                          {includedBedding.map(([key, value]) => (
                            <p
                              key={`includedBedding-${key}`}
                              className="font-semibold text-greenDK"
                            >
                              {bedding[key]}
                            </p>
                          ))}
                          {nonIncludedBedding.map(([key, value]) => (
                            <p
                              key={`nonIncludedBedding-${key}`}
                              className="font-semibold text-grayDK line-through"
                            >
                              {bedding[key]}
                            </p>
                          ))}
                        </div>
                      </TableCell>
                    </TableRow>
                    <TableRow className="">
                      <TableCell className="w-full space-y-3 border-b font-medium">
                        <p>Cuisine</p>
                        <div className="flex flex-wrap items-center gap-3">
                          {includedKitchen.map(([key, value]) => (
                            <p
                              key={`includedKitchen-${key}`}
                              className="font-semibold text-greenDK"
                            >
                              {kitchen[key]}
                            </p>
                          ))}
                          {nonIncludedKitchen.map(([key, value]) => (
                            <p
                              key={`nonIncludedKitchen-${key}`}
                              className="font-semibold text-grayDK line-through"
                            >
                              {kitchen[key]}
                            </p>
                          ))}
                        </div>
                      </TableCell>
                    </TableRow>
                    <TableRow className="">
                      <TableCell className="w-full space-y-3 border-b font-medium">
                        <p>Ameublement</p>
                        <div className="flex flex-wrap items-center gap-3">
                          {includedFurnishings.map(([key, value]) => (
                            <p
                              key={`includedFurnishings-${key}`}
                              className="font-semibold text-greenDK"
                            >
                              {furnishings[key]}
                            </p>
                          ))}
                          {nonIncludedFurnishings.map(([key, value]) => (
                            <p
                              key={`nonIncludedFurnishings-${key}`}
                              className="font-semibold text-grayDK line-through"
                            >
                              {furnishings[key]}
                            </p>
                          ))}
                        </div>
                      </TableCell>
                    </TableRow>
                  </TableBody>
                </Table>
              </AccordionContent>
            </AccordionItem>
          </Accordion>
          <Accordion type="single" collapsible>
            <AccordionItem value="item-1">
              <AccordionTrigger>Dépenses énergétiques</AccordionTrigger>
              <AccordionContent>
                <Table>
                  <TableBody className="border">
                    <TableRow className="flex flex-col items-center justify-between sm:flex-row">
                      <TableCell className="flex w-full items-center justify-between border-b font-medium sm:border-b-0 sm:border-r">
                        <p>Nature du chauffage</p>
                        <p className="font-semibold">
                          {propertyData?.energy_expenses?.['heating_system']}
                        </p>
                      </TableCell>
                      <TableCell className="flex w-full items-center justify-between font-medium">
                        <p>Type de chauffage</p>
                        <p className="font-semibold">
                          {propertyData?.energy_expenses?.['type_of_heating']}
                        </p>
                      </TableCell>
                    </TableRow>
                    <TableRow className="">
                      <TableCell className="flex w-full flex-col justify-between space-y-3 font-medium sm:flex-row sm:border-b">
                        <p>Diagnostic performance énergétique</p>

                        <div className="w-full sm:w-1/2">
                          <div className="flex items-center gap-1 text-white">
                            <div
                              className={classNames(
                                'w-[15%] bg-[#319834]',
                                energyPerformanceDiagnosticsLetter === 'A'
                                  ? 'p-1 text-center'
                                  : 'h-2',
                              )}
                            >
                              {energyPerformanceDiagnosticsLetter === 'A'
                                ? 'A'
                                : ''}
                            </div>
                            <div
                              className={classNames(
                                'w-[15%] bg-[#33cc31]',
                                energyPerformanceDiagnosticsLetter === 'B'
                                  ? 'p-1 text-center'
                                  : 'h-2',
                              )}
                            >
                              {energyPerformanceDiagnosticsLetter === 'B'
                                ? 'B'
                                : ''}
                            </div>
                            <div
                              className={classNames(
                                'w-[15%] bg-[#9FE855]',
                                energyPerformanceDiagnosticsLetter === 'C'
                                  ? 'p-1 text-center'
                                  : 'h-2',
                              )}
                            >
                              {energyPerformanceDiagnosticsLetter === 'C'
                                ? 'C'
                                : ''}
                            </div>
                            <div
                              className={classNames(
                                'w-[15%] bg-[#F7E600]',
                                energyPerformanceDiagnosticsLetter === 'D'
                                  ? 'p-1 text-center'
                                  : 'h-2',
                              )}
                            >
                              {energyPerformanceDiagnosticsLetter === 'D'
                                ? 'D'
                                : ''}
                            </div>
                            <div
                              className={classNames(
                                'w-[15%] bg-[#fbcc05]',
                                energyPerformanceDiagnosticsLetter === 'E'
                                  ? 'p-1 text-center'
                                  : 'h-2',
                              )}
                            >
                              {energyPerformanceDiagnosticsLetter === 'E'
                                ? 'E'
                                : ''}
                            </div>
                            <div
                              className={classNames(
                                'w-[15%] bg-[#fc9935]',
                                energyPerformanceDiagnosticsLetter === 'F'
                                  ? 'p-1 text-center'
                                  : 'h-2',
                              )}
                            >
                              {energyPerformanceDiagnosticsLetter === 'F'
                                ? 'F'
                                : ''}
                            </div>
                            <div
                              className={classNames(
                                'w-[15%] bg-[#fc0205]',
                                energyPerformanceDiagnosticsLetter === 'G'
                                  ? 'p-1 text-center'
                                  : 'h-2',
                              )}
                            >
                              {energyPerformanceDiagnosticsLetter === 'G'
                                ? 'G'
                                : ''}
                            </div>
                          </div>
                          <div className="mt-3 flex items-center justify-around rounded-md border p-3">
                            <div className="flex flex-col items-center justify-center gap-1">
                              <p>CONSOMMATION</p>
                              {displayConsumption()}
                              <p>kWh/m2.an</p>
                            </div>
                            <div className="h-[40px] w-[1px] bg-grayDK" />
                            <div className="flex flex-col items-center justify-center gap-1">
                              <p>EMISSION</p>
                              {displayEmission()}
                              <p>kg CO2/m2.an</p>
                            </div>
                          </div>
                        </div>
                      </TableCell>
                    </TableRow>
                  </TableBody>
                </Table>
              </AccordionContent>
            </AccordionItem>
          </Accordion>
          <Accordion type="single" collapsible>
            <AccordionItem value="item-1">
              <AccordionTrigger>Mesures</AccordionTrigger>
              <AccordionContent>
                <Table>
                  <TableBody className="border">
                    <TableRow className="bg-gray-50">
                      <TableCell className="w-full space-y-3 border-b font-semibold text-greenDK">
                        Son
                      </TableCell>
                    </TableRow>
                    <TableRow className="flex flex-col items-center justify-between sm:flex-row">
                      <TableCell className="flex w-full items-center justify-between border-b font-medium sm:border-b-0 sm:border-r">
                        <p>Double Vitrage</p>
                        <p className="font-semibold">
                          {propertyData?.measures?.['double_glazing']
                            ? 'Oui'
                            : 'Non'}
                        </p>
                      </TableCell>
                      <TableCell className="flex w-full items-center justify-between font-medium">
                        <p>Intensité sonore fenêtres ouvertes</p>
                        <p className="font-semibold">
                          {
                            propertyData?.measures?.[
                              'sound_intensity_with_windows_open'
                            ]
                          }{' '}
                          dB
                        </p>
                      </TableCell>
                    </TableRow>
                    <TableRow className="flex flex-col items-center justify-between sm:flex-row">
                      <TableCell className="flex w-full items-center justify-between font-medium sm:border-r">
                        <p>Intensité sonore fenêtres fermées</p>
                        <p className="font-semibold">
                          {
                            propertyData?.measures?.[
                              'sound_intensity_with_windows_closed'
                            ]
                          }{' '}
                          dB
                        </p>
                      </TableCell>
                      <TableCell className="hidden w-full items-center justify-between font-medium sm:flex"></TableCell>
                    </TableRow>
                  </TableBody>
                </Table>
              </AccordionContent>
              <AccordionContent>
                <Table>
                  <TableBody className="border">
                    <TableRow className="bg-gray-50">
                      <TableCell className="w-full space-y-3 border-b font-semibold text-greenDK">
                        Luminosité
                      </TableCell>
                    </TableRow>
                    <TableRow className="flex flex-col items-center justify-between sm:flex-row">
                      <TableCell className="flex w-full items-center justify-between border-b font-medium sm:border-b-0 sm:border-r">
                        <p>Orientation principale</p>
                        <p className="font-semibold">
                          {propertyData?.measures?.['main_orientation']}
                        </p>
                      </TableCell>
                      <TableCell className="flex w-full items-center justify-between font-medium">
                        <p>Nombre de fenêtres</p>

                        <p className="font-semibold">
                          {propertyData?.measures?.['num_of_windows']}
                        </p>
                      </TableCell>
                    </TableRow>
                    <TableRow className="flex flex-col items-center justify-between sm:flex-row">
                      <TableCell className="flex w-full items-center justify-between font-medium sm:border-r">
                        <p>Appartement traversant</p>
                        <p className="font-semibold">
                          {propertyData?.measures?.['openplan_apartment']
                            ? 'Oui'
                            : 'Non'}
                        </p>
                      </TableCell>
                      <TableCell className="hidden w-full items-center justify-between font-medium sm:flex"></TableCell>
                    </TableRow>
                  </TableBody>
                </Table>
              </AccordionContent>
              <AccordionContent>
                <Table>
                  <TableBody className="border">
                    <TableRow className="bg-gray-50">
                      <TableCell className="w-full space-y-3 border-b font-semibold text-greenDK">
                        Caractéristiques
                      </TableCell>
                    </TableRow>
                    <TableRow className="flex flex-col items-center justify-between sm:flex-row">
                      <TableCell className="flex w-full items-center justify-between border-b font-medium sm:border-b-0 sm:border-r">
                        <p>Nature du vis-à-vis</p>
                        <p className="font-semibold">
                          {propertyData?.measures?.['opposite_side_nature']}
                        </p>
                      </TableCell>
                      <TableCell className="flex w-full items-center justify-between font-medium">
                        <p>Hauteur sous plafond</p>
                        <p className="font-semibold">
                          {propertyData?.measures?.['ceiling_height']} cm
                        </p>
                      </TableCell>
                    </TableRow>
                    <TableRow className="flex flex-col items-center justify-between sm:flex-row">
                      <TableCell className="flex w-full items-center justify-between border-b font-medium sm:border-b-0 sm:border-r">
                        <p>Distance au vis-à-vis</p>
                        <p className="font-semibold">
                          {
                            propertyData?.measures?.[
                              'distance_from_opposite_side'
                            ]
                          }{' '}
                          m
                        </p>
                      </TableCell>
                      <TableCell className="flex w-full items-center justify-between font-medium">
                        <p>Étage</p>
                        <p className="font-semibold">
                          {propertyData?.general_features?.['floor']}
                        </p>
                      </TableCell>
                    </TableRow>
                  </TableBody>
                </Table>
              </AccordionContent>
              <AccordionContent>
                <Table>
                  <TableBody className="border">
                    <TableRow className="bg-gray-50">
                      <TableCell className="w-full space-y-3 border-b font-semibold text-greenDK">
                        Humidité
                      </TableCell>
                    </TableRow>
                    <TableRow className="flex flex-col items-center justify-between sm:flex-row">
                      <TableCell className="flex w-full items-center justify-between font-medium sm:border-r">
                        <p>Taux d'humidité</p>
                        <p className="font-semibold">
                          {propertyData?.measures?.['humidity_level']} %
                        </p>
                      </TableCell>
                      <TableCell className="hidden w-full items-center justify-between font-medium sm:flex"></TableCell>
                    </TableRow>
                  </TableBody>
                </Table>
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </div>
        <div className="sticky top-0 hidden min-w-[350px] lg:block">
          <Card className="p-5 shadow-shadowDK">
            {displayApplicationButton()}

            <Separator className="my-5" />
            <div className="space-y-3">
              <div className="flex gap-2">
                <HomeIcon className="h-5 w-5 text-greenDK" />
                <p className="">
                  {propertyData?.number_of_rooms === '1'
                    ? 'Studio'
                    : 'T' + propertyData?.number_of_rooms}{' '}
                  ●{' '}
                  {propertyData?.furnished === PropertyStates.FURNISHED
                    ? 'Meublé'
                    : 'Non meublé'}
                </p>
              </div>
              <div className="flex gap-2">
                <MapPinIcon className="h-5 w-5 text-greenDK" />
                <p className="text-greenDK">{propertyData?.address}</p>
              </div>
              <div className="flex gap-2">
                <CurrencyEuroIcon className="h-5 w-5 text-greenDK" />
                <div>
                  <p className="text-greenDK">{propertyData?.rent}€/mois</p>
                  <p className="text-grayDK">
                    Dont {propertyData?.charges}€ de charges
                  </p>
                </div>
              </div>
              <div className="flex gap-2">
                <ArrowsPointingOutIcon className="h-5 w-5 text-greenDK" />
                <p className="">{property.surface}m2</p>
              </div>
              <div className="flex gap-2">
                <CalendarIcon className="h-5 w-5 text-greenDK" />
                <p>Disponibilité : {propertyData?.availability}</p>
              </div>
            </div>
          </Card>
        </div>
      </div>

      <div className="fixed bottom-0 flex h-20 w-full items-center justify-between border-t bg-white p-5 lg:hidden">
        <button
          className="rounded-full border border-greenDK px-5 py-3 text-greenDK"
          onClick={() => {}}
        >
          Visite virtuelle
        </button>
        <button
          className="rounded-full bg-greenDK px-5 py-3 text-white"
          onClick={() => setShowApplicationModal(true)}
        >
          Candidater
        </button>
      </div>

      {/* <Footer /> */}
      <AlternateFooter />

      <ApplicationModal
        showApplicationModal={showApplicationModal}
        setShowApplicationModal={() =>
          setShowApplicationModal(!showApplicationModal)
        }
        address={propertyData.address}
        rentalStartDate={applicationData?.rental_start_date}
        onChangeRentalStartDate={(date) =>
          setApplicationData({ ...applicationData, rental_start_date: date })
        }
        apply={handleApplicationCreation}
      />
      <AuthModal
        openModal={showAuthModal}
        setOpenModal={setShowAuthModal}
        noRedirection
      />
    </div>
  );
}

export function ApplicationModal({
  showApplicationModal,
  setShowApplicationModal,
  address,
  rentalStartDate,
  onChangeRentalStartDate,
  apply,
}) {
  return (
    <Modal
      showModal={showApplicationModal}
      setShowModal={setShowApplicationModal}
      backdropClassnames=""
      className="flex h-[calc(100%-100px)] w-full flex-col gap-8 overflow-y-scroll bg-white p-4 sm:w-2/3 md:h-fit xl:w-1/3"
    >
      <div className="h-full w-full">
        <div className="flex justify-end px-5">
          <XMarkIcon
            onClick={setShowApplicationModal}
            className="h-6 w-6 shrink-0 cursor-pointer text-gray-400 group-hover:text-secondary"
            aria-hidden="true"
          />
        </div>
        <div className="space-y-10 px-5 pb-10 text-center sm:pb-5">
          <p className="text-2xl text-greenDK">Envoyer ma fiche</p>
          <p className="">
            Nous vous fournirons une réponse d'ici 24h. Si la réponse est
            positive, les prochaines étapes seront les suivantes :
          </p>

          <div>
            <ol style={{ listStyleType: 'decimal', paddingLeft: '10px' }}>
              <li>
                Vous nous transmettrez les{' '}
                <strong>pièces justificatives de votre dossier</strong> sur la
                plateforme.
              </li>
              <li>
                Nous vous enverrons un <strong>contrat de location</strong> pour
                signature électronique.
              </li>
              <li>
                Une fois votre dossier validé par le propriétaire, un agent
                prendra rendez-vous avec vous pour réaliser l'
                <strong>état des lieux d'entrée</strong> dans le logement.
              </li>
            </ol>
          </div>

          <p className="font-semibold text-orangeDK">
            La location de cet appartement se fait 100% en ligne. Aucune visite
            en physique ne sera organisée dans ce bien. Les logements présentés
            sur la plateforme ont été vérifiés par nos soins.
          </p>

          <div className="w-full space-y-2">
            <label className="font-semibold">
              Date souhaitée d'emménagement
            </label>
            <input
              type="date"
              name="rental_start_date"
              value={
                rentalStartDate ? formatDateFromDbToInput(rentalStartDate) : ''
              }
              onChange={(e) => onChangeRentalStartDate(e.target.value)}
              className="w-full rounded-full border border-grayDK"
            />
          </div>

          <div>
            {!rentalStartDate ? (
              <p className="text-greenDK">
                Veuillez indiquer une date souhaitée d'emménagement
              </p>
            ) : null}
            <button
              className="w-full rounded-full bg-greenDK py-3 text-white disabled:cursor-not-allowed disabled:bg-greenDK/50"
              onClick={apply}
              disabled={!rentalStartDate}
              aria-disabled={!rentalStartDate}
            >
              Postuler pour le {address}
            </button>
          </div>
        </div>
      </div>
    </Modal>
  );
}
