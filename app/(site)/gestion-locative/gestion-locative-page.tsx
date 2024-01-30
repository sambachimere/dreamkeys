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
      <div className="bg-[#F7F7F7] pt-[64px]">
        <div className="py-10 sm:py-20 px-5 grid sm:grid-cols-2 gap-10 xl:gap-20 max-w-7xl mx-auto">
          <div className="">
            <h2 className="text-pinkDK text-center font-semibold text-3xl md:text-4xl xl:text-5xl mb-5">
              Mettez votre logement sur DreamKeys.
            </h2>
            <div className="flex flex-col gap-4 items-center justify-center">
              <div className="flex flex-col items-center mb-5">
                <h2 className="text-blackDK text-center font-semibold text-3xl md:text-4xl xl:text-5xl">Vous pourriez gagner</h2>
                <div className="text-blackDK text-4xl md:text-5xl lg:text-7xl font-semibold text-center flex items-center relative">
                  <Input
                    className="bg-transparent font-semibold h-fit text-4xl md:text-5xl lg:text-7xl text-center border-0 max-w-[150px] md:max-w-[270px]"
                    type="number"
                    value={value}
                    onChange={handleValueChange}
                  />
                  <h2 className="text-blackDK font-semibold absolute -right-9">€</h2>
                </div>
                <p className="text-blackDK text-sm sm:text-md md:text-lg text-center">
                  pour <span className="underline font-semibold">1 an</span> avec un prix moyen estimé à 1029 € par mois
                </p>
              </div>
              <Slider value={[value]} max={100000} step={50} className="md:w-[80%]" onValueChange={handleSliderChange} />
              <Link href="" className="underline font-medium text-md sm:text-lg text-blackDK my-3 lg:my-5 text-center">
                Découvrez comment nous estimons vos revenus{" "}
              </Link>

              <div className="relative w-full sm:w-4/5">
                <MapPinIcon className="text-darkBlueDK w-7 absolute z-30 top-1/2 -translate-y-1/2 left-2" />
                <GeoSearch
                  onLookupResult={handleLookupResult}
                  className="h-12 w-full"
                  inputClassname="h-12 text-md pl-10"
                  placeholder="Paris"
                />
              </div>

              {/* <Link
                href=""
                className={classNames(
                  "flex text-pinkDK font-normal whitespace-nowrap text-center text-md sm:text-lg md:text-xl items-center gap-2 underline"
                )}
              >
                Appuyer pour commencer
                <ChevronRightIcon className="w-8 h-8 text-pinkDK" />
              </Link> */}
              <Button
                className={classNames(
                  "flex text-pinkDK font-normal whitespace-nowrap text-center text-md sm:text-lg md:text-xl items-center gap-2 underline bg-transparent hover:bg-transparent"
                )}
                onClick={() => setShowModalSignInAcces(true)}
              >
                Appuyer pour commencer
                <ChevronRightIcon className="w-8 h-8 text-pinkDK" />
              </Button>
            </div>
          </div>

          <div className="h-[350px] sm:h-full w-full z-30">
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

      <div className="px-5 bg-[#F7F7F7] py-10 md:py-20 space-y-10 md:space-y-20">
        <div className="space-y-3 text-2xl md:text-4xl lg:text-5xl  font-semibold text-center text-blackDK">
          <h1 className="font-semibold text-center ">
            Nous vous trouvons un locataire <br className="hidden sm:block" /> en 15 jours.{" "}
            <span className="text-pinkDK">Promis.</span>
          </h1>
          <h2 className="text-center text-xl md:text-3xl mt-2">
            <span className="text-[#6C6C6C]">Commencer sur DreamKeys,</span> c'est facile
          </h2>
        </div>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-10 md:gap-20">
          <div className="text-center space-y-2 flex flex-col items-center">
            <div className="w-44 md:w-80">
              <Image src={Phone} alt="Phone image" className="" />
            </div>

            <div>
              <Link
                href="/appartements/location-rue-de-la-paix-75002-paris-meuble-29"
                className="underline text-darkBlueDK text-center text-sm md:text-lg font-semibold "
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
        <h1 className="text-2xl md:text-4xl lg:text-5xl text-darkBlueDK font-semibold text-center leading-tight">
          Choisissez la formule
          <br className="hidden sm:block" /> qui vous convient.
        </h1>

        <div className="space-y-10 max-w-7xl mx-auto px-5 mt-10">
          <div>
            <div className="flex justify-center py-4">
              <div className="inline-flex rounded-full bg-[#F6F6F7] shadow">
                <button
                  onClick={() => togglePremiumFormula()}
                  className={`px-10 md:px-20 py-5 text-sm md:text-2xl font-semibold rounded-full focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-100 focus:ring-[#04A357]  ${
                    premiumFormula ? "" : "bg-[#04A357] text-white"
                  }`}
                >
                  Standard
                </button>
                <button
                  onClick={() => togglePremiumFormula()}
                  className={`px-10 md:px-20 py-5 text-sm md:text-2xl font-semibold text-gray-700 rounded-full focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-100 focus:ring-[#04A357] ${
                    premiumFormula ? "bg-[#04A357] text-white" : ""
                  }`}
                >
                  Premium
                </button>
              </div>
            </div>
          </div>

          <div className="grid lg:grid-cols-2 gap-10">
            <Formula title={"Mise en location"} standardPercent="75" premiumPercent="100">
              <Service
                classNames="font-semibold text-md md:text-lg py-4 border-b-[1.5px] border-blackDK"
                text="Reportage photo détaillé avec une visite virtuelle 360°"
              />
              <Service
                classNames="font-semibold text-md md:text-lg py-4 border-b-[1.5px] border-blackDK"
                text="Choix minutieux du locataire et validation du dossier par un conseillé dédié"
              />
              <Service
                classNames="font-semibold text-md md:text-lg py-4 border-b-[1.5px] border-blackDK"
                text="Rédaction du contrat de location et réalisation des états des lieux"
              />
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
                classNames="font-semibold text-md md:text-lg pt-4"
                text="Mise en avant via des publicités. 
                Donc plus de choix entre les candidatures."
                premium
              />
            </Formula>
            <Formula title={"Gestion locative complète"} standardPercent="3,9" premiumPercent="5,9">
              <Service
                classNames="font-semibold text-md md:text-lg py-4 border-b-[1.5px] border-blackDK"
                text="Paiement des loyers à J+5"
              />
              <Service
                classNames="font-semibold text-md md:text-lg py-4 border-b-[1.5px] border-blackDK"
                text="Gestion administrative & comptable :"
                subText="Quittances de loyers, avis d'échéances, préavis, gestion du dépôt de garantie..."
              />
              <Service
                classNames="font-semibold text-md md:text-lg py-4 border-b-[1.5px] border-blackDK"
                text="Gestion de la relation avec votre locataire et des incidents dans les logements"
              />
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
                classNames="font-semibold text-md md:text-lg pt-4"
                text="Gestion intégrale de votre contentieux en cas d'impayé"
                premium
              />
            </Formula>
          </div>
        </div>
      </div>

      <div className="relative py-10 md:py-20">
        <Image
          alt="Background image"
          className="absolute inset-0 w-full h-full object-cover object-center"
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
          <div className="relative space-y-3 text-2xl md:text-4xl lg:text-5xl font-semibold text-center text-blackDK">
            <h2>Nos clients en parlent</h2>
            <h2>mieux que nous</h2>
          </div>
        </div>

        <div className="mx-auto w-full flex items-center flex-col">
          <Carousel className="w-full md:max-w-4xl lg:max-w-6xl xl:max-w-7xl">
            <CarouselContent>
              {Array.from({ length: 5 }).map((_, index) => (
                <CarouselItem key={index}>
                  {/* <div className="p-10 flex gap-20"> */}
                  <div className="p-5 sm:p-10 grid md:grid-cols-2 lg:grid-cols-3 gap-10 sm:gap-20">
                    <div className="lg:col-span-2">
                      <div className="flex items-center justify-between">
                        <h1 className="text-[150px] lg:text-[250px] text-[#C2C2C2] leading-none h-20 lg:h-40">“</h1>
                        <div>
                          <Image src={TrustpilotStars} alt="Trustpilot star" className="w-32 lg:w-52" />
                        </div>
                      </div>
                      <div className="space-y-5 xl:space-y-10 lg:text-xl xl:text-2xl text-justify">
                        <p>
                          DreamKeys a très rapidement envoyé un photographe ainsi qu'une personne pour les bilans énergétiques.
                          Tout s'est fait en quelques jours avant notre départ en vacances. Ils ont trouvé un locataire en moins
                        </p>
                        <p>
                          Tout s'est fait en quelques jours avant notre départ en vacances. Ils ont trouvé un locataire en moins
                          de 2 semaines. Ils répondent très rapidement et sont à l'écoute. Je recommande VIVEMENT.
                        </p>
                      </div>
                      <div className="flex items-center justify-between mt-10 md:mt-20 gap-5">
                        <div className="text-lg lg:text-xl xl:text-2xl">
                          <p className="text-darkBlueDK font-semibold">Kamshi & Béatrice</p>
                          <p>Retour expérience Propriétaire</p>
                        </div>
                        <div>
                          <Image src={DreamKeysGreyLogo} alt="DreamKeys grey logo" className="w-28" />
                        </div>
                      </div>
                    </div>

                    <div className="relative mx-3">
                      <CarouselPrevious className="-left-5" />
                      <Image src={TenantTestimonial} alt="DreamKeys grey logo" className="rounded-2xl mx-auto" />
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

      <div className="py-10 md:py-20 space-y-5 md:space-y-10 bg-[#F7F7F7] px-5">
        <h2 className="leading-normal text-2xl md:text-4xl lg:text-5xl py-5 md:py-10 font-semibold text-center text-blackDK">
          Découvrez une nouvelle façon de <br className="hidden md:block" /> louer votre appartement
        </h2>

        <OwnerApplicationFeatures />

        <div className="flex items-center justify-center md:pt-10">
          <Link
            href="/gestion-locative"
            className={classNames(
              "flex text-pinkDK font-normal rounded-full px-6 whitespace-nowrap text-center text-md sm:text-lg md:text-2xl items-center gap-4"
            )}
          >
            Mettre mon logement en ligne
            <ChevronRightIcon className="w-8 h-8 text-pinkDK" />
          </Link>
        </div>
      </div>

      <div className="py-10 md:py-20 px-5 grid sm:grid-cols-2 gap-10 md:gap-20 max-w-7xl mx-auto">
        <div className="text-lg space-y-10 md:space-y-20 flex flex-col justify-between">
          <h1 className="text-2xl sm:text-2xl md:text-4xl lg:text-5xl xl:text-6xl font-semibold text-blackDK leading-tight">
            Sécurisez vos loyers avec notre assurance loyers impayés à 2,5% TTC du loyer.
          </h1>
          <StyledLink
            href=""
            className={classNames(
              "flex py-3 bg-pinkDK text-white font-medium hover:bg-pinkDK hover:text-white rounded-full px-6 whitespace-nowrap text-center text-lg lg:text-2xl items-center gap-4"
            )}
            name="En savoir plus sur l'assurance"
          />
        </div>
        <div>
          <Image src={HouseInMountain} alt="House in mountain" className="rounded-2xl" />
        </div>
      </div>

      <div className="pb-10 mb:pb-20 space-y-5 md:space-y-10 px-5">
        <h2 className="leading-normal text-2xl md:text-4xl lg:text-5xl py-5 md:py-10 font-semibold text-center text-blackDK">
          Des questions ? Voici des réponses.
        </h2>

        <Accordion type="multiple" className="w-full max-w-7xl mx-auto">
          <AccordionItem value="faq-1" className="text-lg md:text-2xl text-blackDK mr-2">
            <AccordionTrigger className="hover:no-underline text-start">
              Quels sont les honoraires en tant que locataire ?
            </AccordionTrigger>
            <AccordionContent className="text-sm md:text-lg font-light">
              Les honoraires pour nos locataires sont définis par un prix au mètre carré selon la zone du logement, définis par le
              décret n°2014-890. L'état des lieux est facturé 3€ TTC / m2 de surface habitable.
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="faq-2" className="text-lg md:text-2xl text-blackDK mr-2">
            <AccordionTrigger className="hover:no-underline text-start">
              Est-ce qu'il est possible de faire des visites de logements en physique ?
            </AccordionTrigger>
            <AccordionContent className="text-sm md:text-lg font-light">
              Les honoraires pour nos locataires sont définis par un prix au mètre carré selon la zone du logement, définis par le
              décret n°2014-890. L'état des lieux est facturé 3€ TTC / m2 de surface habitable.
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="faq-3" className="text-lg md:text-2xl text-blackDK mr-2">
            <AccordionTrigger className="hover:no-underline text-start">
              Comment déposer mon dossier pour candidater à un logement ?
            </AccordionTrigger>
            <AccordionContent className="text-sm md:text-lg font-light">
              Les honoraires pour nos locataires sont définis par un prix au mètre carré selon la zone du logement, définis par le
              décret n°2014-890. L'état des lieux est facturé 3€ TTC / m2 de surface habitable.
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="faq-4" className="text-lg md:text-2xl text-blackDK border-b-0">
            <AccordionTrigger className="hover:no-underline text-start">
              Quels sont les honoraires en tant que propriétaire bailleur ?
            </AccordionTrigger>
            <AccordionContent className="text-sm md:text-lg font-light">
              Les honoraires pour nos locataires sont définis par un prix au mètre carré selon la zone du logement, définis par le
              décret n°2014-890. L'état des lieux est facturé 3€ TTC / m2 de surface habitable.
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </div>
      <div className="flex items-center justify-center pb-10 lg:pb-20">
        <Button
          className={classNames(
            "flex py-6 bg-pinkDK text-white font-medium hover:bg-pinkDK hover:text-white rounded-full px-6 whitespace-nowrap text-center text-lg lg:text-2xl items-center gap-4"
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
  title,
  standardPercent,
  premiumPercent,
  children,
}: {
  title: string;
  standardPercent: string;
  premiumPercent: string;
  children;
}) {
  const [premiumFormula] = useWebsiteStore((state) => [state.premiumFormula]);

  return (
    <div className="rounded-3xl border shadow-lg text-blackDK p-5 md:p-10 flex flex-col items-center">
      <h3 className="text-2xl lg:text-3xl font-semibold text-center">{title}</h3>

      <div className="pb-5 lg:pb-10 pt-10 lg:pt-20 w-full">
        <div className="flex items-center justify-around">
          <div className="text-center space-y-3">
            <p className={`lg:text-xl font-medium ${!premiumFormula && "bg-[#04A357] text-white"} rounded-lg py-1 px-2`}>
              Standard
            </p>
            <p className="text-4xl lg:text-6xl font-semibold">{standardPercent}%</p>
          </div>
          <div className="h-20 w-[1px] bg-blackDK" />
          <div className="text-center space-y-3">
            <p className={`lg:text-xl font-medium ${premiumFormula && "bg-[#04A357] text-white"} rounded-lg py-1 px-2`}>
              Premium
            </p>
            <p className="text-4xl lg:text-6xl font-semibold">{premiumPercent}%</p>
          </div>
        </div>
        <div>
          <p className="text-center text-lg md:text-xl mt-2">d'un mois de loyer</p>
        </div>
      </div>

      <div>{children}</div>
      <div>
        <Button
          className="bg-pinkDK text-white text-xl md:text-2xl rounded-full hover:bg-pinkDK hover:text-white px-20 py-5 lg:py-7 mt-10"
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
      className={`sm:flex items-center gap-5  space-y-2 sm:space-y-0 ${classNames} ${
        premium && !premiumFormula ? "opacity-20" : "opacity-100"
      }`}
    >
      {premium ? (
        <p className="text-sm md:text-md font-normal text-white bg-[#04A357] rounded-lg px-2 py-1 w-fit">Premium</p>
      ) : null}

      <div>
        <p>{text}</p>
        <p className="font-normal text-sm">{subText}</p>
      </div>
    </div>
  );
}
