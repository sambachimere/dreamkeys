"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import { ClockIcon, XMarkIcon } from "@heroicons/react/24/outline";
import { CalendarIcon } from "lucide-react";
import Link from "next/link";
import { User } from "@supabase/supabase-js";
import { fr } from "date-fns/locale";
import { format } from "date-fns";
import { useQuery } from "@tanstack/react-query";

import { Modal } from "@/components/ui/custom/modals/modal";
import { Separator } from "@/components/ui/separator";
import { Card } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { AlternateFooter } from "@/components/views/website/alternate-footer";
import { toast } from "@/components/ui/use-toast";
import { ApplicationStatuses } from "@/types/database/application-statuses";
import { cn } from "@/lib/utils";
import { TenantFiles } from "@/services/client/tenant-files-service";
import { AppartmentGalerySummary } from "@/components/views/appartments/appartment-details/appartment-galery-summary";
import { usePropertiesStore } from "@/stores/properties/properties-store";
import { PropertyFeeDetails } from "@/components/views/appartments/appartment-details/property-fee-details";
import { PropertyEnergyCosts } from "@/components/views/appartments/appartment-details/property-energy-costs";
import { PropertyCharacteristics } from "@/components/views/appartments/appartment-details/property-characteristics";
import { PropertyGeneralFeatures } from "@/types/database/Properties/PropertyGeneralFeatures";
import { PropertyAssetsList } from "@/components/views/appartments/appartment-details/property-assets";
import { PropertyGeoCoords } from "@/types/database/Properties/PropertyGeoCoords";
import { PropertySmallCard } from "@/components/views/properties/property-small-card";
import { LatLngBounds } from "@/types/core/map/lat-lng-bounds";
import { metersToCoordDegs } from "@/lib/geo-coords/geo-coords-utils";
import { Profiles } from "@/services/client/profile-service";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { PublicMediaFile } from "@/types/database/storage/public-media-storage";
import { applicationsServiceClient } from "@/services/supabase/applications/applications-service-client";
import { Properties } from "@/services/supabase/properties/properties-service";
import { propertiesServiceClient } from "@/services/supabase/properties/properties-service-client";
import { Applications } from "@/services/supabase/applications/applications-service";
import { formatCurrency, formatSurface } from "@/lib/formatters";

const PropertyMapLocation = dynamic(
  () => import("@/components/views/appartments/appartment-details/property-map-location"),
  {
    ssr: false,
    loading: () => <Skeleton className="h-[360px] w-full rounded-2xl sm:h-[420px]" />,
  },
);

const AVAILABILITY_LABELS: Record<string, string> = {
  NOW: "Disponible immédiatement",
  LESS_THAN_A_MONTH: "Disponible sous un mois",
  IN_THREE_MONTHS: "Disponible sous 3\u00A0mois",
  LATER: "Disponibilité ultérieure",
};

function formatAvailability(availability?: string | null): string {
  if (!availability) return "Disponibilité sur demande";
  return AVAILABILITY_LABELS[availability.toUpperCase()] || `Disponibilité : ${availability.toLowerCase()}`;
}

/** In meters */
const NEARBY_PROPERTIES_RADIUS = 2000;

export type AppartementProps = {
  children?: React.ReactNode;
  user: User;
  property: Properties["Row"];
  profile: Profiles["Row"];
  tenantFile: TenantFiles["Row"];
  application: Applications["Row"];
  propertyPublicMediaFile?: PublicMediaFile[];
};

