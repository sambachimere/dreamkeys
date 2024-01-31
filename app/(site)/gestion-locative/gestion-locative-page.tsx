"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { MapContainer, TileLayer, useMap } from "react-leaflet";

import { MapPinIcon } from "@heroicons/react/24/solid";
import { ChevronRightIcon } from "@heroicons/react/20/solid";
import { SavingsSimulation } from "./savings-simulation";
import { Button } from "@/components/UI/button";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/UI/carousel";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/UI/accordion";
import { GeoSearch } from "@/components/UI/geo-search";

import Phone from "@/public/phone.webp";
import TrustpilotStars from "@/public/logos/trustpilot-stars.svg";
// import DreamKeysGreyLogo from "@/public/grey-logo.png";
import DreamKeysGreyLogo from "@/public/logos/grey-dreamkeys.svg";
import TenantTestimonial from "@/public/tenant-testimonial.png";
import HouseInMountain from "@/public/house-in-mountain.png";

import { useWebsiteStore } from "@/stores/website-store";
import { classNames } from "@/lib/classNames";
import { StyledLink } from "@/components/UI/styled-link";
import { Input } from "@/components/UI/input";
import { Slider } from "@/components/UI/slider";
import { useAppartmentsMapStore } from "@/stores/AppartementsMapStore";
import { Lookup } from "@/types/lib/HERE/lookup";
import { VerticalOwnerList } from "@/components/views/vertical-owner-list";
import { OwnerApplicationFeatures } from "@/components/views/owner-application-features";
import { AuthModal } from "@/components/UI/Modal/auth-modal";
import { Check } from "lucide-react";

