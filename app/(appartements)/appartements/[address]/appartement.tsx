"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { ClockIcon } from "@heroicons/react/24/outline";
import { XMarkIcon } from "@heroicons/react/24/outline";
import { Modal } from "@/components/ui/custom/modals/modal";
import { Separator } from "@/components/ui/separator";
import { Card } from "@/components/ui/card";
import { AlternateFooter } from "@/components/views/website/alternate-footer";
import { toast } from "@/components/ui/use-toast";
import Link from "next/link";
import { ApplicationStatuses } from "@/types/database/application-statuses";
import { cn } from "@/lib/utils";
import { User } from "@supabase/supabase-js";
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
import { fr } from "date-fns/locale";
import { format } from "date-fns";
import { CalendarIcon } from "lucide-react";
import { Calendar } from "@/components/ui/calendar";
import { PublicMediaFile } from "@/types/database/storage/public-media-storage";
import { useQuery } from "@tanstack/react-query";
import { applicationsServiceClient } from "@/services/supabase/applications/applications-service-client";
import { Properties } from "@/services/supabase/properties/properties-service";
import { propertiesServiceClient } from "@/services/supabase/properties/properties-service-client";
import { Applications } from "@/services/supabase/applications/applications-service";

const PropertyMapLocation = dynamic(
  () => import("@/components/views/appartments/appartment-details/property-map-location"),
  { ssr: false },
);

