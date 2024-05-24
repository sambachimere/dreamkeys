"use client";

import { memo, useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { ClockIcon } from "@heroicons/react/24/outline";
import { XMarkIcon } from "@heroicons/react/24/outline";

import { Modal } from "@/components/ui/custom/modals/modal";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Separator } from "@/components/ui/separator";
import { Card } from "@/components/ui/card";
import { AlternateFooter } from "@/components/views/website/alternate-footer";
import { Applications, createApplication } from "@/services/client/application-service";
import { toast } from "@/components/ui/use-toast";
import Link from "next/link";
import { ApplicationStatuses } from "@/types/database/application-statuses";
import { cn, formatDateFromDbToInput } from "@/lib/utils";
import { Session } from "@supabase/supabase-js";
import {
  Properties,
  getAvailablePropertiesByCoordinates,
  getIsCurrentPropertyOccupied,
} from "@/services/client/properties-service";
import { TenantFiles } from "@/services/client/tenant-files-service";
import { AppartmentGalerySummary } from "@/components/views/appartments/appartment-details/appartment-galery-summary";
import { usePropertiesStore } from "@/stores/properties/properties-store";
import { PropertyFeeDetails } from "@/components/views/appartments/appartment-details/property-fee-details";
import { PropertyEnergyCosts } from "@/components/views/appartments/appartment-details/property-energy-costs";
import { PropertyCharacteristics } from "@/components/views/appartments/appartment-details/property-characteristics";
import { PropertyGeneralFeatures } from "@/types/database/Properties/PropertyGeneralFeatures";
import { PropertyAssetsList } from "@/components/views/appartments/appartment-details/property-assets";
import { MapContainer, TileLayer } from "react-leaflet";
import { PropertyGeoCoords } from "@/types/database/Properties/PropertyGeoCoords";
import { CustomMarker } from "@/components/ui/custom/map/custom-marker";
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

/** In meters */
const NEARBY_PROPERTIES_RADIUS = 2000;