export function Appartement({
  user,
  property,
  profile,
  tenantFile,
  application,
  propertyPublicMediaFile = [],
}: AppartementProps) {
  const propertyGeneralFeatures = property?.general_features as PropertyGeneralFeatures;

  const [, setSelectedProperty] = usePropertiesStore((state) => [
    state.selectedProperty,
    state.setSelectedProperty,
  ]);

  const [applicationData, setApplicationData] = useState(application);
  const [showApplicationModal, setShowApplicationModal] = useState(false);
  const [mapBounds, setMapBounds] = useState<any>(null);
  const [nearbyProperties, setNearbyProperties] = useState<Properties["Row"][]>([]);
  const [isPropertyOccupied, setIsPropertyOccupied] = useState(Boolean(property?.is_rented));

  const ongoingApplicationQuery = useQuery({
    queryKey: ["ongoingApplication", property?.property_id, user?.id],
    queryFn: async function hasOngoingTenantship() {
      return await applicationsServiceClient.getOngoingApplicationByTenantFileId({
        tenantFileId: tenantFile?.tenant_file_id,
      });
    },
    enabled: Boolean(user?.id && tenantFile?.tenant_file_id),
  });

  useEffect(() => {
    if (!property) return;

    setSelectedProperty(property);
    initIsPropertyOccupied();
  }, [property]);

  useEffect(() => {
    if (!mapBounds) return;
    getNearbyProperties();
  }, [mapBounds]);

  async function initIsPropertyOccupied() {
    const isOccupied = await propertiesServiceClient.getIsCurrentPropertyOccupied({ propertyId: property.property_id });
    setIsPropertyOccupied(isOccupied);
  }

  async function getNearbyProperties() {
    const currentPropertyCoords = property.geo_coords as PropertyGeoCoords;
    const searAreaMapBounds: LatLngBounds = {
      northEast: {
        lat: currentPropertyCoords.lat + metersToCoordDegs(NEARBY_PROPERTIES_RADIUS),
        lng: currentPropertyCoords.lng + metersToCoordDegs(NEARBY_PROPERTIES_RADIUS),
      },
      southWest: {
        lat: currentPropertyCoords.lat - metersToCoordDegs(NEARBY_PROPERTIES_RADIUS),
        lng: currentPropertyCoords.lng - metersToCoordDegs(NEARBY_PROPERTIES_RADIUS),
      },
    };

    const properties = await propertiesServiceClient.getAvailablePropertiesByCoordinates({
      mapBounds: searAreaMapBounds,
    });

    const threeClosestProperties = properties
      .filter((p) => p.property_id !== property.property_id)
      .toSorted((a, b) => {
        const aCoords = a.geo_coords as PropertyGeoCoords;
        const bCoords = b.geo_coords as PropertyGeoCoords;

        const aDistance = Math.hypot(aCoords.lat - currentPropertyCoords.lat, aCoords.lng - currentPropertyCoords.lng);
        const bDistance = Math.hypot(bCoords.lat - currentPropertyCoords.lat, bCoords.lng - currentPropertyCoords.lng);
        return aDistance - bDistance;
      })
      .slice(0, 3);

    setNearbyProperties(threeClosestProperties);
  }

  async function handleApplicationCreation() {
    try {
      const applicationName = `${profile?.first_name || ""} ${profile?.last_name || ""}`.trim();

      const created = await applicationsServiceClient.createApplication({
        tenantFile,
        property,
        rentalStartDate: applicationData?.rental_start_date,
        name: applicationName,
      });

      setShowApplicationModal(false);

      toast({
        title: "Candidature envoyée !",
        description: "Votre candidature a bien été envoyée, nous vous recontacterons rapidement.",
      });

      setApplicationData(created || null);
    } catch (err) {
      console.error(err);

      toast({
        title: "Erreur",
        description: "Une erreur est survenue, veuillez réessayer.",
        variant: "orange",
      });

      throw new Error("Could not create application");
    }
  }

  const _ApplicationButton = () => {
    if (!user) {
      return (
        <>
          <Button
            asChild
            className="h-11 w-full rounded-full bg-pinkDK text-sm font-semibold text-white hover:bg-pinkDK/90"
          >
            <Link href="/sign-in">Déposer ma candidature</Link>
          </Button>
          <p className="px-4 text-center text-xs text-slate-500">Aucun montant ne vous sera débité pour le moment</p>
        </>
      );
    }

    if (ongoingApplicationQuery.data) {
      return (
        <Button
          disabled
          className="h-11 w-full rounded-full bg-stone-200 text-sm font-semibold text-slate-700 disabled:opacity-100"
        >
          Vous êtes déjà locataire d&apos;un bien
        </Button>
      );
    }

    if (isPropertyOccupied) {
      return (
        <Button
          disabled
          className="h-11 w-full rounded-full bg-stone-200 text-sm font-semibold text-slate-700 disabled:opacity-100"
        >
          Logement déjà loué
        </Button>
      );
    }

    if (applicationData?.status === ApplicationStatuses.CONFIRMED) {
      return (
        <div className="space-y-2">
          <p className="w-full text-center text-sm font-semibold text-emerald-700">
            Vous êtes locataire de ce bien
          </p>
          <Button
            asChild
            className="h-11 w-full rounded-full bg-darkBlueDK text-sm font-semibold text-white hover:bg-pinkDK"
          >
            <Link href="/user/tenant">Voir mon tableau de bord</Link>
          </Button>
        </div>
      );
    }

    if (applicationData) {
      return (
        <Button
          asChild
          className="h-11 w-full rounded-full bg-darkBlueDK text-sm font-semibold text-white hover:bg-pinkDK"
        >
          <Link href="/user/tenant/applications">Voir ma candidature</Link>
        </Button>
      );
    }

    return (
      <>
        {!tenantFile?.file_is_complete ? (
          <p className="w-full rounded-xl border border-amber-200 bg-amber-50/70 p-3 text-center text-xs text-amber-900">
            Votre dossier locatif est incomplet.{" "}
            <Link className="font-semibold text-pinkDK underline underline-offset-2" href="/user/tenant/applicants">
              Complétez-le depuis votre espace
            </Link>{" "}
            pour candidater.
          </p>
        ) : null}

        <Button
          type="button"
          onClick={() => setShowApplicationModal(true)}
          disabled={!tenantFile?.file_is_complete}
          className={cn(
            "h-11 w-full rounded-full text-sm font-semibold",
            tenantFile?.file_is_complete
              ? "bg-pinkDK text-white hover:bg-pinkDK/90"
              : "bg-stone-200 text-slate-600 disabled:opacity-100",
          )}
        >
          Déposer ma candidature
        </Button>

        <p className="px-4 text-center text-xs text-slate-500">Aucun montant ne vous sera débité pour le moment</p>
      </>
    );
  };

  if (!property) {
    return <p className="p-8 text-center text-lg text-darkBlueDK">Bien en cours de chargement…</p>;
  }

  const monthlyCharges = Number(property.charges) || 0;
  const monthlyTotalCC = (Number(property.rent) || 0) + monthlyCharges;
  const rentalFees = Number(propertyGeneralFeatures?.rental_fees) || 0;
  const firstMonthTotal = monthlyTotalCC + rentalFees;

  const nearbyTransports = (
    Array.isArray(property.nearby_transports) ? property.nearby_transports : []
  ) as Array<{
    type?: string | null;
    train_type?: string | null;
    line?: string | null;
    station?: string | null;
    distance?: number | null;
  }>;
  const energyLetter = (property.energy_expenses as any)?.consumption?.letter;
  const furnishedLabel =
    property.furnished === "FURNISHED"
      ? "Meublé"
      : property.furnished === "PARTIALLY_FURNISHED"
        ? "Semi-meublé"
        : "Non meublé";
  const roomLabel = property.number_of_rooms === "1" ? "Studio" : `T${property.number_of_rooms}`;

  const pricingBreakdown = (
    <>
      <div className="mb-5 space-y-1 text-darkBlueDK">
        <p className="text-2xl font-bold tracking-tight tabular-nums">
          {formatCurrency(monthlyTotalCC)}
          <span className="text-sm font-normal text-slate-500"> / mois CC</span>
        </p>
        <p className="text-xs tabular-nums text-slate-500">
          {formatCurrency(property.rent)} HC
          {monthlyCharges ? ` + ${formatCurrency(monthlyCharges)} de charges` : ""}
        </p>
        <div className="flex items-center pt-1.5">
          {isPropertyOccupied ? (
            <>
              <span className="mr-2 h-2 w-2 rounded-full bg-pinkDK" />
              <p className="text-xs font-semibold text-slate-700">Location en cours</p>
            </>
          ) : (
            <>
              <span className="mr-2 h-2 w-2 rounded-full bg-emerald-600" />
              <p className="text-xs font-semibold text-emerald-700">{formatAvailability(property.availability)}</p>
            </>
          )}
        </div>
      </div>

      <div className="mb-5 flex flex-col justify-center gap-2">
        <_ApplicationButton />
      </div>

      <div className="mb-4 space-y-2.5 border-t border-stone-100 pt-4 text-sm tabular-nums">
        <div className="flex justify-between">
          <span className="text-slate-600">Loyer mensuel CC</span>
          <span className="font-semibold text-darkBlueDK">{formatCurrency(monthlyTotalCC)}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-slate-600">Honoraires de location (ALUR)</span>
          <span className="font-semibold text-darkBlueDK">{formatCurrency(rentalFees)}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-slate-600">Dépôt de garantie (restituable)</span>
          <span className="font-semibold text-darkBlueDK">
            {formatCurrency(propertyGeneralFeatures?.security_deposit)}
          </span>
        </div>
      </div>

      <div className="space-y-2 border-t border-stone-100 pt-4 tabular-nums">
        <div className="flex items-baseline justify-between">
          <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-slate-500">Estimation locataire</p>
          <span className="text-[11px] text-slate-400">hors dépôt</span>
        </div>
        <div className="grid grid-cols-2 divide-x divide-stone-200/80 rounded-xl bg-[#F7F5F2] py-3">
          <div className="px-3 text-center">
            <p className="text-xs font-medium text-slate-500">Premier mois</p>
            <p className="mt-0.5 text-base font-bold text-darkBlueDK">{formatCurrency(firstMonthTotal)}</p>
          </div>
          <div className="px-3 text-center">
            <p className="text-xs font-medium text-slate-500">Mois suivants</p>
            <p className="mt-0.5 text-base font-bold text-darkBlueDK">{formatCurrency(monthlyTotalCC)}</p>
          </div>
        </div>
      </div>
    </>
  );

  return (
    <div className="bg-white">
      <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 lg:px-8">
        <nav aria-label="Fil d'Ariane" className="mb-4 flex items-center gap-2 text-xs font-medium text-slate-500">
          <Link href="/" className="transition-colors hover:text-darkBlueDK">
            Accueil
          </Link>
          <span>/</span>
          <Link href="/appartements" className="transition-colors hover:text-darkBlueDK">
            Logements
          </Link>
          <span>/</span>
          <span className="truncate text-slate-800">{property.address}</span>
        </nav>

        <header className="mb-7 space-y-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center rounded-full bg-[#F7F5F2] px-3 py-1 text-xs font-semibold text-darkBlueDK">
              {roomLabel}
            </span>
            <span className="inline-flex items-center rounded-full bg-[#F7F5F2] px-3 py-1 text-xs font-semibold tabular-nums text-darkBlueDK">
              {formatSurface(property.surface)}
            </span>
            <span className="inline-flex items-center rounded-full bg-[#F7F5F2] px-3 py-1 text-xs font-semibold text-darkBlueDK">
              {furnishedLabel}
            </span>
            {property.floor ? (
              <span className="inline-flex items-center rounded-full bg-[#F7F5F2] px-3 py-1 text-xs font-semibold text-darkBlueDK">
                {property.floor}
              </span>
            ) : null}
            {energyLetter ? (
              <span className="inline-flex items-center rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
                DPE {energyLetter}
              </span>
            ) : null}
            <span className="ml-auto text-xs font-medium tabular-nums text-slate-400">
              Réf. DK-{property.reference}
            </span>
          </div>

          <h1 className="font-serif text-3xl font-medium tracking-tight text-darkBlueDK sm:text-4xl lg:text-[2.5rem] lg:leading-[1.12]">
            {property?.webpage_title || property.address}
          </h1>
          <p className="text-sm text-slate-500">{property.address}</p>
        </header>

        <div className="flex flex-col gap-8">
          <AppartmentGalerySummary property={property} propertyPublicMediaFile={propertyPublicMediaFile} />
          <PropertyCharacteristics property={property} />
        </div>

        <div className="property-details flex flex-col gap-12 py-10 lg:flex-row lg:items-start">
          <div className="min-w-0 flex-1 space-y-10">
            <div className="description-mobile lg:hidden">
              <Card className="rounded-2xl border-stone-200/90 p-5 shadow-surface">{pricingBreakdown}</Card>
            </div>

            <section className="space-y-3">
              <h2 className="font-serif text-2xl font-medium tracking-tight text-darkBlueDK">À propos de ce logement</h2>
              {property?.webpage_description ? (
                <p className="text-[15px] leading-relaxed text-slate-600 lg:text-base">
                  {property.webpage_description}
                </p>
              ) : (
                <p className="text-sm text-slate-500 lg:text-base">Description à venir</p>
              )}
            </section>

            <Separator className="bg-stone-200/80" />

            <section>
              <PropertyAssetsList property={property} />
            </section>

            {nearbyTransports.length > 0 ? (
              <>
                <Separator className="bg-stone-200/80" />
                <section className="space-y-5">
                  <h2 className="font-serif text-2xl font-medium tracking-tight text-darkBlueDK">
                    Transports à proximité
                  </h2>
                  {/* Flat borderless hairline rows — zero nested cards */}
                  <ul className="grid gap-x-10 gap-y-4 sm:grid-cols-2">
                    {nearbyTransports.map((transport, idx) => (
                      <li
                        key={`${transport.station}-${idx}`}
                        className="flex items-center justify-between gap-3 border-b border-stone-100 pb-3"
                      >
                        <div className="flex min-w-0 items-center gap-3">
                          <span className="inline-flex h-8 min-w-8 shrink-0 items-center justify-center rounded-lg bg-darkBlueDK px-2 text-xs font-bold text-white">
                            {transport.line || transport.train_type || "T"}
                          </span>
                          <div className="min-w-0">
                            <p className="truncate text-sm font-semibold text-darkBlueDK">{transport.station}</p>
                            <p className="text-xs text-slate-500">{transport.train_type || transport.type}</p>
                          </div>
                        </div>
                        {transport.distance ? (
                          <span className="shrink-0 text-xs font-medium tabular-nums text-slate-500">
                            {transport.distance}&nbsp;m · {Math.max(1, Math.round(transport.distance / 80))}&nbsp;min
                          </span>
                        ) : null}
                      </li>
                    ))}
                  </ul>
                </section>
              </>
            ) : null}

            <Separator className="bg-stone-200/80" />

            <section>
              <PropertyFeeDetails property={property} />
            </section>

            <Separator className="bg-stone-200/80" />

            <section className="space-y-4">
              <h2 className="font-serif text-2xl font-medium tracking-tight text-darkBlueDK">Dépenses énergétiques</h2>
              <PropertyEnergyCosts property={property} />
            </section>
          </div>

          <aside className="description-desktop sticky top-24 z-20 hidden w-[368px] shrink-0 flex-col gap-4 lg:flex">
            <Card className="rounded-2xl border-stone-200/90 bg-white p-6 shadow-elevated">
              {pricingBreakdown}

              <div className="mt-4 flex items-start gap-2.5 border-t border-stone-100 pt-4 text-xs text-slate-500">
                <ClockIcon className="mt-0.5 h-4 w-4 shrink-0 text-pinkDK" aria-hidden="true" />
                <p>
                  Logement vérifié par DreamKeys. Réponse rapide sous 24 à 48&nbsp;h ouvrées après dépôt de votre
                  dossier complet.
                </p>
              </div>
            </Card>
          </aside>
        </div>

        <section className="property-location mb-14 space-y-3 border-t border-stone-200/80 pt-10">
          <h2 className="font-serif text-2xl font-medium tracking-tight text-darkBlueDK">Où se situe le logement</h2>
          <p className="text-sm text-slate-500">{property.address}</p>

          <PropertyMapLocation
            property={property}
            onBoundsLoaded={(bounds) => {
              if (!mapBounds) {
                setMapBounds(bounds);
              }
            }}
          />
        </section>

        {nearbyProperties.length > 0 ? (
          <section className="property-location mb-14 space-y-5">
            <h2 className="font-serif text-2xl font-medium tracking-tight text-darkBlueDK">
              Autres logements à proximité
            </h2>

            <div className="flex flex-wrap items-center justify-center gap-6 lg:justify-start">
              {nearbyProperties.map((nearby) => (
                <PropertySmallCard key={`PropertySmallCard-${nearby.property_id}`} property={nearby} />
              ))}
            </div>
          </section>
        ) : null}
      </div>

      {/* Full-bleed architectural footer outside max-w-6xl */}
      <AlternateFooter />

      <ApplicationModal
        showApplicationModal={showApplicationModal}
        setShowApplicationModal={() => setShowApplicationModal(!showApplicationModal)}
        address={property.address}
        rentalStartDate={applicationData?.rental_start_date}
        onChangeRentalStartDate={(date) => setApplicationData({ ...applicationData, rental_start_date: date })}
        apply={handleApplicationCreation}
      />
    </div>
  );
}