const AVAILABILITY_LABELS: Record<string, string> = {
  NOW: "Disponible immédiatement",
  LESS_THAN_A_MONTH: "Disponible sous un mois",
  IN_THREE_MONTHS: "Disponible sous 3 mois",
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

  // optimisation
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
  const router = useRouter();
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
      const _ongoingApplication = await applicationsServiceClient.getOngoingApplicationByTenantFileId({
        tenantFileId: tenantFile?.tenant_file_id,
      });

      return _ongoingApplication;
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

    console.log("properties: ", properties);

    const threeClosestProperties = properties
      .filter((p) => p.property_id !== property.property_id)
      .toSorted((a, b) => {
        const aCoords = a.geo_coords as PropertyGeoCoords;
        const bCoords = b.geo_coords as PropertyGeoCoords;

        const aDistance = Math.sqrt(
          Math.pow(aCoords.lat - currentPropertyCoords.lat, 2) + Math.pow(aCoords.lng - currentPropertyCoords.lng, 2),
        );
        const bDistance = Math.sqrt(
          Math.pow(bCoords.lat - currentPropertyCoords.lat, 2) + Math.pow(bCoords.lng - currentPropertyCoords.lng, 2),
        );

        return aDistance - bDistance;
      })
      .slice(0, 3);

    console.log("threeClosestProperties: ", threeClosestProperties);
    setNearbyProperties(threeClosestProperties);
  }

  async function handleApplicationCreation() {
    try {
      const applicationName = profile?.first_name + " " + profile?.last_name;
      console.log("[Appartement] handleApplicationCreation() start", {
        tenantFile: tenantFile,
        property: property,
        rentalStartDate: applicationData?.rental_start_date,
        name: applicationName,
      });

      const application = await applicationsServiceClient.createApplication({
        tenantFile: tenantFile,
        property: property,
        rentalStartDate: applicationData?.rental_start_date,
        name: applicationName,
      });
      // console.log("application: ", application);

      setShowApplicationModal(false);

      toast({
        title: "Candidature envoyée !",
        description: "Votre candidature a bien été envoyée, nous vous recontacterons rapidement.",
      });

      setApplicationData(application || null);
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
          <button
            onClick={() => router.push("/sign-in")}
            className="w-full rounded-lg bg-pinkDK py-3 font-bold text-white"
          >
            Déposer ma candidature
          </button>
          <p className="px-14 text-center text-xs text-gray-500">Aucun montant ne vous sera débité pour le moment</p>
        </>
      );
    }

    if (ongoingApplicationQuery.data) {
      return (
        <button
          disabled
          className="w-full rounded-lg bg-pinkDK py-3 font-bold text-white hover:brightness-105 disabled:opacity-70"
        >
          Vous êtes déjà locataire d'un bien
        </button>
      );
    }

    if (isPropertyOccupied) {
      return (
        <button
          disabled
          className="w-full rounded-lg bg-pinkDK py-3 font-bold text-white hover:brightness-105 disabled:opacity-70"
        >
          Logement déjà loué
        </button>
      );
    }

    if (applicationData?.status === ApplicationStatuses.CONFIRMED) {
      return (
        <Link href="/user/tenant">
          <p className="mb-2 w-full rounded-lg text-center text-lg font-semibold text-pinkDK">
            Vous êtes locataire de ce bien
          </p>
          <p className="w-full rounded-lg bg-pinkDK py-3 text-center font-bold text-white">Voir votre dashboard</p>
        </Link>
      );
    } else if (applicationData) {
      return (
        <Link href="/user/tenant/applications">
          <p className="w-full rounded-lg bg-pinkDK py-3 text-center font-bold text-white">Voir ma candidature</p>
        </Link>
      );
    } else {
      return (
        <>
          {!tenantFile?.file_is_complete ? (
            <p className="w-full text-center text-xs">
              Votre dossier est introuvable ou incomplet, veuillez le completer depuis{" "}
              <a className="font-semibold text-pinkDK underline" href="/user/tenant/applicants" target="_blank">
                votre espace utilisateur
              </a>{" "}
              pour continuer
            </p>
          ) : null}

          <button
            onClick={() => setShowApplicationModal(true)}
            disabled={!tenantFile?.file_is_complete}
            className="w-full rounded-lg bg-pinkDK py-3 font-bold text-white hover:brightness-105 disabled:opacity-70"
          >
            Déposer ma candidature
          </button>

          <p className="px-14 text-center text-xs text-gray-500">Aucun montant ne vous sera débité pour le moment</p>
        </>
      );
    }
  };

  if (!property) {
    return <p className="text-xl text-pinkDK">Bien en cours de chargement...</p>;
  }

  const firstMonthTotal = (propertyGeneralFeatures?.rental_fees || 0) + (property.rent || 0);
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

  return (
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

      <header className="mb-6 space-y-3">
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-darkBlueDK">
            {roomLabel}
          </span>
          <span className="inline-flex items-center rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-darkBlueDK">
            {property.surface} m²
          </span>
          <span className="inline-flex items-center rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-darkBlueDK">
            {furnishedLabel}
          </span>
          {property.floor ? (
            <span className="inline-flex items-center rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-darkBlueDK">
              {property.floor}
            </span>
          ) : null}
          {energyLetter ? (
            <span className="inline-flex items-center rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
              DPE {energyLetter}
            </span>
          ) : null}
          <span className="ml-auto text-xs font-medium text-slate-400">Réf. DK-{property.reference}</span>
        </div>

        <h1 className="text-2xl font-bold tracking-tight text-darkBlueDK sm:text-3xl lg:text-4xl">
          {property?.webpage_title || property.address}
        </h1>
        <p className="text-sm text-slate-600">{property.address}</p>
      </header>

      <div className="flex flex-col gap-8">
        <AppartmentGalerySummary property={property} propertyPublicMediaFile={propertyPublicMediaFile} />

        <PropertyCharacteristics property={property} />
      </div>

      <div className="property-details flex flex-col gap-10 py-8 lg:flex-row lg:items-start">
        <div className="min-w-0 flex-1 space-y-8">
          <div className="description-mobile lg:hidden">
            <Card className="rounded-2xl border-slate-200/90 p-5 shadow-sm">
              <div className="mb-5 space-y-1 text-darkBlueDK">
                <p className="text-2xl font-bold tracking-tight">
                  {property.rent ? property.rent.toLocaleString("fr-FR") : "N/A"} €
                  <span className="text-sm font-normal text-slate-500"> / mois HC</span>
                </p>
                {property.charges ? (
                  <p className="text-xs text-slate-500">
                    + {property.charges.toLocaleString("fr-FR")} € de charges ({((property.rent || 0) + property.charges).toLocaleString("fr-FR")} € CC)
                  </p>
                ) : null}
                <div className="flex items-center pt-1">
                  {isPropertyOccupied ? (
                    <>
                      <span className="mr-2 h-2 w-2 rounded-full bg-pinkDK"></span>
                      <p className="text-xs font-medium text-slate-700">Location en cours</p>
                    </>
                  ) : (
                    <>
                      <span className="mr-2 h-2 w-2 rounded-full bg-greenDK"></span>
                      <p className="text-xs font-medium text-emerald-700">{formatAvailability(property.availability)}</p>
                    </>
                  )}
                </div>
              </div>

              <div className="mb-5 flex flex-col justify-center gap-2">
                <_ApplicationButton />
              </div>

              <div className="mb-4 space-y-2 border-t border-slate-100 pt-4 text-sm">
                <div className="flex justify-between">
                  <span className="text-slate-600">Dépôt de garantie</span>
                  <span className="font-semibold text-darkBlueDK">
                    {propertyGeneralFeatures?.security_deposit
                      ? `${propertyGeneralFeatures.security_deposit.toLocaleString("fr-FR")} €`
                      : "N/A"}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-600">Honoraires de location (ALUR)</span>
                  <span className="font-semibold text-darkBlueDK">
                    {propertyGeneralFeatures?.rental_fees
                      ? `${propertyGeneralFeatures.rental_fees.toLocaleString("fr-FR")} €`
                      : "N/A"}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-600">Loyer mensuel HC</span>
                  <span className="font-semibold text-darkBlueDK">
                    {property.rent ? `${property.rent.toLocaleString("fr-FR")} €` : "N/A"}
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                <div className="rounded-xl bg-slate-50 p-3 text-center">
                  <p className="text-xs font-medium text-slate-500">Premier mois</p>
                  <p className="mt-1 text-base font-bold text-darkBlueDK">
                    {firstMonthTotal ? `${firstMonthTotal.toLocaleString("fr-FR")} €` : "N/A"}
                  </p>
                </div>
                <div className="rounded-xl bg-slate-50 p-3 text-center">
                  <p className="text-xs font-medium text-slate-500">Mois suivants</p>
                  <p className="mt-1 text-base font-bold text-darkBlueDK">
                    {property.rent ? `${property.rent.toLocaleString("fr-FR")} €` : "N/A"}
                  </p>
                </div>
              </div>
            </Card>
          </div>

          <section className="space-y-3">
            <h2 className="text-xl font-bold tracking-tight text-darkBlueDK">À propos de ce logement</h2>
            {property?.webpage_description ? (
              <p className="text-sm leading-relaxed text-slate-700 lg:text-base">{property.webpage_description}</p>
            ) : (
              <p className="text-sm text-slate-500 lg:text-base">Description à venir</p>
            )}
          </section>

          <Separator />

          <section>
            <PropertyAssetsList property={property} />
          </section>

          {nearbyTransports.length > 0 ? (
            <>
              <Separator />
              <section className="space-y-4">
                <h2 className="text-xl font-bold tracking-tight text-darkBlueDK">Transports à proximité</h2>
                <div className="grid gap-3 sm:grid-cols-2">
                  {nearbyTransports.map((transport, idx) => (
                    <div
                      key={`${transport.station}-${idx}`}
                      className="flex items-center justify-between rounded-xl border border-slate-200/80 bg-slate-50/70 px-4 py-3"
                    >
                      <div className="flex items-center gap-3">
                        <span className="inline-flex h-8 min-w-8 items-center justify-center rounded-lg bg-darkBlueDK px-2 text-xs font-bold text-white">
                          {transport.line || transport.train_type || "T"}
                        </span>
                        <div>
                          <p className="text-sm font-semibold text-darkBlueDK">{transport.station}</p>
                          <p className="text-xs text-slate-500">{transport.train_type || transport.type}</p>
                        </div>
                      </div>
                      {transport.distance ? (
                        <span className="text-xs font-medium text-slate-500">
                          {transport.distance} m · {Math.max(1, Math.round(transport.distance / 80))} min
                        </span>
                      ) : null}
                    </div>
                  ))}
                </div>
              </section>
            </>
          ) : null}

          <Separator />

          <section>
            <PropertyFeeDetails property={property} />
          </section>

          <Separator />

          <section className="space-y-4">
            <h2 className="text-xl font-bold tracking-tight text-darkBlueDK">Dépenses énergétiques</h2>
            <PropertyEnergyCosts property={property} />
          </section>
        </div>

        <aside className="description-desktop sticky top-24 z-20 hidden w-[360px] shrink-0 flex-col gap-4 lg:flex">
          <Card className="rounded-2xl border-slate-200/90 bg-white p-6 shadow-md">
            <div className="mb-5 space-y-1 text-darkBlueDK">
              <p className="text-2xl font-bold tracking-tight">
                {property.rent ? property.rent.toLocaleString("fr-FR") : "N/A"} €
                <span className="text-sm font-normal text-slate-500"> / mois HC</span>
              </p>
              {property.charges ? (
                <p className="text-xs text-slate-500">
                  + {property.charges.toLocaleString("fr-FR")} € de charges · Total{" "}
                  <span className="font-semibold text-slate-700">
                    {((property.rent || 0) + property.charges).toLocaleString("fr-FR")} € CC
                  </span>
                </p>
              ) : null}
              <div className="flex items-center pt-1.5">
                {isPropertyOccupied ? (
                  <>
                    <span className="mr-2 h-2 w-2 rounded-full bg-pinkDK"></span>
                    <p className="text-xs font-semibold text-slate-700">Location en cours</p>
                  </>
                ) : (
                  <>
                    <span className="mr-2 h-2 w-2 rounded-full bg-greenDK"></span>
                    <p className="text-xs font-semibold text-emerald-700">{formatAvailability(property.availability)}</p>
                  </>
                )}
              </div>
            </div>

            <div className="mb-5 flex flex-col justify-center gap-2">
              <_ApplicationButton />
            </div>

            <div className="mb-4 space-y-2.5 border-t border-slate-100 pt-4 text-sm">
              <div className="flex justify-between">
                <span className="text-slate-600">Dépôt de garantie</span>
                <span className="font-semibold text-darkBlueDK">
                  {propertyGeneralFeatures?.security_deposit
                    ? `${propertyGeneralFeatures.security_deposit.toLocaleString("fr-FR")} €`
                    : "N/A"}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-600">Honoraires de location</span>
                <span className="font-semibold text-darkBlueDK">
                  {propertyGeneralFeatures?.rental_fees
                    ? `${propertyGeneralFeatures.rental_fees.toLocaleString("fr-FR")} €`
                    : "N/A"}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-600">Loyer mensuel HC</span>
                <span className="font-semibold text-darkBlueDK">
                  {property.rent ? `${property.rent.toLocaleString("fr-FR")} €` : "N/A"}
                </span>
              </div>
            </div>

            <div className="space-y-2 border-t border-slate-100 pt-4">
              <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">Estimation locataire</p>
              <div className="grid grid-cols-2 gap-2.5">
                <div className="rounded-xl bg-slate-50 p-3 text-center">
                  <p className="text-xs font-medium text-slate-500">Premier mois</p>
                  <p className="mt-1 text-base font-bold text-darkBlueDK">
                    {firstMonthTotal ? `${firstMonthTotal.toLocaleString("fr-FR")} €` : "N/A"}
                  </p>
                </div>
                <div className="rounded-xl bg-slate-50 p-3 text-center">
                  <p className="text-xs font-medium text-slate-500">Mois suivants</p>
                  <p className="mt-1 text-base font-bold text-darkBlueDK">
                    {property.rent ? `${property.rent.toLocaleString("fr-FR")} €` : "N/A"}
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-4 flex items-start gap-2.5 rounded-xl bg-slate-50 p-3 text-xs text-slate-600">
              <ClockIcon className="mt-0.5 h-4 w-4 shrink-0 text-pinkDK" />
              <p>
                Logement vérifié par DreamKeys. Réponse rapide sous 24 à 48 h ouvrées après dépôt de votre dossier
                complet.
              </p>
            </div>
          </Card>
        </aside>
      </div>

      <section className="property-location mb-10 space-y-3">
        <h2 className="text-xl font-bold tracking-tight text-darkBlueDK">Où se situe le logement</h2>
        <p className="text-sm text-slate-600">{property.address}</p>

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
        <section className="property-location mb-10 space-y-4">
          <h2 className="text-xl font-bold tracking-tight text-darkBlueDK">
            Autres logements à proximité de {property.address}
          </h2>

          <div className="flex flex-wrap items-center justify-center gap-6 lg:justify-start">
            {nearbyProperties.map((nearby) => (
              <PropertySmallCard key={`PropertySmallCard-${nearby.property_id}`} property={nearby} />
            ))}
          </div>
        </section>
      ) : null}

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
  apply: () => void;
};
export function ApplicationModal({
  showApplicationModal,
  setShowApplicationModal,
  address,
  rentalStartDate,
  onChangeRentalStartDate,
  apply,
}: ApplicationModalProps) {
  return (
    <Modal
      showModal={showApplicationModal}
      setShowModal={setShowApplicationModal}
      backdropClassnames=""
      className="flex h-[calc(100%-100px)] w-full flex-col gap-8 overflow-y-auto rounded-xl bg-white p-4 sm:w-2/3 md:h-fit xl:w-1/3"
    >
      <div className="h-full w-full">
        <div className="flex justify-end px-5">
          <XMarkIcon
            onClick={() => setShowApplicationModal(false)}
            className="h-6 w-6 shrink-0 cursor-pointer overflow-hidden text-gray-400 group-hover:text-secondary"
            aria-hidden="true"
          />
        </div>
        <div className="space-y-10 px-5 pb-10 text-center sm:pb-5">
          <p className="text-2xl font-semibold text-black">Envoyer ma fiche</p>
          <p className="">
            Nous vous fournirons une réponse d'ici 24h. Si la réponse est positive, les prochaines étapes seront les
            suivantes :
          </p>

          <div>
            <ol className="list-decimal space-y-2 pl-3 text-left">
              <li>
                Vous nous transmettrez les <strong>pièces justificatives de votre dossier</strong> sur la plateforme.
              </li>
              <li>
                Nous vous enverrons un <strong>contrat de location</strong> pour signature électronique.
              </li>
              <li>
                Une fois votre dossier validé par le propriétaire, un agent prendra rendez-vous avec vous pour réaliser
                l'
                <strong>état des lieux d'entrée</strong> dans le logement.
              </li>
            </ol>
          </div>

          <p className="font-semibold text-orangeDK">
            La location de cet appartement se fait 100% en ligne. Aucune visite en physique ne sera organisée dans ce
            bien. Les logements présentés sur la plateforme ont été vérifiés par nos soins.
          </p>

          <div className="relative flex w-full flex-col space-y-2">
            <label className="font-semibold">Date souhaitée d'emménagement</label>
            <Popover>
              <PopoverTrigger asChild>
                <Button
                  variant={"outline"}
                  className={cn(
                    "text-md flex w-full justify-between rounded-full border border-[#A8A8A8] py-6 text-left font-normal placeholder:text-[#9E9E9E]",
                    !rentalStartDate && "text-muted-foreground",
                  )}
                >
                  {rentalStartDate ? (
                    format(new Date(rentalStartDate), "PPP", { locale: fr })
                  ) : (
                    <span>Sélectionner une date</span>
                  )}
                  <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                </Button>
              </PopoverTrigger>
              <PopoverContent className="z-[1000] w-auto p-0" align="start">
                <Calendar
                  mode="single"
                  selected={rentalStartDate ? new Date(rentalStartDate) : undefined}
                  onSelect={(date) => {
                    if (date) onChangeRentalStartDate(date.toISOString());
                  }}
                  disabled={(date) => date < new Date()}
                  initialFocus
                />
              </PopoverContent>
            </Popover>
          </div>

          <div>
            {!rentalStartDate ? (
              <p className="text-pinkDK">Veuillez indiquer une date souhaitée d'emménagement</p>
            ) : null}
            <button
              className="w-full rounded-full bg-pinkDK py-3 text-white disabled:cursor-not-allowed disabled:bg-pinkDK/50"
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