export function GestionLocativePage() {
  const [showModalSignInAccess, setShowModalSignInAcces] = useState(false);
  const [setLookupPosition] = useAppartmentsMapStore((state) => [state.setLookupPosition]);
  const [premiumFormula, togglePremiumFormula] = useWebsiteStore((state) => [state.premiumFormula, state.togglePremiumFormula]);
  const [value, setValue] = useState(11938);

  const [applicationFeatures, setApplicationFeatures] = useState({
    rentTracking: true,
    idealTenant: false,
    realTimeNotifications: false,
    onlineWorkTracking: false,
    assistance: false,
  });

  function handleApplicationFeaturesClick(feature) {
    setApplicationFeatures((prevFeatures) => {
      // Create a new object with all features set to false
      const resetFeatures = Object.keys(prevFeatures).reduce((acc, key) => {
        acc[key] = false;
        return acc;
      }, {});

      // Set the clicked feature to true
      return { ...resetFeatures, [feature]: true } as any;
    });
  }

  function handleValueChange(e) {
    const newValue = e.target.value;
    setValue(Number(newValue));
  }

  function handleSliderChange(newValue) {
    setValue(newValue[0]);
  }

  function handleLookupResult(lookupResult: Lookup) {
    if (!lookupResult?.position) return;

    const { lat, lng } = lookupResult.position;
    setLookupPosition({ lat, lng });
  }

  return (
    <div className="">
      <div className="bg-[#F7F7F7]">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 py-10 sm:grid-cols-2 sm:py-20 xl:gap-20">
          <div className="">
            <h2 className="mb-5 text-center text-3xl font-semibold text-pinkDK md:text-4xl xl:text-5xl">
              Mettez votre logement sur DreamKeys.
            </h2>
            <div className="flex flex-col items-center justify-center gap-4">
              <div className="mb-5 flex flex-col items-center">
                <h2 className="text-center text-3xl font-semibold text-blackDK md:text-4xl xl:text-5xl">Vous pourriez gagner</h2>
                <div className="relative flex items-center text-center text-4xl font-semibold text-blackDK md:text-5xl lg:text-7xl">
                  <Input
                    className="h-fit max-w-[150px] border-0 bg-transparent text-center text-4xl font-semibold md:max-w-[270px] md:text-5xl lg:text-7xl"
                    type="number"
                    value={value}
                    onChange={handleValueChange}
                  />
                  <h2 className="absolute -right-9 font-semibold text-blackDK">€</h2>
                </div>
                <p className="sm:text-md text-center text-sm text-blackDK md:text-lg">
                  pour <span className="font-semibold underline">1 an</span> avec un prix moyen estimé à 1029 € par mois
                </p>
              </div>
              <Slider value={[value]} max={100000} step={50} className="md:w-[80%]" onValueChange={handleSliderChange} />
              <Link href="" className="text-md my-3 text-center font-medium text-blackDK underline sm:text-lg lg:my-5">
                Découvrez comment nous estimons vos revenus{" "}
              </Link>

              <div className="mx-auto flex w-full items-center justify-center md:w-[80%]">
                <div className="relative flex w-full justify-center">
                  <MapPinIcon className="absolute left-2 top-1/2 z-30 w-7 -translate-y-1/2 text-darkBlueDK" />
                  <GeoSearch
                    onLookupResult={handleLookupResult}
                    className="h-12 w-full md:w-full"
                    inputClassname="h-12 text-md pl-10"
                    placeholder="Paris"
                  />
                </div>
              </div>

              <Button
                className="mt-3 w-full whitespace-nowrap rounded-full bg-pinkDK py-5 text-lg text-white hover:bg-pinkDK hover:text-white md:mt-5 md:w-[80%] md:text-xl lg:py-7"
                onClick={() => setShowModalSignInAcces(true)}
              >
                Appuyer pour commencer
              </Button>
              {/* <Link
                href=""
                className={classNames(
                  "flex text-pinkDK font-normal whitespace-nowrap text-center text-md sm:text-lg md:text-xl items-center gap-2 underline"
                )}
              >
                Appuyer pour commencer
                <ChevronRightIcon className="w-8 h-8 text-pinkDK" />
              </Link> */}
              {/* <Button
                className={
                  classNames()
                  "text-md flex items-center gap-2 whitespace-nowrap bg-transparent text-center font-normal text-pinkDK underline hover:bg-transparent sm:text-lg md:text-xl",
                }
                onClick={() => setShowModalSignInAcces(true)}
              >
                Appuyer pour commencer
                <ChevronRightIcon className="h-8 w-8 text-pinkDK" />
              </Button> */}
            </div>
          </div>

          <div className="z-30 h-[350px] w-full sm:h-full">
            <MapContainer
              doubleClickZoom={false}
              // ref={(map) => {
              //   if (!map || mapRef.current) return;
              //   mapRef.current = map;
              //   _onMapInit();
              // }}
              style={{
                height: "100%",
              }}
              center={[48.85717, 2.3414]}
              zoom={13}
              scrollWheelZoom={true}
              inertia={true}
              className="rounded-2xl"
            >
              <TileLayer
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>'
                url="https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png"
              />
            </MapContainer>
          </div>
        </div>
      </div>

      <div className="space-y-10 bg-[#F7F7F7] px-5 py-10 md:space-y-20 md:py-20">
        <div className="space-y-3 text-center text-2xl font-semibold  text-blackDK md:text-4xl lg:text-5xl">
          <h1 className="text-center font-semibold ">
            Nous vous trouvons un locataire <br className="hidden sm:block" /> en 15 jours.{" "}
            <span className="text-pinkDK">Promis.</span>
          </h1>
          <h2 className="mt-2 text-center text-xl md:text-3xl">
            <span className="text-[#6C6C6C]">Commencer sur DreamKeys,</span> c'est facile
          </h2>
        </div>
        <div className="flex flex-col items-center justify-center gap-10 sm:flex-row md:gap-20">
          <div className="flex flex-col items-center space-y-2 text-center">
            <div className="w-44 md:w-80">
              <Image src={Phone} alt="Phone image" className="" />
            </div>

            <div>
              <Link
                href="/appartements/location-rue-de-la-paix-75002-paris-meuble-29"
                className="text-center text-sm font-semibold text-darkBlueDK underline md:text-lg "
              >
                Voir l'exemple d'une visite guidée
              </Link>
            </div>
          </div>
          <VerticalOwnerList />
        </div>

        <SavingsSimulation />
      </div>
      <div className="py-10 md:py-20">
        <h1 className="text-center text-2xl font-semibold leading-tight text-darkBlueDK md:text-4xl lg:text-5xl">
          Choisissez la formule
          <br className="hidden sm:block" /> qui vous convient.
        </h1>

        <div className="mx-auto mt-10 max-w-7xl space-y-10 px-5">
          <div>
            <div className="flex justify-center py-4">
              <div className="inline-flex rounded-full bg-[#F6F6F7] shadow">
                <button
                  onClick={() => togglePremiumFormula()}
                  className={`rounded-full px-10 py-5 text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-[#04A357] focus:ring-offset-2 focus:ring-offset-gray-100 md:px-20 md:text-2xl  ${
                    premiumFormula ? "" : "bg-[#04A357] text-white"
                  }`}
                >
                  Standard
                </button>
                <button
                  onClick={() => togglePremiumFormula()}
                  className={`rounded-full px-10 py-5 text-sm font-semibold text-gray-700 focus:outline-none focus:ring-2 focus:ring-[#04A357] focus:ring-offset-2 focus:ring-offset-gray-100 md:px-20 md:text-2xl ${
                    premiumFormula ? "bg-[#04A357] text-white" : ""
                  }`}
                >
                  Premium
                </button>
              </div>
            </div>
          </div>

          <div className="grid gap-10 lg:grid-cols-2">
            <Formula
              iconInfos={{ src: "/icons/customer.webp", name: "Mise en location icon", width: 50, height: 50 }}
              title={"Mise en location"}
              standardPercent="75"
              premiumPercent="100"
              services={
                <>
                  <Service
                    classNames="text-md md:text-lg py-4 border-b-[1.5px] border-blackDK"
                    text="Reportage photo détaillé avec une visite virtuelle 360°"
                  />
                  <Service
                    classNames="text-md md:text-lg py-4 border-b-[1.5px] border-blackDK"
                    text="Choix minutieux du locataire et validation du dossier par un conseillé dédié"
                  />
                  <Service
                    classNames="text-md md:text-lg py-4"
                    text="Rédaction du contrat de location et réalisation des états des lieux"
                  />
                </>
              }
              premiumServices={
                <>
                  <Service
                    classNames="font-semibold text-md md:text-lg py-4 border-b-[1.5px] border-blackDK opacity-2"
                    text="Récupération de vos clés où vous le souhaitez"
                    premium
                  />
                  <Service
                    classNames="font-semibold text-md md:text-lg py-4 border-b-[1.5px] border-blackDK"
                    text="Gestion des travaux et de l'ameublement pré-location"
                    premium
                  />
                  <Service
                    classNames="font-semibold text-md md:text-lg py-4"
                    text="Mise en avant via des publicités. 
                Donc plus de choix entre les candidatures."
                    premium
                  />
                </>
              }
            ></Formula>
            <Formula
              iconInfos={{ src: "/icons/people.webp", name: "Gestion locative complète", width: 50, height: 50 }}
              title={"Gestion locative complète"}
              standardPercent="3,9"
              premiumPercent="5,9"
              services={
                <>
                  <Service
                    classNames="text-md md:text-lg py-4 border-b-[1.5px] border-blackDK"
                    text="Paiement des loyers à J+5"
                  />
                  <Service
                    classNames="text-md md:text-lg py-4 border-b-[1.5px] border-blackDK"
                    text="Gestion administrative & comptable :"
                    subText="Quittances de loyers, avis d'échéances, préavis, gestion du dépôt de garantie..."
                  />
                  <Service
                    classNames="text-md md:text-lg py-4"
                    text="Gestion de la relation avec votre locataire et des incidents dans les logements"
                  />
                </>
              }
              premiumServices={
                <>
                  <Service
                    classNames="font-semibold text-md md:text-lg py-4 border-b-[1.5px] border-blackDK"
                    text="Paiement de vos charges de copropriété"
                    premium
                  />
                  <Service
                    classNames="font-semibold text-md md:text-lg py-4 border-b-[1.5px] border-blackDK"
                    text="Relocation offerte si votre locataire reste moins de 6 mois"
                    premium
                  />
                  <Service
                    classNames="font-semibold text-md md:text-lg py-4"
                    text="Gestion intégrale de votre contentieux en cas d'impayé"
                    premium
                  />
                </>
              }
            />
          </div>
        </div>
      </div>

      <div className="relative py-10 md:py-20">
        <Image
          alt="Background image"
          className="absolute inset-0 h-full w-full object-cover object-center"
          height="400"
          src="/shape.png"
          style={{
            aspectRatio: "600/400",
            objectFit: "cover",
          }}
          width="600"
        />
        {/* <div className="absolute inset-0 bg-gradient-to-r from-[#EBE6E3]/95 via-[#EBE6E3]/95 to-[#EBE6E3]/95" /> */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#F7F7F7]/[0.97] via-[#F7F7F7]/[0.97] to-[#F7F7F7]/[0.97]" />

        <div className="pb-5 md:pb-10">
          <div className="relative space-y-3 text-center text-2xl font-semibold text-blackDK md:text-4xl lg:text-5xl">
            <h2>Nos clients en parlent</h2>
            <h2>mieux que nous</h2>
          </div>
        </div>

        <div className="mx-auto flex w-full flex-col items-center">
          <Carousel className="w-full md:max-w-4xl lg:max-w-6xl xl:max-w-7xl">
            <CarouselContent>
              {Array.from({ length: 5 }).map((_, index) => (
                <CarouselItem key={index}>
                  {/* <div className="p-10 flex gap-20"> */}
                  <div className="grid gap-10 p-5 sm:gap-20 sm:p-10 md:grid-cols-2 lg:grid-cols-3">
                    <div className="lg:col-span-2">
                      <div className="flex items-center justify-between">
                        <h1 className="h-20 text-[150px] leading-none text-[#C2C2C2] lg:h-40 lg:text-[250px]">“</h1>
                        <div>
                          <Image src={TrustpilotStars} alt="Trustpilot star" className="w-32 lg:w-52" />
                        </div>
                      </div>
                      <div className="space-y-5 text-justify lg:text-xl xl:space-y-10 xl:text-2xl">
                        <p>
                          DreamKeys a très rapidement envoyé un photographe ainsi qu'une personne pour les bilans énergétiques.
                          Tout s'est fait en quelques jours avant notre départ en vacances. Ils ont trouvé un locataire en moins
                        </p>
                        <p>
                          Tout s'est fait en quelques jours avant notre départ en vacances. Ils ont trouvé un locataire en moins
                          de 2 semaines. Ils répondent très rapidement et sont à l'écoute. Je recommande VIVEMENT.
                        </p>
                      </div>
                      <div className="mt-10 flex items-center justify-between gap-5 md:mt-20">
                        <div className="text-lg lg:text-xl xl:text-2xl">
                          <p className="font-semibold text-darkBlueDK">Kamshi & Béatrice</p>
                          <p>Retour expérience Propriétaire</p>
                        </div>
                        <div>
                          <Image src={DreamKeysGreyLogo} alt="DreamKeys grey logo" className="w-28" />
                        </div>
                      </div>
                    </div>

                    <div className="relative mx-3">
                      <CarouselPrevious className="-left-5" />
                      <Image src={TenantTestimonial} alt="DreamKeys grey logo" className="mx-auto rounded-2xl" />
                      <CarouselNext className="-right-5" />
                    </div>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            {/* <CarouselPrevious />
          <CarouselNext /> */}
          </Carousel>
        </div>
      </div>

      <div className="space-y-5 bg-[#F7F7F7] px-5 py-10 md:space-y-10 md:py-20">
        <h2 className="py-5 text-center text-2xl font-semibold leading-normal text-blackDK md:py-10 md:text-4xl lg:text-5xl">
          Découvrez une nouvelle façon de <br className="hidden md:block" /> louer votre appartement
        </h2>

        <OwnerApplicationFeatures />

        <div className="flex items-center justify-center md:pt-10">
          <Link
            href="/gestion-locative"
            className={classNames(
              "text-md flex items-center gap-4 whitespace-nowrap rounded-full px-6 text-center font-normal text-pinkDK sm:text-lg md:text-2xl",
            )}
          >
            Mettre mon logement en ligne
            <ChevronRightIcon className="h-8 w-8 text-pinkDK" />
          </Link>
        </div>
      </div>

      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-10 sm:grid-cols-2 md:gap-20 md:py-20">
        <div className="flex flex-col justify-between space-y-10 text-lg md:space-y-20">
          <h1 className="text-2xl font-semibold leading-tight text-blackDK sm:text-2xl md:text-4xl lg:text-5xl xl:text-6xl">
            Sécurisez vos loyers avec notre assurance loyers impayés à 2,5% TTC du loyer.
          </h1>
          <StyledLink
            href=""
            className={classNames(
              "flex items-center gap-4 whitespace-nowrap rounded-full bg-pinkDK px-6 py-3 text-center text-lg font-medium text-white hover:bg-pinkDK hover:text-white lg:text-2xl",
            )}
            name="En savoir plus sur l'assurance"
          />
        </div>
        <div>
          <Image src={HouseInMountain} alt="House in mountain" className="rounded-2xl" />
        </div>
      </div>

      <div className="mb:pb-20 space-y-5 px-5 pb-10 md:space-y-10">
        <h2 className="py-5 text-center text-2xl font-semibold leading-normal text-blackDK md:py-10 md:text-4xl lg:text-5xl">
          Des questions ? Voici des réponses.
        </h2>

        <Accordion type="multiple" className="mx-auto w-full max-w-7xl">
          <AccordionItem value="faq-1" className="mr-2 text-lg text-blackDK md:text-2xl">
            <AccordionTrigger className="text-start hover:no-underline">
              Quels sont les honoraires en tant que locataire ?
            </AccordionTrigger>
            <AccordionContent className="text-sm font-light md:text-lg">
              Les honoraires pour nos locataires sont définis par un prix au mètre carré selon la zone du logement, définis par le
              décret n°2014-890. L'état des lieux est facturé 3€ TTC / m2 de surface habitable.
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="faq-2" className="mr-2 text-lg text-blackDK md:text-2xl">
            <AccordionTrigger className="text-start hover:no-underline">
              Est-ce qu'il est possible de faire des visites de logements en physique ?
            </AccordionTrigger>
            <AccordionContent className="text-sm font-light md:text-lg">
              Les honoraires pour nos locataires sont définis par un prix au mètre carré selon la zone du logement, définis par le
              décret n°2014-890. L'état des lieux est facturé 3€ TTC / m2 de surface habitable.
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="faq-3" className="mr-2 text-lg text-blackDK md:text-2xl">
            <AccordionTrigger className="text-start hover:no-underline">
              Comment déposer mon dossier pour candidater à un logement ?
            </AccordionTrigger>
            <AccordionContent className="text-sm font-light md:text-lg">
              Les honoraires pour nos locataires sont définis par un prix au mètre carré selon la zone du logement, définis par le
              décret n°2014-890. L'état des lieux est facturé 3€ TTC / m2 de surface habitable.
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="faq-4" className="mr-2 border-b-0 text-lg text-blackDK md:text-2xl">
            <AccordionTrigger className="text-start hover:no-underline">
              Quels sont les honoraires en tant que propriétaire bailleur ?
            </AccordionTrigger>
            <AccordionContent className="text-sm font-light md:text-lg">
              Les honoraires pour nos locataires sont définis par un prix au mètre carré selon la zone du logement, définis par le
              décret n°2014-890. L'état des lieux est facturé 3€ TTC / m2 de surface habitable.
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </div>
      <div className="flex items-center justify-center pb-10 lg:pb-20">
        <Button
          className={classNames(
            "flex items-center gap-4 whitespace-nowrap rounded-full bg-pinkDK px-6 py-6 text-center text-lg font-medium text-white hover:bg-pinkDK hover:text-white lg:text-2xl",
          )}
          onClick={() => setShowModalSignInAcces(true)}
        >
          Commencer
        </Button>
        {/* <StyledLink
          href=""
          className={classNames(
            "flex py-3 bg-pinkDK text-white font-medium hover:bg-pinkDK hover:text-white rounded-full px-6 whitespace-nowrap text-center text-lg lg:text-2xl items-center gap-4"
          )}
          name="Commencer"
        /> */}
      </div>
      <AuthModal openModal={showModalSignInAccess} setOpenModal={setShowModalSignInAcces} noRedirection />
    </div>
  );
}

function Formula({
  iconInfos,
  title,
  standardPercent,
  premiumPercent,
  services,
  premiumServices,
}: {
  iconInfos?: { src: string; name: string; width: number; height: number };
  title: string;
  standardPercent: string;
  premiumPercent: string;
  services: React.ReactNode;
  premiumServices: React.ReactNode;
}) {
  const [premiumFormula] = useWebsiteStore((state) => [state.premiumFormula]);

  return (
    <div className="flex flex-col items-center rounded-3xl border py-5 text-blackDK shadow-lg md:py-10">
      <div className="flex flex-col items-center gap-3 px-5 md:px-10">
        <Image src={iconInfos?.src} alt={iconInfos?.name} width={iconInfos?.width} height={iconInfos?.height} className="w-10" />
        <h3 className="text-center text-xl font-semibold lg:text-2xl">{title}</h3>
      </div>

      <div className="w-full px-5 pb-5 pt-10 md:px-10 lg:pb-10 lg:pt-10">
        <div className="flex items-center justify-around">
          <div className="space-y-3 text-center">
            <p className={`font-medium lg:text-lg ${!premiumFormula && "bg-[#04A357] text-white"} rounded-lg px-2 py-1`}>
              Standard
            </p>
            <p className="text-4xl font-semibold lg:text-5xl">{standardPercent}%</p>
          </div>
          <div className="h-20 w-[1px] bg-blackDK" />
          <div className="space-y-3 text-center">
            <p className={`font-medium lg:text-lg ${premiumFormula && "bg-[#04A357] text-white"} rounded-lg px-2 py-1`}>
              Premium
            </p>
            <p className="text-4xl font-semibold lg:text-5xl">{premiumPercent}%</p>
          </div>
        </div>
        <div>
          <p className="mt-2 text-center text-lg md:text-xl">d'un mois de loyer</p>
        </div>
      </div>

      {/* <div>{children}</div> */}
      <div className="w-full px-5 md:px-10">{services}</div>
      <div className={`w-full ${premiumFormula ? "border-2" : "border"} border-[#50FB94] bg-[#EFFFF7] px-5 md:px-10`}>
        {premiumServices}
      </div>

      <div className="px-5 md:px-10">
        <Button
          className="mt-10 rounded-full bg-blackDK px-20 py-5 text-xl text-white hover:bg-pinkDK hover:text-white md:text-2xl lg:py-7"
          onClick={() => {}}
        >
          C'est parti
        </Button>
        <p className="mt-2 text-center">charges comprises TTC / mois</p>
      </div>
    </div>
  );
}

function Service({
  premium = false,
  classNames,
  text,
  subText,
  premiumTabIsActive,
}: {
  premium?: boolean;
  classNames?: string;
  text;
  subText?: string;
  premiumTabIsActive?: boolean;
}) {
  const [premiumFormula] = useWebsiteStore((state) => [state.premiumFormula]);

  return (
    <div
      className={`items-center gap-5 space-y-2  sm:flex sm:space-y-0 ${classNames} ${
        premium && !premiumFormula ? "opacity-20" : "opacity-100"
      }`}
    >
      {premium ? (
        <p className="w-[75px] min-w-[75px] rounded-lg bg-[#04A357] px-2 py-1 text-center text-sm font-normal text-white md:text-sm">
          Premium
        </p>
      ) : null}

      <div className="flex gap-4">
        {premium ? null : <Check className="bg-semibold w-[20px] min-w-[20px] text-blackDK" />}
        <div>
          <p className="text-[16px]">{text}</p>
          <p className="text-sm font-normal">{subText}</p>
        </div>
      </div>
    </div>
  );
}