export type AppartementProps = {
  children?: React.ReactNode;
  session: Session;
  property: Properties["Row"];
  profile: Profiles["Row"];
  tenantFile: TenantFiles["Row"];
  application: Applications["Row"];

  // optimisation
  propertyPublicMediaFile?: PublicMediaFile[];
};
export function Appartement({
  session,
  property,
  profile,
  tenantFile,
  application,
  propertyPublicMediaFile = [],
}: AppartementProps) {
  const router = useRouter();
  const propertyGeneralFeatures = property?.general_features as PropertyGeneralFeatures;

  const [selectedProperty, setSelectedProperty] = usePropertiesStore((state) => [
    state.selectedProperty,
    state.setSelectedProperty,
  ]);

  const [applicationData, setApplicationData] = useState(application);
  const [showApplicationModal, setShowApplicationModal] = useState(false);
  const [mapBounds, setMapBounds] = useState<L.LatLngBounds>(null);
  const [nearbyProperties, setNearbyProperties] = useState<Properties["Row"][]>([]);
  const [isPropertyOccupied, setIsPropertyOccupied] = useState(false);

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
    const isOccupied = await getIsCurrentPropertyOccupied({ propertyId: property.property_id });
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

    const properties = await getAvailablePropertiesByCoordinates({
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

      const application = await createApplication({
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
    if (!session) {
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

  if (!selectedProperty) {
    return <p className="text-xl text-pinkDK">Bien en cours de chargement...</p>;
  }

  return (
    <div className="mx-auto max-w-5xl px-5 py-5 sm:px-6 2xl:px-0">
      <header className="mb-5">
        <h1 className="mb-2 text-xl font-bold text-black lg:text-3xl">{property?.webpage_title}</h1>
      </header>

      <div className="flex flex-col gap-8">
        <AppartmentGalerySummary propertyPublicMediaFile={propertyPublicMediaFile} />

        <PropertyCharacteristics property={property} />
      </div>

      <div className="property-details flex gap-10 py-5 sm:py-10 2xl:px-0">
        <div className="w-full">
          {/* <div className="description-mobile px-3 lg:hidden">
            <div className="space-y-3">
              <div className="flex gap-2">
                <HomeIcon className="h-5 w-5 text-greenDK" />
                <p className="">
                  {property?.number_of_rooms === '1' ? 'Studio' : 'T' + property?.number_of_rooms} ●{' '}
                  {property?.furnished === PropertyStates.FURNISHED ? 'Meublé' : 'Non meublé'}
                </p>
              </div>
              <div className="flex gap-2">
                <MapPinIcon className="h-5 w-5 text-greenDK" />
                <p className="text-greenDK">{property?.address}</p>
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
              <div className="flex gap-2">
                <CalendarIcon className="h-5 w-5 text-greenDK" />
                <p>Disponibilité : {property.availability}</p>
              </div>
            </div>
            <Separator className="my-5" />
          </div> */}

          <div className="description-mobile mb-8 h-fit flex-col lg:hidden">
            {!isPropertyOccupied ? (
              <Card className="mb-4 flex items-center gap-8 rounded-2xl py-4 pl-8 pr-4 shadow-shadowCardDK">
                <div className="w-10">
                  <ClockIcon className="h-10 w-10 text-pinkDK" />
                </div>
                <div className="flex w-full flex-col">
                  <p className="mb-1 text-xl font-bold">3 jours restant</p>
                  <p className="text-xs">Ce propriétaire va bientôt sélectionner son futur locataire.</p>
                </div>
              </Card>
            ) : null}

            <Card className="mb-6 rounded-2xl p-5 shadow-shadowCardDK">
              <div className="mb-5 flex flex-col pl-1 text-black">
                <p className="ml-4 text-lg font-bold">{property.rent || "N/A"}€ cc / mois</p>
                {!isPropertyOccupied ? (
                  <div className="flex items-center">
                    <span className="mr-2 h-2 w-2 rounded-full bg-greenDK shadow-[0px_0px_4px_1px_#50FB94]"></span>
                    <p className="text-sm">Disponibilité {property.availability.toLowerCase()}</p>
                  </div>
                ) : null}
              </div>

              <div className="mb-5 flex flex-col justify-center gap-2">
                <_ApplicationButton />
              </div>

              <div className="mb-4 flex flex-col gap-2 pl-1">
                <div className="flex justify-between">
                  <p className="text-sm font-semibold underline">Dépot de garantie</p>
                  <p className="text-sm">{propertyGeneralFeatures?.security_deposit || "N/A"}€</p>
                </div>
                <div className="flex justify-between">
                  <p className="text-sm font-semibold underline">Honoraires de location</p>
                  <p className="text-sm">{propertyGeneralFeatures?.rental_fees || "N/A"}€</p>
                </div>
                <div className="flex justify-between">
                  <p className="text-sm font-semibold underline">Loyer mensuel</p>
                  <p className="text-sm">{property.rent || "N/A"}€</p>
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <p className="pl-1 text-xl font-bold">Total</p>

                <div className="flex gap-2">
                  <div className="flex w-full flex-col items-center justify-center rounded-lg bg-lightGrayDK px-2 py-4 text-center">
                    <p className="mb-2 text-sm font-semibold">Premier mois</p>
                    <p className="text-lg font-bold">
                      {propertyGeneralFeatures?.rental_fees + property.rent || "N/A"}€
                    </p>
                  </div>
                  <div className="flex w-full flex-col items-center justify-center rounded-lg bg-lightGrayDK px-2 py-4 text-center">
                    <p className="mb-2 text-sm font-semibold">Les mois suivants</p>
                    <p className="text-lg font-bold">{property.rent || "N/A"}€</p>
                  </div>
                </div>
              </div>

              {!isPropertyOccupied ? (
                <>
                  <Separator className="mb-3 mt-5" />
                  <div className="flex flex-col text-center">
                    <p className="mb-2 text-xl font-bold">
                      <span className="text-pinkDK">3</span> jours restant
                    </p>
                    <p className="text-sm">Ce logement ne sera bientôt plus disponible</p>
                  </div>
                </>
              ) : null}
            </Card>

            {/* TODO */}
            {/* <div className="flex flex-col">
              <div className="mb-4 flex items-center gap-3 px-2">
                <Avatar>
                  <AvatarImage src="https://github.com/shadcn.png" />
                  <AvatarFallback>CN</AvatarFallback>
                </Avatar>
                <div className="text-black">
                  <p className="text-sm font-bold lg:text-base">Ce logement est présenté par Paul</p>
                </div>
              </div>

              <div className="mb-2 flex flex-col px-2 text-xs">
                <p>Paul est actuellement en ligne.</p>
                <p>Commencez la discussion si vous avez la moindre question.</p>
              </div>

              <button className="rounded-md bg-gray-800 p-3 font-bold text-white" onClick={() => {}}>
                Discuter avec Paul
              </button>
            </div> */}
          </div>

          <div>
            <h3 className="mb-5 ml-8 text-xl font-bold text-black">
              Description <span className="text-white">- DK-{property.reference}</span>
            </h3>
            <p className="text-sm lg:text-base">
              {property?.webpage_description ? property?.webpage_description : "Description à venir"}
            </p>
          </div>

          <Separator className="my-5" />

          <div>
            <h3 className="mb-5 ml-8 text-xl font-bold text-black">Les atouts de ce logement</h3>
            <PropertyAssetsList property={property} />
          </div>

          <Separator className="my-5" />

          <div>
            <PropertyFeeDetails property={property} />
          </div>

          <Separator className="my-5" />

          <div>
            <h3 className="mb-5 ml-8 text-xl font-bold text-black">Dépenses énergétiques</h3>
            <PropertyEnergyCosts property={property} />
          </div>
        </div>

        <div className="description-desktop sticky top-20 z-20 hidden h-fit min-w-[350px] flex-col lg:flex">
          {!isPropertyOccupied ? (
            <Card className="z-20 mb-4 flex items-center gap-8 rounded-2xl py-4 pl-8 pr-4 shadow-shadowCardDK">
              <div className="w-10">
                <ClockIcon className="h-10 w-10 text-pinkDK" />
              </div>

              <div className="flex w-full flex-col">
                <p className="mb-1 text-xl font-bold">3 jours restant</p>
                <p className="text-xs">Ce propriétaire va bientôt sélectionner son futur locataire.</p>
              </div>
            </Card>
          ) : null}

          <Card className="z-20 mb-6 rounded-2xl p-5 shadow-shadowCardDK">
            <div className="mb-5 flex flex-col pl-1 text-black">
              <p className="ml-4 text-lg font-bold">{property.rent || "N/A"}€ cc / mois</p>
              <div className="flex items-center">
                {isPropertyOccupied ? (
                  <>
                    <span className="mr-2 h-2 w-2 rounded-full bg-pinkDK shadow-[0px_0px_4px_1px_#FF385D]"></span>
                    <p className="text-sm">Location en cours</p>
                  </>
                ) : (
                  <>
                    <span className="mr-2 h-2 w-2 rounded-full bg-greenDK shadow-[0px_0px_4px_1px_#50FB94]"></span>
                    <p className="text-sm">Disponibilité {property.availability.toLowerCase()}</p>
                  </>
                )}
              </div>
            </div>

            <div className="mb-5 flex flex-col justify-center gap-2">
              <_ApplicationButton />
            </div>

            <div className="mb-4 flex flex-col gap-2 pl-1">
              <div className="flex justify-between">
                <p className="text-sm font-semibold underline">Dépot de garantie</p>
                <p className="text-sm">{propertyGeneralFeatures?.security_deposit || "N/A"}€</p>
              </div>
              <div className="flex justify-between">
                <p className="text-sm font-semibold underline">Honoraires de location</p>
                <p className="text-sm">{propertyGeneralFeatures?.rental_fees || "N/A"}€</p>
              </div>
              <div className="flex justify-between">
                <p className="text-sm font-semibold underline">Loyer mensuel</p>
                <p className="text-sm">{property.rent || "N/A"}€</p>
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <p className="pl-1 text-xl font-bold">Total</p>

              <div className="flex gap-2">
                <div className="flex w-full flex-col items-center justify-center rounded-lg bg-lightGrayDK px-2 py-4 text-center">
                  <p className="mb-2 text-sm font-semibold">Premier mois</p>
                  <p className="text-lg font-bold">{propertyGeneralFeatures?.rental_fees + property.rent || "N/A"}€</p>
                </div>
                <div className="flex w-full flex-col items-center justify-center rounded-lg bg-lightGrayDK px-2 py-4 text-center">
                  <p className="mb-2 text-sm font-semibold">Les mois suivants</p>
                  <p className="text-lg font-bold">{property.rent || "N/A"}€</p>
                </div>
              </div>
            </div>

            {!isPropertyOccupied ? (
              <>
                <Separator className="mb-3 mt-5" />
                <div className="flex flex-col text-center">
                  <p className="mb-2 text-xl font-bold">
                    <span className="text-pinkDK">3</span> jours restant
                  </p>
                  <p className="text-sm">Ce logement ne sera bientôt plus disponible</p>
                </div>
              </>
            ) : null}
          </Card>

          {/* TODO */}
          {/* <div className="z-20 flex flex-col ">
            <div className="mb-4 flex items-center gap-3 px-2">
              <Avatar>
                <AvatarImage src="https://github.com/shadcn.png" />
                <AvatarFallback>CN</AvatarFallback>
              </Avatar>
              <div className="text-black">
                <p className="text-sm font-bold lg:text-base">Ce logement est présenté par Paul</p>
              </div>
            </div>

            <div className="mb-2 flex flex-col px-2 text-xs">
              <p>Paul est actuellement en ligne.</p>
              <p>Commencez la discussion si vous avez la moindre question.</p>
            </div>

            <button className="rounded-md bg-gray-800 p-3 font-bold text-white" onClick={() => {}}>
              Discuter avec Paul
            </button>
          </div> */}
        </div>
      </div>

      <div className="property-location mb-8">
        <p className="mb-4 text-xl font-bold text-black">Où se situe le logement</p>
        <p className="mb-4 text-sm">{property.address}</p>

        <PropertyMapLocation
          property={property}
          onBoundsLoaded={(bounds) => {
            if (!mapBounds) {
              setMapBounds(bounds);
            }
          }}
        />
      </div>

      <div className="property-location">
        <p className="mb-2 text-xl font-bold text-black">Nos autres logements à proximité de {property.address}</p>

        <div className="flex flex-wrap items-center justify-center gap-8 lg:justify-start">
          {nearbyProperties.map((property) => (
            <PropertySmallCard key={`PropertySmallCard-${property.property_id}`} property={property} />
          ))}
        </div>
      </div>

      {/* FOOTER START */}
      {/* <div className="mobile-footer fixed bottom-0 left-0 z-30 flex h-20 w-full items-center justify-between border-t bg-white p-5 lg:hidden">
        <button className="rounded-full border border-pinkDK px-5 py-3 text-pinkDK" onClick={() => {}}>
          Visite virtuelle
        </button>
        <button className="rounded-full bg-pinkDK px-5 py-3 text-white" onClick={() => setShowApplicationModal(true)}>
          Candidater
        </button>
      </div> */}

      <AlternateFooter />
      {/* FOOTER END */}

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

type PropertyMapLocationProps = {
  property: Properties["Row"];
  onBoundsLoaded?: (bounds: L.LatLngBounds) => void;
};
const PropertyMapLocation = memo(({ property, onBoundsLoaded }: PropertyMapLocationProps) => {
  const propertyGeoCoords = property?.geo_coords as PropertyGeoCoords;

  return (
    <div className="leaftlet-container aspect-square h-full w-full md:aspect-video">
      <MapContainer
        className="z-0 h-full w-full"
        ref={(map) => {
          if (!map) return;
          console.log("[PropertyMapLocation] setting bounds", map.getBounds());
          onBoundsLoaded?.(map.getBounds());
        }}
        center={[propertyGeoCoords.lat, propertyGeoCoords.lng]}
        zoom={14}
        scrollWheelZoom={false}
      >
        <TileLayer
          attribution='<a href="https://jawg.io" title="Tiles Courtesy of Jawg Maps" target="_blank">&copy; <b>Jawg</b>Maps</a> &copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://tile.jawg.io/jawg-streets/{z}/{x}/{y}{r}.png?access-token=FDNXXSskGjmIB6w9d06uOPGOgZk0KytljnrMcrguxC0GTjmXbsmvlZFVqSJgD2fR"
        />
        <CustomMarker
          position={[propertyGeoCoords.lat, propertyGeoCoords.lng]}
          showDetails={true}
          property={property}
        />
      </MapContainer>
    </div>
  );
});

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
                    <span>Selectionner une date</span>
                  )}
                  <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                </Button>
              </PopoverTrigger>
              <PopoverContent className="z-[1000] w-auto p-0" align="start">
                <Calendar
                  mode="single"
                  selected={new Date(rentalStartDate)}
                  onSelect={(date) => onChangeRentalStartDate(date.toISOString())}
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