export type ApplicationModalProps = {
  showApplicationModal: boolean;
  setShowApplicationModal: (show: boolean) => void;
  address: string;
  rentalStartDate: string;
  onChangeRentalStartDate: (date: string) => void;
  apply: () => void | Promise<void>;
};

export function ApplicationModal({
  showApplicationModal,
  setShowApplicationModal,
  address,
  rentalStartDate,
  onChangeRentalStartDate,
  apply,
}: ApplicationModalProps) {
  const [dateError, setDateError] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit() {
    if (!rentalStartDate) {
      setDateError(true);
      return;
    }
    setDateError(false);
    setIsSubmitting(true);
    try {
      await apply();
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <Modal
      showModal={showApplicationModal}
      setShowModal={setShowApplicationModal}
      backdropClassnames=""
      className="flex h-[calc(100%-100px)] w-full flex-col gap-6 overflow-y-auto overscroll-contain rounded-2xl border border-stone-200 bg-white p-5 shadow-elevated sm:w-2/3 md:h-fit xl:w-1/3"
    >
      <div className="h-full w-full">
        <div className="flex justify-end">
          <button
            type="button"
            aria-label="Fermer la fenêtre de candidature"
            onClick={() => setShowApplicationModal(false)}
            className="inline-flex h-8 w-8 items-center justify-center rounded-full text-slate-400 transition-colors hover:bg-stone-100 hover:text-darkBlueDK focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-darkBlueDK"
          >
            <XMarkIcon className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="space-y-6 px-3 pb-6 text-center sm:px-4">
          <h2 className="font-serif text-2xl font-medium tracking-tight text-darkBlueDK">Envoyer ma candidature</h2>
          <p className="text-sm leading-relaxed text-slate-600">
            Nous vous fournirons une réponse sous 24 à 48&nbsp;h ouvrées. Si votre dossier est retenu, les prochaines
            étapes seront les suivantes :
          </p>

          <ol className="list-decimal space-y-2 pl-5 text-left text-sm text-slate-700">
            <li>
              Transmission de vos <strong>pièces justificatives</strong> vérifiées sur la plateforme.
            </li>
            <li>
              Envoi de votre <strong>contrat de location</strong> pour signature électronique.
            </li>
            <li>
              Prise de rendez-vous avec un conseiller pour l&apos;<strong>état des lieux d&apos;entrée</strong> et la
              remise des clés.
            </li>
          </ol>

          <p className="rounded-xl border border-amber-200 bg-amber-50/70 p-3 text-xs font-medium leading-relaxed text-amber-900">
            La location de cet appartement se fait 100&nbsp;% en ligne. Tous les logements présentés sur DreamKeys ont
            été vérifiés sur place par nos équipes.
          </p>

          <div className="relative flex w-full flex-col space-y-2 text-left">
            <label htmlFor="rental-start-date-btn" className="text-sm font-semibold text-darkBlueDK">
              Date souhaitée d&apos;emménagement
            </label>
            <Popover>
              <PopoverTrigger asChild>
                <Button
                  id="rental-start-date-btn"
                  type="button"
                  variant="outline"
                  className={cn(
                    "flex h-12 w-full justify-between rounded-xl border-stone-300 px-4 text-left text-base font-normal md:text-sm",
                    !rentalStartDate && "text-slate-500",
                    dateError && !rentalStartDate && "border-pinkDK ring-1 ring-pinkDK",
                  )}
                >
                  {rentalStartDate ? (
                    format(new Date(rentalStartDate), "PPP", { locale: fr })
                  ) : (
                    <span>Sélectionner une date</span>
                  )}
                  <CalendarIcon className="ml-auto h-4 w-4 opacity-50" aria-hidden="true" />
                </Button>
              </PopoverTrigger>
              <PopoverContent className="z-[1000] w-auto p-0" align="start">
                <Calendar
                  mode="single"
                  selected={rentalStartDate ? new Date(rentalStartDate) : undefined}
                  onSelect={(date) => {
                    if (date) {
                      onChangeRentalStartDate(date.toISOString());
                      setDateError(false);
                    }
                  }}
                  disabled={(date) => date < new Date()}
                  initialFocus
                />
              </PopoverContent>
            </Popover>
            {dateError && !rentalStartDate ? (
              <p role="alert" className="text-xs font-medium text-pinkDK">
                Veuillez sélectionner une date souhaitée d&apos;emménagement pour continuer.
              </p>
            ) : null}
          </div>

          <Button
            type="button"
            disabled={isSubmitting}
            className="h-12 w-full rounded-full bg-pinkDK text-sm font-semibold text-white hover:bg-pinkDK/90"
            onClick={handleSubmit}
          >
            {isSubmitting ? "Envoi en cours…" : "Confirmer ma candidature"}
          </Button>
          <p className="truncate text-xs text-slate-400">{address}</p>
        </div>
      </div>
    </Modal>
  );
}
