'use client';

import { ChevronRightIcon, Cog6ToothIcon } from '@heroicons/react/24/outline';

import { useEffect, useState } from 'react';
import {
  updateUserProfileByUserId,
  verifyUserPassword,
} from '@/services/client/profile-service';
import { toast } from '@/components/ui/use-toast';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { ScrollArea } from '@/components/ui/scroll-area';

import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogTrigger } from '@/components/ui/dialog';
import Link from 'next/link';
import Image from 'next/image';
import { getPropertyMediaSrc } from '@/services/client/properties-service';
import { ContactModal } from '@/components/ui/custom/modals/contact-modal';
import { PropertyMedia } from '@/types/database/Properties/property-medias/PropertyMedia';
import { classNames } from '@/lib/classNames';
import { updateUserMandate } from '@/services/client/mandates-legacy-service';
import { useRouter } from 'next/navigation';
import { DreamKeysServicesStates } from '@/types/database/dreamkeys-services-types';

type Props = {
  session: any;
  profile: any;
  signedMandatesWithProperties: any;
};

export function BankDetailsAndSubscriptions({
  session,
  profile,
  signedMandatesWithProperties,
}: Props) {
  const [userProfile, setUserProfile] = useState(profile);
  const [
    userSignedMandatesWithProperties,
    setUserSignedMandatesWithProperties,
  ] = useState(signedMandatesWithProperties || []);
  const [loading, setLoading] = useState(false);
  const [openContactModal, setOpenContactModal] = useState(false);

  useEffect(() => {
    console.log(
      'BankDetailsAndSubscriptions userSignedMandatesWithProperties',
      userSignedMandatesWithProperties,
    );
  }, [userSignedMandatesWithProperties]);

  async function updateProfile() {
    setLoading(true);

    try {
      updateUserProfileByUserId({
        userId: session?.user?.id,
        updateParams: {
          ...userProfile,
        },
      });

      toast({
        title: 'Profil mis à jour',
      });
    } catch (error) {
      toast({
        title:
          'Erreur lors de la mise à jour du profil. Veuillez réessayer ou nous contacter.',
        variant: 'orange',
      });
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <div className="items-start justify-start gap-5 sm:flex">
        <div className="flex w-full flex-col">
          {userSignedMandatesWithProperties.length > 0 ? (
            userSignedMandatesWithProperties?.map(
              (userSignedMandateWithProperties, i) => (
                <MandateInformations
                  mandateWithProperties={userSignedMandateWithProperties}
                  key={`mandate-${i}`}
                  session={session}
                />
              ),
            )
          ) : (
            <div className="flex flex-col gap-5">
              <div className="border-grayDK flex cursor-pointer items-center justify-between border-b px-3 py-3">
                <div className="space-y-2">
                  <p className="text-black">
                    Aucun mandat signé ou validé par votre gestionnaire
                  </p>
                  <button
                    onClick={() => setOpenContactModal(true)}
                    className="bg-greenDK rounded-full px-4 py-2 text-white"
                  >
                    Contacter un conseiller DreamKeys
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
        <div className="shadow-shadowDK rounded-[8px] sm:w-3/4">
          <div className="space-y-5 p-5">
            <div>
              <p className="text-greenDK text-xl">Notre devoir de conseil</p>
              <p className="text-greenDK text-xl">
                Situation économique et augmentation des impayés locataires
              </p>
            </div>
            <p>
              Dans cette période économique marquée par une forte inflation, le
              nombre d'impayés augmente rapidement, atteignant même 10% dans le
              parc social. Pour sécuriser vos revenus, nous vous conseillons de
              souscrire à notre assurance loyer impayé - également possible en
              cours de bail.
            </p>

            <Dialog>
              <DialogTrigger asChild>
                <button className="bg-greenDK mt-5 w-full rounded-full px-4 py-3 text-white">
                  Je me renseigne
                </button>
              </DialogTrigger>
              <DialogContent className="">
                <ModalUnpaidRentInsurance />
              </DialogContent>
            </Dialog>
          </div>
        </div>
      </div>
      <div className="flex justify-end">
        <button
          onClick={updateProfile}
          className="bg-greenDK mt-5 rounded-full px-4 py-2 text-white"
        >
          {loading
            ? 'Enregistrement en cours...'
            : 'Enregistrer les préférences'}
        </button>
      </div>

      <ContactModal
        openContactModal={openContactModal}
        setOpenContactModal={() => setOpenContactModal(!openContactModal)}
      />
    </>
  );
}

function MandateInformations({ mandateWithProperties, session }) {
  const router = useRouter();
  const numberOfProperties = mandateWithProperties.properties?.length;
  const [openMandateDetails, setOpenMandateDetails] = useState(false);
  const [openTenantSearchServiceDetails, setOpenTenantSearchServiceDetails] =
    useState(false);
  const [
    openRentalManagementServiceDetails,
    setOpenRentalManagementServiceDetails,
  ] = useState(false);
  const [
    openUnpaidRentInsurancServiceDetails,
    setOpenUnpaidRentInsurancServiceDetails,
  ] = useState(false);

  function displayTenantSearchServiceDescription(
    tenantSearchService: DreamKeysServicesStates,
  ) {
    if (
      mandateWithProperties.mandate_details.quote_tenant_search_service ===
      DreamKeysServicesStates.NOT_CHOSEN
    ) {
      return 'Offre non choisie';
    } else if (
      mandateWithProperties.mandate_details.quote_tenant_search_service ===
      DreamKeysServicesStates.STANDARD
    ) {
      return 'Offre standard 75% / location TTC';
    } else if (
      mandateWithProperties.mandate_details.quote_tenant_search_service ===
      DreamKeysServicesStates.PREMIUM
    ) {
      return 'Offre premium 100% / location TTC';
    }
  }

  function displayRentalManagementServiceDescription(
    rentalManagementService: DreamKeysServicesStates,
  ) {
    if (
      mandateWithProperties.mandate_details
        .quote_complete_rental_management_service ===
      DreamKeysServicesStates.NOT_CHOSEN
    ) {
      return 'Offre non choisie';
    } else if (
      mandateWithProperties.mandate_details
        .quote_complete_rental_management_service ===
      DreamKeysServicesStates.STANDARD
    ) {
      return 'Offre standard 3.9 % / mois TTC';
    } else if (
      mandateWithProperties.mandate_details
        .quote_complete_rental_management_service ===
      DreamKeysServicesStates.PREMIUM
    ) {
      return 'Offre premium 5.9 % / mois TTC';
    }
  }

  function displayUnpaidRentInsuranceServiceDescription(
    unpaidRentInsuranceService: DreamKeysServicesStates,
  ) {
    if (
      mandateWithProperties.mandate_details
        .quote_unpaid_rent_insurance_service ===
      DreamKeysServicesStates.NOT_CHOSEN
    ) {
      return 'Offre non choisie';
    } else if (
      mandateWithProperties.mandate_details
        .quote_unpaid_rent_insurance_service ===
      DreamKeysServicesStates.STANDARD
    ) {
      return 'Offre standard 2.5 % / mois TTC';
    }
  }

  return (
    <div className="flex flex-col">
      <div className="border-grayDK flex cursor-pointer items-center justify-between border-b px-3 py-3">
        <div className="space-y-1">
          <p className="text-black">
            Mandat n° {mandateWithProperties.mandate_id}
          </p>
          <p className="text-sm">
            {numberOfProperties} logement{numberOfProperties > 1 && 's'} associé
            {numberOfProperties > 1 && 's'}
          </p>
        </div>

        <Dialog open={openMandateDetails} onOpenChange={setOpenMandateDetails}>
          <DialogTrigger asChild>
            <button className="underline">Voir</button>
          </DialogTrigger>
          <DialogContent className="">
            <MandateDialogDetails
              mandateWithProperties={mandateWithProperties}
              session={session}
              closeDialog={() => {
                setOpenMandateDetails(false);
                window.location.reload();
                // router.refresh();
              }}
            />
          </DialogContent>
        </Dialog>
      </div>
      <div className="border-grayDK bg-grayDK/20 flex cursor-pointer items-center justify-between border-b px-3 py-3">
        <div className="space-y-1">
          <p className="text-black">IBAN</p>
          <p className="text-sm">
            {mandateWithProperties.mandate_details.iban}
          </p>
        </div>

        <Dialog open={openMandateDetails} onOpenChange={setOpenMandateDetails}>
          <DialogTrigger asChild>
            <button className="underline">Modifier</button>
          </DialogTrigger>
          <DialogContent className="">
            <MandateDialogDetails
              mandateWithProperties={mandateWithProperties}
              session={session}
              closeDialog={() => {
                setOpenMandateDetails(false);
                window.location.reload();
                // router.refresh();
              }}
            />
          </DialogContent>
        </Dialog>
      </div>
      <div className="border-grayDK bg-grayDK/20 flex cursor-pointer items-center justify-between border-b px-3 py-3">
        <div className="space-y-1">
          <p className="text-black">Recherche de locataire</p>
          <p className="text-sm">
            {displayTenantSearchServiceDescription(
              mandateWithProperties.mandate_details.quote_tenant_search_service,
            )}
          </p>
        </div>

        <Dialog
          open={openTenantSearchServiceDetails}
          onOpenChange={setOpenTenantSearchServiceDetails}
        >
          <DialogTrigger asChild>
            <button className="underline">Modifier</button>
          </DialogTrigger>
          <DialogContent className="">
            <TenantSearchServiceDialogDetails
              mandateWithProperties={mandateWithProperties}
              session={session}
              closeDialog={() => {
                setOpenTenantSearchServiceDetails(false);
                window.location.reload();
                // router.refresh();
              }}
            />
          </DialogContent>
        </Dialog>
      </div>
      <div className="border-grayDK bg-grayDK/20 flex cursor-pointer items-center justify-between border-b px-3 py-3">
        <div className="space-y-1">
          <p className="text-black">Gestion locative</p>
          <p className="text-sm">
            {displayRentalManagementServiceDescription(
              mandateWithProperties.mandate_details
                .quote_complete_rental_management_service,
            )}
          </p>
        </div>

        <Dialog
          open={openRentalManagementServiceDetails}
          onOpenChange={setOpenRentalManagementServiceDetails}
        >
          <DialogTrigger asChild>
            <button className="underline">Modifier</button>
          </DialogTrigger>
          <DialogContent className="">
            <RentalManagementServiceDialogDetails
              mandateWithProperties={mandateWithProperties}
              session={session}
              closeDialog={() => {
                setOpenRentalManagementServiceDetails(false);
                window.location.reload();
                // router.refresh();
              }}
            />
          </DialogContent>
        </Dialog>
      </div>
      <div className="border-grayDK bg-grayDK/20 flex cursor-pointer items-center justify-between border-b px-3 py-3">
        <div className="space-y-1">
          <p className="text-black">Assurance Loyers Impayés</p>
          <p className="text-sm">
            {displayUnpaidRentInsuranceServiceDescription(
              mandateWithProperties.mandate_details
                .quote_unpaid_rent_insurance_service,
            )}
          </p>
        </div>
        <Dialog
          open={openUnpaidRentInsurancServiceDetails}
          onOpenChange={setOpenUnpaidRentInsurancServiceDetails}
        >
          <DialogTrigger asChild>
            <button className="underline">Modifier</button>
          </DialogTrigger>
          <DialogContent className="">
            <UnpaidRentInsurancServiceDialogDetails
              mandateWithProperties={mandateWithProperties}
              session={session}
              closeDialog={() => {
                setOpenUnpaidRentInsurancServiceDetails(false);
                window.location.reload();
                // router.refresh();
              }}
            />
          </DialogContent>
        </Dialog>
      </div>
    </div>
  );
}

function MandateDialogDetails({ mandateWithProperties, session, closeDialog }) {
  const [iban, setIban] = useState(mandateWithProperties.mandate_details.iban);
  const [password, setPassword] = useState('');
  const [passwordError, setPasswordError] = useState(false);
  const [loading, setLoading] = useState(false);

  async function updateMandate() {
    setLoading(true);
    const isPasswordValid = await checkCurrentPassword();
    if (!isPasswordValid) {
      setLoading(false);
      return;
    }

    try {
      updateUserMandate({
        userId: session?.user?.id,
        updates: {
          iban: iban,
        },
        mandateId: mandateWithProperties.mandate_id,
      });

      toast({
        title: 'IBAN mis à jour',
      });

      setPassword('');
      setPasswordError(false);

      closeDialog();
    } catch (error) {
      toast({
        title:
          "Erreur lors de la mise à jour de l'IBAN. Veuillez réessayer ou nous contacter.",
        variant: 'orange',
      });
    } finally {
      setLoading(false);
    }
  }

  async function checkCurrentPassword() {
    try {
      const verifyPassword = await verifyUserPassword({ password: password });
      // console.log("verifyPassword: ", verifyPassword);
      if (!verifyPassword) {
        setPasswordError(true);
      }

      return verifyPassword;
    } catch (error) {
      console.log('error: ', error);
    }
  }

  return (
    <div className="h-full w-full">
      <div className="text-center">
        <p className="mb-3 text-xl font-semibold">
          Mandat n°{mandateWithProperties.mandate_id}
        </p>
      </div>
      <div className="px-3 py-5 text-sm sm:text-base">
        <div className="flex flex-col gap-10">
          <div>
            <h3 className="text-xl font-semibold">Détail du mandat</h3>

            <div>
              <Accordion type="single" collapsible className="w-full">
                <AccordionItem value="item-1">
                  <AccordionTrigger>Logements associés</AccordionTrigger>
                  <AccordionContent>
                    {mandateWithProperties.properties?.map((property, i) => (
                      <Link
                        href={`/user/owner/properties/${property.property_id}`}
                        key={`property-${property.address}-${property.property_id}`}
                        className={classNames(
                          'flex items-center justify-between gap-7 border-t px-4',
                          i < mandateWithProperties.properties.length - 1
                            ? 'py-4'
                            : 'pt-4',
                        )}
                      >
                        <div className="flex w-40 items-center justify-center">
                          {/* {property.property_medias?.length === 0 || !property.property_medias ? ( */}
                          {property.property_medias?.length === 0 ||
                          !property.property_medias ? (
                            <div className="text-grayDK flex flex-col items-center text-center">
                              <Cog6ToothIcon
                                className="text-grayDK h-6 w-6 shrink-0"
                                aria-hidden="true"
                              />
                              <h3 className="text-xs">
                                Annonce en cours de création par DreamKeys
                              </h3>
                            </div>
                          ) : (
                            <Image
                              src={getPropertyMediaSrc(
                                property.property_medias?.[0] as PropertyMedia,
                              )}
                              className="aspect-[4/3] h-full object-cover"
                              alt=""
                              width={500}
                              height={500}
                            />
                          )}
                        </div>

                        <div className="w-full">
                          {property.published ? (
                            <p className="bg-greenDK/20 text-greenDK w-fit px-2 py-1">
                              Complet
                            </p>
                          ) : (
                            <p className="bg-orangeDK/20 text-orangeDK w-fit px-2 py-1">
                              À compléter
                            </p>
                          )}
                          <p>
                            {property.number_of_rooms === '1'
                              ? 'Studio'
                              : 'T' + property.number_of_rooms}{' '}
                            - {property.surface}m2 - {property.rent}€
                          </p>
                          <p>{property.address}</p>
                        </div>
                        <ChevronRightIcon
                          className="text-grayDK h-6 w-6 shrink-0"
                          aria-hidden="true"
                        />
                      </Link>
                    ))}
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
            </div>
          </div>

          <div className="flex flex-col gap-5">
            <h3 className="text-xl font-semibold">IBAN associé</h3>
            <div>
              <p>Votre IBAN actuel est le suivant :</p>
              <p>{mandateWithProperties.mandate_details.iban}</p>
            </div>
          </div>
          <div className="space-y-2">
            <Label
              htmlFor="change-iban"
              className="text-right text-sm sm:text-base"
            >
              Modifier mon IBAN
            </Label>
            <Input
              name="change-iban"
              placeholder="FRXX XXXX XXXX XXXX XXXX XXX0 143"
              value={iban}
              onChange={(e) => setIban(e.target.value)}
              className="col-span-3 text-sm sm:text-base"
            />
          </div>
          <div className="space-y-2">
            <div>
              <Label
                htmlFor="password"
                className="text-right text-sm sm:text-base"
              >
                Mot de passe actuel
              </Label>
              <p className="text-sm">Obligatoire pour toute modification</p>
            </div>
            <Input
              name="password"
              type="password"
              placeholder="Mot de passe actuel"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="col-span-3 text-sm sm:text-base"
            />
            {passwordError && (
              <p className="text-sm text-red-500">Mot de passe incorrect</p>
            )}
          </div>
        </div>
      </div>
      <div className="w-full border-t px-4 pt-5">
        <button
          onClick={updateMandate}
          className="bg-greenDK w-full rounded-full py-3 text-white"
        >
          {loading
            ? 'Enregistrement en cours...'
            : 'Enregistrer les modifications'}
        </button>
      </div>
    </div>
  );
}

function TenantSearchServiceDialogDetails({
  mandateWithProperties,
  session,
  closeDialog,
}) {
  const [loading, setLoading] = useState(false);
  const [tenantSearchService, setTenantSearchService] = useState(
    mandateWithProperties.mandate_details.quote_tenant_search_service,
  );

  // useEffect(() => {
  //   console.log("TenantSearchServiceDialogDetails tenantSearchService", tenantSearchService);
  // }, [tenantSearchService]);

  async function updateMandate() {
    setLoading(true);

    try {
      updateUserMandate({
        userId: session?.user?.id,
        updates: {
          quote_tenant_search_service: tenantSearchService,
        },
        mandateId: mandateWithProperties.mandate_id,
      });

      toast({
        title: 'Votre offre a été mise à jour',
      });

      closeDialog();
    } catch (error) {
      toast({
        title:
          "Erreur lors de la mise à jour de l'offre. Veuillez réessayer ou nous contacter.",
        variant: 'orange',
      });
    } finally {
      setLoading(false);
    }
  }

  function notChosenIsNotSelectable() {
    if (
      mandateWithProperties.mandate_details.quote_tenant_search_service ===
      DreamKeysServicesStates.NOT_CHOSEN
    ) {
      return false;
    }

    return true;
  }

  function standardIsNotSelectable() {
    if (
      mandateWithProperties.mandate_details.quote_tenant_search_service ===
        DreamKeysServicesStates.NOT_CHOSEN ||
      mandateWithProperties.mandate_details.quote_tenant_search_service ===
        DreamKeysServicesStates.STANDARD
    ) {
      return false;
    }

    return true;
  }

  return (
    <div className="h-full w-full">
      <div className="text-center">
        <p className="mb-3 text-xl font-semibold">Recherche de locataire</p>
      </div>
      <div className="px-3 py-5 text-sm sm:text-base">
        <div className="flex flex-col gap-5">
          <div>
            <h3 className="text-xl font-semibold">Détail des offres</h3>
            <p className="text-sm">
              Découvrez le détail de nos offres pour la gestion de votre
              logement
            </p>
            <div>
              <Accordion type="single" collapsible className="w-full">
                <AccordionItem value="item-1">
                  <AccordionTrigger>
                    Mise en location de votre bien
                  </AccordionTrigger>
                  <AccordionContent>
                    <ScrollArea className="h-[300px]">
                      <div className="flex flex-col gap-5">
                        <div className="flex items-start gap-3">
                          <div className="mt-[9px] min-h-[5px] min-w-[5px] rounded-full bg-black" />
                          <div className="space-y-3">
                            <p className="leading-relaxed">
                              <strong>
                                Définition de votre projet avec un expert
                              </strong>{' '}
                              par mail et par rendez-vous téléphonique
                            </p>
                            <p>
                              Estimation de votre loyer, choix du type de
                              location et du régime fiscal optimal.
                            </p>
                          </div>
                        </div>
                        <div className="flex items-start gap-3">
                          <div className="mt-[9px] min-h-[5px] min-w-[5px] rounded-full bg-black" />
                          <div className="space-y-3">
                            <p className="leading-relaxed">
                              <strong>
                                Réalisation des diagnostics obligatoires
                              </strong>
                            </p>
                            <p>
                              Les diagnostics resteront à vos frais : la facture
                              des diagnostics sera déduite du premier loyer
                              encaissé.
                            </p>
                          </div>
                        </div>
                        <div className="flex items-start gap-3">
                          <div className="mt-[9px] min-h-[5px] min-w-[5px] rounded-full bg-black" />
                          <div className="space-y-3">
                            <p className="leading-relaxed">
                              <strong>
                                Reportage professionnel de votre logement
                              </strong>{' '}
                              (photos, vidéos HD, visite virtuelle)
                            </p>
                            <p>
                              Votre logement bénéficie d’une visite virtuelle à
                              360° et de visuels de haute qualité qui augmentent
                              l’intérêt des candidats pour votre logement de
                              plus de 70%. Cela permet également d’accélérer la
                              mise en location en faisant pré-visiter votre bien
                              en ligne.
                            </p>
                          </div>
                        </div>
                        <div className="flex items-start gap-3">
                          <div className="mt-[9px] min-h-[5px] min-w-[5px] rounded-full bg-black" />
                          <div className="space-y-3">
                            <p className="leading-relaxed">
                              <strong>Diffusion de votre annonce</strong> sur
                              les plus grandes plateformes immobilières et à nos
                              réseaux partenaires (expatriés, entreprises,
                              universités)
                            </p>
                            <p>
                              DreamKeys dispose d’emplacements premium sur
                              SeLoger, Leboncoin, Logic-Immo, Bien ici,
                              AvendreAlouer, Lacartedescolocs,…
                            </p>
                          </div>
                        </div>
                        <div className="flex items-start gap-3">
                          <div className="mt-[9px] min-h-[5px] min-w-[5px] rounded-full bg-black" />
                          <div className="space-y-3">
                            <p className="leading-relaxed">
                              <strong>
                                Mise à disposition d’un point relais
                              </strong>{' '}
                              pour déposer vos clés à proximité de votre
                              domicile ou du logement
                            </p>
                          </div>
                        </div>
                        <div className="flex items-start gap-3">
                          <div className="mt-[10px] min-h-[5px] min-w-[5px] rounded-full bg-black" />
                          <p className="leading-relaxed">
                            <span className="bg-greenDK/[0.2] text-greenDK px-2 py-1 text-xs">
                              Premium
                            </span>{' '}
                            <strong>Mise à disposition d’un coursier</strong>{' '}
                            pour nous remettre vos clés où vous le désirez
                          </p>
                        </div>
                        <div className="flex items-start gap-3">
                          <div className="mt-[10px] min-h-[5px] min-w-[5px] rounded-full bg-black" />
                          <div className="space-y-3">
                            <p className="leading-relaxed">
                              <span className="bg-greenDK/[0.2] text-greenDK px-2 py-1 text-xs">
                                Premium
                              </span>{' '}
                              <strong>
                                Si votre bien n’est pas en état d’être loué,
                              </strong>{' '}
                              DreamKeys peut se charger de sa remise en état
                              (travaux et ameublement) avant votre première
                              location
                            </p>
                            <p>
                              Des devis d’ameublement et/ou de travaux vous
                              seront soumis, et DreamKeys suivra et
                              réceptionnera le chantier sans frais additionnels.
                              Les travaux resteront à vos frais.
                            </p>
                          </div>
                        </div>
                        <div className="flex items-start gap-3">
                          <div className="mt-[10px] min-h-[5px] min-w-[5px] rounded-full bg-black" />
                          <div className="space-y-3">
                            <p className="leading-relaxed">
                              <span className="bg-greenDK/[0.2] text-greenDK px-2 py-1 text-xs">
                                Premium
                              </span>{' '}
                              <strong>
                                En cas de logement neuf en VEFA uniquement :
                              </strong>{' '}
                              représentation du propriétaire à la livraison du
                              bien.
                            </p>
                          </div>
                        </div>
                      </div>
                    </ScrollArea>
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
              <Accordion type="single" collapsible className="w-full">
                <AccordionItem value="item-1">
                  <AccordionTrigger>Visibilité</AccordionTrigger>
                  <AccordionContent>
                    <ScrollArea className="h-[300px]">
                      <div className="flex flex-col gap-5">
                        <div className="flex items-start gap-3">
                          <div className="mt-[9px] min-h-[5px] min-w-[5px] rounded-full bg-black" />
                          <div className="space-y-3">
                            <p className="leading-relaxed">
                              <strong>
                                Un boost offert sur SeLoger, leader des
                                plateformes immobilières en ligne
                              </strong>
                            </p>
                            <p>
                              Votre logement bénéficiera d’un emplacement en
                              tête de page et d’une présence dans la newsletter
                              SeLoger, d’une valeur de ~50€
                            </p>
                          </div>
                        </div>
                        <div className="flex items-start gap-3">
                          <div className="mt-[9px] min-h-[5px] min-w-[5px] rounded-full bg-black" />
                          <div className="space-y-3">
                            <p className="leading-relaxed">
                              <strong>
                                Annonce sur DreamKeys.com (~ 200 000 visites en
                                ligne / mois)
                              </strong>
                            </p>
                          </div>
                        </div>
                        <div className="flex items-start gap-3">
                          <div className="mt-[9px] min-h-[5px] min-w-[5px] rounded-full bg-black" />
                          <div className="space-y-3">
                            <p className="leading-relaxed">
                              <strong>
                                Réalisation des diagnostics obligatoires
                              </strong>
                            </p>
                          </div>
                        </div>
                        <div className="flex items-start gap-3">
                          <div className="mt-[9px] min-h-[5px] min-w-[5px] rounded-full bg-black" />
                          <div className="space-y-3">
                            <p className="leading-relaxed">
                              <strong>
                                Reportage professionnel de votre logement
                                (photos, vidéos HD, visite virtuelle)
                              </strong>
                            </p>
                          </div>
                        </div>
                        <div className="flex items-start gap-3">
                          <div className="mt-[10px] min-h-[5px] min-w-[5px] rounded-full bg-black" />
                          <div className="space-y-3">
                            <p className="leading-relaxed">
                              <span className="bg-greenDK/[0.2] text-greenDK px-2 py-1 text-xs">
                                Premium
                              </span>{' '}
                              <strong>
                                Diffusion de votre annonce sur les plus grandes
                                plateformes immobilières et à nos réseaux
                                partenaires (expatriés, entreprises,
                                universités)
                              </strong>
                            </p>
                          </div>
                        </div>
                        <div className="flex items-start gap-3">
                          <div className="mt-[10px] min-h-[5px] min-w-[5px] rounded-full bg-black" />
                          <div className="space-y-3">
                            <p className="leading-relaxed">
                              <span className="bg-greenDK/[0.2] text-greenDK px-2 py-1 text-xs">
                                Premium
                              </span>{' '}
                              <strong>
                                Mise en avant de votre annonce sur nos
                                emplacements les plus premiums sur DreamKeys.com
                              </strong>
                            </p>
                          </div>
                        </div>
                      </div>
                    </ScrollArea>
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
              <Accordion type="single" collapsible className="w-full">
                <AccordionItem value="item-1">
                  <AccordionTrigger>
                    Recherche de votre locataire
                  </AccordionTrigger>
                  <AccordionContent>
                    <ScrollArea className="">
                      <div className="flex flex-col gap-5">
                        <div className="flex items-start gap-3">
                          <div className="mt-[9px] min-h-[5px] min-w-[5px] rounded-full bg-black" />
                          <div className="space-y-3">
                            <p className="leading-relaxed">
                              <strong>
                                Dépôt des candidatures 7/7j et 24/24h
                              </strong>
                            </p>
                            <p>
                              Les locataires peuvent visiter et déposer leur
                              dossier en ligne à toute heure, notre plateforme
                              les guide.
                            </p>
                          </div>
                        </div>
                        <div className="flex items-start gap-3">
                          <div className="mt-[9px] min-h-[5px] min-w-[5px] rounded-full bg-black" />
                          <div className="space-y-3">
                            <p className="leading-relaxed">
                              <strong>
                                Vérification des dossiers des candidats
                              </strong>{' '}
                              par nos équipes et nos algorithmes de
                              certifications (ressources financières, garants,
                              authenticité des documents, vérification des
                              garanties financières)
                            </p>
                          </div>
                        </div>
                        <div className="flex items-start gap-3">
                          <div className="mt-[9px] min-h-[5px] min-w-[5px] rounded-full bg-black" />
                          <div className="space-y-3">
                            <p className="leading-relaxed">
                              <strong>
                                Proposition du meilleur profil locataire,
                                soumise à votre validation finale
                              </strong>
                            </p>
                            <p>
                              Vous pourrez suivre les candidatures que nous
                              pré-sélectionnerons et faire part de vos
                              préférences directement dans votre espace en
                              ligne.
                            </p>
                          </div>
                        </div>
                      </div>
                    </ScrollArea>
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
              <Accordion type="single" collapsible className="w-full">
                <AccordionItem value="item-1">
                  <AccordionTrigger>Location de votre bien</AccordionTrigger>
                  <AccordionContent>
                    <ScrollArea className="h-fit">
                      <div className="flex flex-col gap-5">
                        <div className="flex items-start gap-3">
                          <div className="mt-[9px] min-h-[5px] min-w-[5px] rounded-full bg-black" />
                          <div className="space-y-3">
                            <p className="leading-relaxed">
                              <strong>
                                Rédaction et signature des actes de caution
                                solidaires et des baux
                              </strong>
                            </p>
                            <p>
                              Les locataires peuvent visiter et déposer leur
                              dossier en ligne à toute heure, notre plateforme
                              les guide.
                            </p>
                          </div>
                        </div>
                        <div className="flex items-start gap-3">
                          <div className="mt-[9px] min-h-[5px] min-w-[5px] rounded-full bg-black" />
                          <div className="space-y-3">
                            <p className="leading-relaxed">
                              <strong>
                                Mise en place des garanties locataires
                              </strong>{' '}
                              (cautions solidaires, Garantie Loyer Impayé,
                              VISALE, …)
                            </p>
                          </div>
                        </div>
                        <div className="flex items-start gap-3">
                          <div className="mt-[9px] min-h-[5px] min-w-[5px] rounded-full bg-black" />
                          <div className="space-y-3">
                            <p className="leading-relaxed">
                              <strong>
                                Réalisation d’un état des lieux d’entrée digital
                                complet avec photos
                              </strong>
                            </p>
                          </div>
                        </div>
                      </div>
                    </ScrollArea>
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
            </div>
          </div>

          <div className="flex flex-col gap-5">
            <div>
              <h3 className="text-xl font-semibold">Choix de l'offre</h3>
              {/* {tenantSearchService === DreamKeysServicesStates.PREMIUM ? (
                <p className="text-orangeDK text-sm mt-2">
                  Engagement jusqu’au 24/04/24 Vous pouvez sélectionner un service supérieur, mais pas inférieur.
                </p>
              ) : null} */}
              <RadioGroup
                defaultValue={tenantSearchService}
                onValueChange={(value) => {
                  setTenantSearchService(value);
                }}
                className="mt-5 flex flex-col gap-5"
              >
                <div className="flex items-center space-x-4">
                  <RadioGroupItem
                    value={DreamKeysServicesStates.NOT_CHOSEN}
                    id="r1"
                    className="border-grayDK h-5 w-5"
                    disabled={notChosenIsNotSelectable()}
                  />
                  <Label
                    htmlFor="r1"
                    className={classNames(
                      tenantSearchService === DreamKeysServicesStates.NOT_CHOSEN
                        ? 'border-greenDK text-greenDK border'
                        : 'border-grayDK text-grayDK border',
                      'px-2 py-1 text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70',
                    )}
                  >
                    Ne pas souscrire
                  </Label>
                </div>
                <hr />
                <div className="flex items-center space-x-4">
                  <RadioGroupItem
                    value={DreamKeysServicesStates.STANDARD}
                    id="r2"
                    className="border-greenDK h-5 w-5"
                  />
                  <div className="flex flex-col gap-1">
                    <Label
                      htmlFor="r2"
                      className={classNames(
                        tenantSearchService === DreamKeysServicesStates.STANDARD
                          ? 'border-greenDK text-greenDK border'
                          : 'border-grayDK text-grayDK border',
                        'w-fit px-2 py-1 text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70',
                      )}
                    >
                      Offre Standard
                    </Label>
                    <p
                      className={classNames(
                        tenantSearchService === DreamKeysServicesStates.STANDARD
                          ? 'text-muted-foreground'
                          : 'text-grayDK',
                        'text-sm',
                      )}
                    >
                      75 % du loyer charges comprises TTC / location
                    </p>
                  </div>
                </div>
                <hr />
                <div className="flex items-center space-x-4">
                  <RadioGroupItem
                    value={DreamKeysServicesStates.PREMIUM}
                    id="r3"
                    className="border-greenDK h-5 w-5"
                    disabled={standardIsNotSelectable()}
                  />
                  <div className="flex flex-col gap-1">
                    <Label
                      htmlFor="r3"
                      className={classNames(
                        tenantSearchService === DreamKeysServicesStates.PREMIUM
                          ? 'border-greenDK text-greenDK border'
                          : 'border-grayDK text-grayDK border',
                        'w-fit px-2 py-1 text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70',
                      )}
                    >
                      Offre Premium
                    </Label>
                    <p
                      className={classNames(
                        tenantSearchService === DreamKeysServicesStates.PREMIUM
                          ? 'text-muted-foreground'
                          : 'text-grayDK',
                        'text-sm',
                      )}
                    >
                      100 % du loyer charges comprises TTC / location
                    </p>
                  </div>
                </div>
              </RadioGroup>
              {/* {tenantSearchService !== DreamKeysServicesStates.PREMIUM ? ( */}
              <p className="mt-4 border-t pt-5 text-sm">
                En optant pour une offre premium, vous vous engagez sur cette
                nouvelle offre
                <strong>pour un minimum de 12 mois</strong>
              </p>
              {/* ) : null} */}
            </div>
          </div>
        </div>
      </div>
      <div className="w-full border-t px-4 pt-5">
        <button
          onClick={updateMandate}
          className="bg-greenDK w-full rounded-full py-3 text-white"
        >
          {loading
            ? 'Enregistrement en cours...'
            : 'Enregistrer les modifications'}
        </button>
      </div>
    </div>
  );
}

function RentalManagementServiceDialogDetails({
  mandateWithProperties,
  session,
  closeDialog,
}) {
  const [loading, setLoading] = useState(false);
  const [rentalManagementService, setRentalManagementService] = useState(
    mandateWithProperties.mandate_details
      .quote_complete_rental_management_service,
  );

  // useEffect(() => {
  //   console.log("TenantSearchServiceDialogDetails tenantSearchService", tenantSearchService);
  // }, [tenantSearchService]);

  async function updateMandate() {
    setLoading(true);

    try {
      updateUserMandate({
        userId: session?.user?.id,
        updates: {
          quote_complete_rental_management_service: rentalManagementService,
        },
        mandateId: mandateWithProperties.mandate_id,
      });

      toast({
        title: 'Votre offre a été mise à jour',
      });

      closeDialog();
    } catch (error) {
      toast({
        title:
          "Erreur lors de la mise à jour de l'offre. Veuillez réessayer ou nous contacter.",
        variant: 'orange',
      });
    } finally {
      setLoading(false);
    }
  }

  function notChosenIsNotSelectable() {
    if (
      mandateWithProperties.mandate_details
        .quote_complete_rental_management_service ===
      DreamKeysServicesStates.NOT_CHOSEN
    ) {
      return false;
    }

    return true;
  }

  function standardIsNotSelectable() {
    if (
      mandateWithProperties.mandate_details
        .quote_complete_rental_management_service ===
        DreamKeysServicesStates.NOT_CHOSEN ||
      mandateWithProperties.mandate_details
        .quote_complete_rental_management_service ===
        DreamKeysServicesStates.STANDARD
    ) {
      return false;
    }

    return true;
  }

  return (
    <div className="h-full w-full">
      <div className="text-center">
        <p className="mb-3 text-xl font-semibold">Gestion locative</p>
      </div>
      <div className="px-3 py-5 text-sm sm:text-base">
        <div className="flex flex-col gap-5">
          <div>
            <h3 className="text-xl font-semibold">Détail des offres</h3>
            <p className="text-sm">
              Découvrez le détail de nos offres pour la gestion de votre
              logement
            </p>
            <div>
              <Accordion type="single" collapsible className="w-full">
                <AccordionItem value="item-1">
                  <AccordionTrigger>
                    Gestion administrative et comptable
                  </AccordionTrigger>
                  <AccordionContent>
                    <ScrollArea className="h-[300px]">
                      <div className="flex flex-col gap-5">
                        <div className="flex items-start gap-3">
                          <div className="mt-[9px] min-h-[5px] min-w-[5px] rounded-full bg-black" />
                          <div className="space-y-3">
                            <p className="leading-relaxed">
                              <strong>
                                Mise en place d’une relation de confiance
                              </strong>{' '}
                              avec un interlocuteur DreamKeys dédié pour votre
                              locataire
                            </p>
                            <p>
                              Contact par téléphone, WhatsApp et mail (temps
                              médian de réponse par mail : 24h)
                            </p>
                          </div>
                        </div>
                        <div className="flex items-start gap-3">
                          <div className="mt-[9px] min-h-[5px] min-w-[5px] rounded-full bg-black" />
                          <div className="space-y-3">
                            <p className="leading-relaxed">
                              <strong>
                                Avis d’échéance, quittance, révision des loyers
                                et régularisation des charges
                              </strong>
                            </p>
                            <p>
                              Votre loyer peut être révisé à la hausse une fois
                              par an selon un indice publié par l’INSEE.
                            </p>
                          </div>
                        </div>
                        <div className="flex items-start gap-3">
                          <div className="mt-[9px] min-h-[5px] min-w-[5px] rounded-full bg-black" />
                          <div className="space-y-3">
                            <p className="leading-relaxed">
                              <strong>Aide à la déclaration fiscale,</strong>{' '}
                              assistance pour les formalités administratives,
                              mise à disposition d’un récapitulatif annuel des
                              encaissements et des frais.
                            </p>
                          </div>
                        </div>
                        <div className="flex items-start gap-3">
                          <div className="mt-[9px] min-h-[5px] min-w-[5px] rounded-full bg-black" />
                          <div className="space-y-3">
                            <p className="leading-relaxed">
                              <strong>
                                Encaissement et reversement mensuel des loyers
                                en 7 jours ouvrés
                              </strong>
                            </p>
                            <p>Contre 20 à 25 jours en agence classique.</p>
                          </div>
                        </div>
                        <div className="flex items-start gap-3">
                          <div className="mt-[9px] min-h-[5px] min-w-[5px] rounded-full bg-black" />
                          <div className="space-y-3">
                            <p className="leading-relaxed">
                              <strong>Espace en ligne</strong> pour suivre vos
                              flux financiers en temps réel
                            </p>
                            <p>
                              Compte-rendus mensuels et alertes SMS (en cas de
                              versement, retard de paiement ou intervention
                              nécessaire)
                            </p>
                          </div>
                        </div>
                        <div className="flex items-start gap-3">
                          <div className="mt-[9px] min-h-[5px] min-w-[5px] rounded-full bg-black" />
                          <div className="space-y-3">
                            <p className="leading-relaxed">
                              <strong>
                                Exportation de vos comptes, encaissements et
                                décaissements au format Excel
                              </strong>
                            </p>
                          </div>
                        </div>
                        <div className="flex items-start gap-3">
                          <div className="mt-[9px] min-h-[5px] min-w-[5px] rounded-full bg-black" />
                          <div className="space-y-3">
                            <p className="leading-relaxed">
                              <strong>
                                Vérification de la conformité des différentes
                                assurances
                              </strong>{' '}
                              (propriétaires et locataires)
                            </p>
                          </div>
                        </div>
                        <div className="flex items-start gap-3">
                          <div className="mt-[9px] min-h-[5px] min-w-[5px] rounded-full bg-black" />
                          <div className="space-y-3">
                            <p className="leading-relaxed">
                              <strong>
                                Déclaration des nouveaux locataires
                              </strong>{' '}
                              au Trésor Public
                            </p>
                            <p>
                              La taxe d’habitation est à la charge du locataire
                              s’il occupe le logement au 1er janvier de l’année
                              concernée. Si le logement était loué à cette
                              période, DreamKeys enverra une attestation de
                              location pour que vous puissiez être exonéré.e de
                              cette taxe.
                            </p>
                          </div>
                        </div>
                        <div className="flex items-start gap-3">
                          <div className="mt-[9px] min-h-[5px] min-w-[5px] rounded-full bg-black" />
                          <p className="leading-relaxed">
                            <strong>Traitement des dépôts de garantie</strong>{' '}
                            (reversés directement au propriétaire)
                          </p>
                        </div>
                        <div className="flex items-start gap-3">
                          <div className="mt-[9px] min-h-[5px] min-w-[5px] rounded-full bg-black" />
                          <p className="leading-relaxed">
                            <strong>Relation avec le syndic</strong> en cas
                            d’incident dans le logement
                          </p>
                        </div>
                        <div className="flex items-start gap-3">
                          <div className="mt-[9px] min-h-[5px] min-w-[5px] rounded-full bg-black" />
                          <p className="leading-relaxed">
                            <strong>Gestion des avenants</strong>
                          </p>
                        </div>
                        <div className="flex items-start gap-3">
                          <div className="mt-[10px] min-h-[5px] min-w-[5px] rounded-full bg-black" />
                          <div className="space-y-3">
                            <p className="leading-relaxed">
                              <span className="bg-greenDK/[0.2] text-greenDK px-2 py-1 text-xs">
                                Premium
                              </span>{' '}
                              <strong>Gestion et paiement des charges</strong>{' '}
                              de copropriété
                            </p>
                            <p>
                              Indication des fonds travaux pris, modificatifs et
                              réception des décomptes annuels de charges.
                            </p>
                          </div>
                        </div>
                        <div className="flex items-start gap-3">
                          <div className="mt-[10px] min-h-[5px] min-w-[5px] rounded-full bg-black" />
                          <div className="space-y-3">
                            <p className="leading-relaxed">
                              <span className="bg-greenDK/[0.2] text-greenDK px-2 py-1 text-xs">
                                Premium
                              </span>{' '}
                              <strong>
                                Prise en compte de votre régime fiscal et
                                création d'un document d'aide à la déclaration
                                d'impôt. Pour les régimes le nécessitant, mise
                                en relation avec un expert comptable à un tarif
                                préférentiel
                              </strong>
                            </p>
                          </div>
                        </div>
                      </div>
                    </ScrollArea>
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
              <Accordion type="single" collapsible className="w-full">
                <AccordionItem value="item-1">
                  <AccordionTrigger>
                    Maintenance et assistance technique
                  </AccordionTrigger>
                  <AccordionContent>
                    <ScrollArea className="">
                      <div className="flex flex-col gap-5">
                        <div className="flex items-start gap-3">
                          <div className="mt-[9px] min-h-[5px] min-w-[5px] rounded-full bg-black" />
                          <div className="space-y-3">
                            <p className="leading-relaxed">
                              <strong>Réseau d’artisans professionnels</strong>{' '}
                              et sélectionnés par nos soins
                            </p>
                          </div>
                        </div>
                        <div className="flex items-start gap-3">
                          <div className="mt-[9px] min-h-[5px] min-w-[5px] rounded-full bg-black" />
                          <div className="space-y-3">
                            <p className="leading-relaxed">
                              <strong>
                                Gestion de la relation avec les compagnies
                                d’assurance en cas de sinistre
                              </strong>{' '}
                              (dégât des eaux et suivi des travaux)
                            </p>
                          </div>
                        </div>
                        <div className="flex items-start gap-3">
                          <div className="mt-[9px] min-h-[5px] min-w-[5px] rounded-full bg-black" />
                          <div className="space-y-3">
                            <p className="leading-relaxed">
                              <strong>
                                Gestion des travaux jusqu’à 2 000 € TTC avec
                                votre accord
                              </strong>
                            </p>
                            <p>
                              Au-delà, ces chantiers sont soumis à discussion
                              avec le propriétaire, et des frais s’appliqueront
                              pour en assurer la gestion.
                            </p>
                          </div>
                        </div>
                        <div className="flex items-start gap-3">
                          <div className="mt-[10px] min-h-[5px] min-w-[5px] rounded-full bg-black" />
                          <div className="space-y-3">
                            <p className="leading-relaxed">
                              <span className="bg-greenDK/[0.2] text-greenDK px-2 py-1 text-xs">
                                Premium
                              </span>{' '}
                              <strong>
                                Suivi et réception de chantiers supérieurs à 2
                                000 € TTC,
                              </strong>{' '}
                              sans frais additionnels
                            </p>
                          </div>
                        </div>
                      </div>
                    </ScrollArea>
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
              <Accordion type="single" collapsible className="w-full">
                <AccordionItem value="item-1">
                  <AccordionTrigger>En cas d’impayé de loyer</AccordionTrigger>
                  <AccordionContent>
                    <ScrollArea className="">
                      <div className="flex flex-col gap-5">
                        <div className="flex items-start gap-3">
                          <div className="mt-[9px] min-h-[5px] min-w-[5px] rounded-full bg-black" />
                          <div className="space-y-3">
                            <p className="leading-relaxed">
                              <strong>
                                Relances simples (email et téléphone) puis
                                relances par lettre recommandée
                              </strong>
                            </p>
                          </div>
                        </div>
                        <div className="flex items-start gap-3">
                          <div className="mt-[9px] min-h-[5px] min-w-[5px] rounded-full bg-black" />
                          <div className="space-y-3">
                            <p className="leading-relaxed">
                              <strong>
                                Gestion de la relation avec les assureurs
                                (notamment Garantie Loyers Impayés, garantie
                                Visale et notre partenaire GarantMe)
                              </strong>{' '}
                            </p>
                          </div>
                        </div>
                        <div className="flex items-start gap-3">
                          <div className="mt-[10px] min-h-[5px] min-w-[5px] rounded-full bg-black" />
                          <div className="space-y-3">
                            <p className="leading-relaxed">
                              <span className="bg-greenDK/[0.2] text-greenDK px-2 py-1 text-xs">
                                Premium
                              </span>{' '}
                              <strong>
                                Gestion intégrale des contentieux de loyer :
                              </strong>{' '}
                              huissier, commandement de payer, assignation et
                              présence au tribunal
                            </p>
                          </div>
                        </div>
                      </div>
                    </ScrollArea>
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
              <Accordion type="single" collapsible className="w-full">
                <AccordionItem value="item-1">
                  <AccordionTrigger>Membre du Club DreamKeys</AccordionTrigger>
                  <AccordionContent>
                    <ScrollArea className="h-[300px]">
                      <div className="flex flex-col gap-5">
                        <div className="flex items-start gap-3">
                          <div className="mt-[10px] min-h-[5px] min-w-[5px] rounded-full bg-black" />
                          <div className="space-y-3">
                            <p className="leading-relaxed">
                              <span className="bg-greenDK/[0.2] text-greenDK px-2 py-1 text-xs">
                                Premium
                              </span>{' '}
                              <strong>
                                {' '}
                                Bénéficiez de réductions dans notre réseau de
                                partenaires
                              </strong>
                            </p>
                            <div>
                              <p>
                                <strong>
                                  Assurance Propriétaire Non Occupant :
                                </strong>{' '}
                                - 10 %
                              </p>
                              <p>
                                <strong>Liasse fiscale :</strong> 300 €
                                (accompagnement par un expert comptable pour
                                votre fiscalité immobilière)
                              </p>
                              <p>
                                <strong>Chasse immobilière :</strong> - 10 %
                                (accompagnement par un chasseur immobilier dans
                                votre projet d’investissement)
                              </p>
                              <p>
                                <strong>Ameublement :</strong> - 10 %
                                (partenaires qualifiés qui vous seront présentés
                                par votre conseiller)
                              </p>
                            </div>
                          </div>
                        </div>
                        <div className="flex items-start gap-3">
                          <div className="mt-[10px] min-h-[5px] min-w-[5px] rounded-full bg-black" />
                          <div className="space-y-3">
                            <p className="leading-relaxed">
                              <span className="bg-greenDK/[0.2] text-greenDK px-2 py-1 text-xs">
                                Premium
                              </span>{' '}
                              <strong>Accompagnement investisseur :</strong>{' '}
                              recevez en avant-première les annonces des membres
                              vendant leur logement
                            </p>
                          </div>
                        </div>
                        <div className="flex items-start gap-3">
                          <div className="mt-[10px] min-h-[5px] min-w-[5px] rounded-full bg-black" />
                          <div className="space-y-3">
                            <p className="leading-relaxed">
                              <span className="bg-greenDK/[0.2] text-greenDK px-2 py-1 text-xs">
                                Premium
                              </span>{' '}
                              <strong>
                                Faites bénéficier à votre locataire de
                                réductions partenaires (électricité, gaz,
                                assurance MRH, …)
                              </strong>
                            </p>
                          </div>
                        </div>
                        <div className="flex items-start gap-3">
                          <div className="mt-[10px] min-h-[5px] min-w-[5px] rounded-full bg-black" />
                          <div className="space-y-3">
                            <p className="leading-relaxed">
                              <span className="bg-greenDK/[0.2] text-greenDK px-2 py-1 text-xs">
                                Premium
                              </span>{' '}
                              <strong>
                                En cas de départ de votre locataire en moins de
                                6 mois :
                              </strong>{' '}
                              nouvelle mise en location offerte
                            </p>
                          </div>
                        </div>
                      </div>
                    </ScrollArea>
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
            </div>
          </div>

          <div className="flex flex-col gap-5">
            <div>
              <h3 className="text-xl font-semibold">Choix de l'offre</h3>
              <RadioGroup
                defaultValue={rentalManagementService}
                onValueChange={(value) => {
                  setRentalManagementService(value);
                }}
                className="mt-5 flex flex-col gap-5"
              >
                <div className="flex items-center space-x-4">
                  <RadioGroupItem
                    value={DreamKeysServicesStates.NOT_CHOSEN}
                    id="r1"
                    className="border-grayDK h-5 w-5"
                    disabled={notChosenIsNotSelectable()}
                  />
                  <Label
                    htmlFor="r1"
                    className={classNames(
                      rentalManagementService ===
                        DreamKeysServicesStates.NOT_CHOSEN
                        ? 'border-greenDK text-greenDK border'
                        : 'border-grayDK text-grayDK border',
                      'px-2 py-1 text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70',
                    )}
                  >
                    Ne pas souscrire
                  </Label>
                </div>
                <hr />
                <div className="flex items-center space-x-4">
                  <RadioGroupItem
                    value={DreamKeysServicesStates.STANDARD}
                    id="r2"
                    className="border-greenDK h-5 w-5"
                    disabled={standardIsNotSelectable()}
                  />
                  <div className="flex flex-col gap-1">
                    <Label
                      htmlFor="r2"
                      className={classNames(
                        rentalManagementService ===
                          DreamKeysServicesStates.STANDARD
                          ? 'border-greenDK text-greenDK border'
                          : 'border-grayDK text-grayDK border',
                        'w-fit px-2 py-1 text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70',
                      )}
                    >
                      Offre Standard
                    </Label>
                    <p
                      className={classNames(
                        rentalManagementService ===
                          DreamKeysServicesStates.STANDARD
                          ? 'text-muted-foreground'
                          : 'text-grayDK',
                        'text-sm',
                      )}
                    >
                      3.9 % du loyer charges comprises TTC / mois
                    </p>
                  </div>
                </div>
                <hr />
                <div className="flex items-center space-x-4">
                  <RadioGroupItem
                    value={DreamKeysServicesStates.PREMIUM}
                    id="r3"
                    className="border-greenDK h-5 w-5"
                  />
                  <div className="flex flex-col gap-1">
                    <Label
                      htmlFor="r3"
                      className={classNames(
                        rentalManagementService ===
                          DreamKeysServicesStates.PREMIUM
                          ? 'border-greenDK text-greenDK border'
                          : 'border-grayDK text-grayDK border',
                        'w-fit px-2 py-1 text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70',
                      )}
                    >
                      Offre Premium
                    </Label>
                    <p
                      className={classNames(
                        rentalManagementService ===
                          DreamKeysServicesStates.PREMIUM
                          ? 'text-muted-foreground'
                          : 'text-grayDK',
                        'text-sm',
                      )}
                    >
                      5,9 % du loyer charges comprises TTC / mois
                    </p>
                  </div>
                </div>
              </RadioGroup>
            </div>
          </div>
        </div>
      </div>
      <div className="w-full border-t px-4 pt-5">
        <button
          onClick={updateMandate}
          className="bg-greenDK w-full rounded-full py-3 text-white"
        >
          {loading
            ? 'Enregistrement en cours...'
            : 'Enregistrer les modifications'}
        </button>
      </div>
    </div>
  );
}

function UnpaidRentInsurancServiceDialogDetails({
  mandateWithProperties,
  session,
  closeDialog,
}) {
  const [loading, setLoading] = useState(false);
  const [unpaidRentInsurance, setUnpaidRentInsurance] = useState(
    mandateWithProperties.mandate_details.quote_unpaid_rent_insurance_service,
  );

  // useEffect(() => {
  //   console.log("TenantSearchServiceDialogDetails tenantSearchService", tenantSearchService);
  // }, [tenantSearchService]);

  async function updateMandate() {
    setLoading(true);

    try {
      updateUserMandate({
        userId: session?.user?.id,
        updates: {
          quote_unpaid_rent_insurance_service: unpaidRentInsurance,
        },
        mandateId: mandateWithProperties.mandate_id,
      });

      toast({
        title: 'Votre offre a été mise à jour',
      });

      closeDialog();
    } catch (error) {
      toast({
        title:
          "Erreur lors de la mise à jour de l'offre. Veuillez réessayer ou nous contacter.",
        variant: 'orange',
      });
    } finally {
      setLoading(false);
    }
  }

  function notChosenIsNotSelectable() {
    if (
      mandateWithProperties.mandate_details
        .quote_unpaid_rent_insurance_service ===
      DreamKeysServicesStates.NOT_CHOSEN
    ) {
      return false;
    }

    return true;
  }

  return (
    <div className="h-full w-full">
      <div className="text-center">
        <p className="mb-3 text-xl font-semibold">Assurance Loyers Impayés</p>
      </div>
      <div className="px-3 py-5 text-sm sm:text-base">
        <div className="flex flex-col gap-5">
          <div>
            <h3 className="text-xl font-semibold">Détail des offres</h3>
            <p className="text-sm">
              Découvrez le détail de nos offres pour la gestion de votre
              logement
            </p>
            <div>
              <Accordion type="single" collapsible className="w-full">
                <AccordionItem value="item-1">
                  <AccordionTrigger>Assurance de votre bien</AccordionTrigger>
                  <AccordionContent>
                    <ScrollArea className="">
                      <div className="flex flex-col gap-5">
                        <div className="flex items-start gap-3">
                          <div className="mt-[9px] min-h-[5px] min-w-[5px] rounded-full bg-black" />
                          <div className="space-y-3">
                            <p className="leading-relaxed">
                              <strong>
                                Souscription d'un contrat avec notre partenaire
                                Mila
                              </strong>
                            </p>
                          </div>
                        </div>
                        <div className="flex items-start gap-3">
                          <div className="mt-[9px] min-h-[5px] min-w-[5px] rounded-full bg-black" />
                          <div className="space-y-3">
                            <p className="leading-relaxed">
                              <strong>
                                Présentation et validation des dossiers locatifs
                                avec Mila
                              </strong>
                            </p>
                          </div>
                        </div>
                        <div className="flex items-start gap-3">
                          <div className="mt-[9px] min-h-[5px] min-w-[5px] rounded-full bg-black" />
                          <div className="space-y-3">
                            <p className="leading-relaxed">
                              <strong>
                                Remboursement dès la fin de premier mois
                                constaté d'impayé et prise en charge du mois en
                                cours
                              </strong>
                            </p>
                          </div>
                        </div>
                      </div>
                    </ScrollArea>
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
              <Accordion type="single" collapsible className="w-full">
                <AccordionItem value="item-1">
                  <AccordionTrigger>Plafonds</AccordionTrigger>
                  <AccordionContent>
                    <ScrollArea className="">
                      <div className="flex flex-col gap-5">
                        <div className="flex items-start gap-3">
                          <div className="mt-[9px] min-h-[5px] min-w-[5px] rounded-full bg-black" />
                          <div className="space-y-3">
                            <p className="leading-relaxed">
                              <strong>Loyers impayés :</strong> aucune limite de
                              montant ni de durée (sans franchise)
                            </p>
                          </div>
                        </div>
                        <div className="flex items-start gap-3">
                          <div className="mt-[9px] min-h-[5px] min-w-[5px] rounded-full bg-black" />
                          <div className="space-y-3">
                            <p className="leading-relaxed">
                              <strong>Détériorations immobilières :</strong> 10
                              000€ par sinistre et par lot (sans franchise)
                            </p>
                          </div>
                        </div>
                        <div className="flex items-start gap-3">
                          <div className="mt-[9px] min-h-[5px] min-w-[5px] rounded-full bg-black" />
                          <div className="space-y-3">
                            <p className="leading-relaxed">
                              <strong>Protection juridique :</strong> 16 000€
                              TTC maximum (200€ de franchise)
                            </p>
                          </div>
                        </div>
                        <div className="flex items-start gap-3">
                          <div className="mt-[9px] min-h-[5px] min-w-[5px] rounded-full bg-black" />
                          <div className="space-y-3">
                            <p className="leading-relaxed">
                              <strong>Taux d’effort locataire :</strong> maximum
                              40%
                            </p>
                          </div>
                        </div>
                      </div>
                    </ScrollArea>
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
            </div>
          </div>

          <div className="flex flex-col gap-5">
            <div>
              <h3 className="text-xl font-semibold">Choix de l'offre</h3>
              <RadioGroup
                defaultValue={unpaidRentInsurance}
                onValueChange={(value) => {
                  setUnpaidRentInsurance(value);
                }}
                className="mt-5 flex flex-col gap-5"
              >
                <div className="flex items-center space-x-4">
                  <RadioGroupItem
                    value={DreamKeysServicesStates.NOT_CHOSEN}
                    id="r1"
                    className="border-grayDK h-5 w-5"
                    disabled={notChosenIsNotSelectable()}
                  />
                  <Label
                    htmlFor="r1"
                    className={classNames(
                      unpaidRentInsurance === DreamKeysServicesStates.NOT_CHOSEN
                        ? 'border-greenDK text-greenDK border'
                        : 'border-grayDK text-grayDK border',
                      'px-2 py-1 text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70',
                    )}
                  >
                    Ne pas souscrire
                  </Label>
                </div>
                <hr />
                <div className="flex items-center space-x-4">
                  <RadioGroupItem
                    value={DreamKeysServicesStates.STANDARD}
                    id="r2"
                    className="border-greenDK h-5 w-5"
                  />
                  <div className="flex flex-col gap-1">
                    <Label
                      htmlFor="r2"
                      className={classNames(
                        unpaidRentInsurance === DreamKeysServicesStates.STANDARD
                          ? 'border-greenDK text-greenDK border'
                          : 'border-grayDK text-grayDK border',
                        'w-fit px-2 py-1 text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70',
                      )}
                    >
                      Offre Standard
                    </Label>
                    <p
                      className={classNames(
                        unpaidRentInsurance === DreamKeysServicesStates.STANDARD
                          ? 'text-muted-foreground'
                          : 'text-grayDK',
                        'text-sm',
                      )}
                    >
                      2.5 % du loyer charges comprises TTC / mois
                    </p>
                  </div>
                </div>
              </RadioGroup>
            </div>
          </div>
        </div>
      </div>
      <div className="w-full border-t px-4 pt-5">
        <button
          onClick={updateMandate}
          className="bg-greenDK w-full rounded-full py-3 text-white"
        >
          {loading
            ? 'Enregistrement en cours...'
            : 'Enregistrer les modifications'}
        </button>
      </div>
    </div>
  );
}

function ModalUnpaidRentInsurance() {
  return (
    <div className="h-full w-full">
      <div className="text-center">
        <p className="mb-3 text-xl font-semibold">Assurance Loyers Impayés</p>
      </div>
      <div className="px-3 py-5 text-sm sm:text-base">
        <div className="flex flex-col gap-5">
          <div>
            <h3 className="text-xl font-semibold">Détail des offres</h3>
            <p className="text-sm">
              Découvrez le détail de nos offres pour la gestion de votre
              logement
            </p>
            <div>
              <Accordion
                type="single"
                collapsible
                className="w-full"
                defaultValue="item-1"
              >
                <AccordionItem value="item-1">
                  <AccordionTrigger>Assurance de votre bien</AccordionTrigger>
                  <AccordionContent>
                    <ScrollArea className="">
                      <div className="flex flex-col gap-5">
                        <div className="flex items-start gap-3">
                          <div className="mt-[9px] min-h-[5px] min-w-[5px] rounded-full bg-black" />
                          <div className="space-y-3">
                            <p className="leading-relaxed">
                              <strong>
                                Souscription d'un contrat avec notre partenaire
                                Mila
                              </strong>
                            </p>
                          </div>
                        </div>
                        <div className="flex items-start gap-3">
                          <div className="mt-[9px] min-h-[5px] min-w-[5px] rounded-full bg-black" />
                          <div className="space-y-3">
                            <p className="leading-relaxed">
                              <strong>
                                Présentation et validation des dossiers locatifs
                                avec Mila
                              </strong>
                            </p>
                          </div>
                        </div>
                        <div className="flex items-start gap-3">
                          <div className="mt-[9px] min-h-[5px] min-w-[5px] rounded-full bg-black" />
                          <div className="space-y-3">
                            <p className="leading-relaxed">
                              <strong>
                                Remboursement dès la fin de premier mois
                                constaté d'impayé et prise en charge du mois en
                                cours
                              </strong>
                            </p>
                          </div>
                        </div>
                      </div>
                    </ScrollArea>
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
              <Accordion type="single" collapsible className="w-full">
                <AccordionItem value="item-1">
                  <AccordionTrigger>Plafonds</AccordionTrigger>
                  <AccordionContent>
                    <ScrollArea className="">
                      <div className="flex flex-col gap-5">
                        <div className="flex items-start gap-3">
                          <div className="mt-[9px] min-h-[5px] min-w-[5px] rounded-full bg-black" />
                          <div className="space-y-3">
                            <p className="leading-relaxed">
                              <strong>Loyers impayés :</strong> aucune limite de
                              montant ni de durée (sans franchise)
                            </p>
                          </div>
                        </div>
                        <div className="flex items-start gap-3">
                          <div className="mt-[9px] min-h-[5px] min-w-[5px] rounded-full bg-black" />
                          <div className="space-y-3">
                            <p className="leading-relaxed">
                              <strong>Détériorations immobilières :</strong> 10
                              000€ par sinistre et par lot (sans franchise)
                            </p>
                          </div>
                        </div>
                        <div className="flex items-start gap-3">
                          <div className="mt-[9px] min-h-[5px] min-w-[5px] rounded-full bg-black" />
                          <div className="space-y-3">
                            <p className="leading-relaxed">
                              <strong>Protection juridique :</strong> 16 000€
                              TTC maximum (200€ de franchise)
                            </p>
                          </div>
                        </div>
                        <div className="flex items-start gap-3">
                          <div className="mt-[9px] min-h-[5px] min-w-[5px] rounded-full bg-black" />
                          <div className="space-y-3">
                            <p className="leading-relaxed">
                              <strong>Taux d’effort locataire :</strong> maximum
                              40%
                            </p>
                          </div>
                        </div>
                      </div>
                    </ScrollArea>
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
