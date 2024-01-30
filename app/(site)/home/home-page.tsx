"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { useQuery } from "@tanstack/react-query";
import Link from "next/link";
import { Dot } from "lucide-react";
import { ChevronRightIcon } from "@heroicons/react/20/solid";

import { HeroCard } from "./hero-card";
import { AuthModal } from "@/components/UI/Modal/auth-modal";
import { ContactModal } from "@/components/UI/Modal/contact-modal";
import { AvatarImage, AvatarFallback, Avatar } from "@/components/UI/avatar";
import { Card } from "@/components/UI/card";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/UI/carousel";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/UI/accordion";
import { StyledLink } from "@/components/UI/styled-link";
import { VerticalOwnerList } from "@/components/views/vertical-owner-list";
import { OwnerApplicationFeatures } from "@/components/views/owner-application-features";
import { TenantApplicationFeatures } from "@/components/views/tenant-application-features";

import { classNames } from "@/lib/classNames";
import { getFeaturedProperties, getPublicPropertyPhotosFromStorage } from "@/services/client/properties-service";

import HeroHouse from "@/public/hero-house.webp";
import RedDot from "@/public/icons/red-dot.webp";
import MagnifyingGlass from "@/public/icons/magnifying-glass.png";
import Phone from "@/public/phone.webp";
import Arrow from "@/public/icons/arrow.png";
import Clock from "@/public/icons/clock.webp";
import Suitcase from "@/public/icons/suitcase.webp";
import Character from "@/public/character.webp";
import TrustpilotStars from "@/public/logos/trustpilot-stars.svg";
// import DreamKeysGreyLogo from "@/public/grey-logo.png";
import DreamKeysGreyLogo from "@/public/logos/grey-dreamkeys.svg";
import TenantTestimonial from "@/public/tenant-testimonial.png";
import { truncateSentence } from "@/lib/utils";
import { Button } from "@/components/UI/button";

const numOfVisitors = [14, 30, 9, 23];

export function HomePage({ userProfile }) {
  const [showModalSignInAccess, setShowModalSignInAcces] = useState(false);
  const [openContactModal, setOpenContactModal] = useState(false);
  const [ownerTabIsActive, setOwnerTabIsActive] = useState(false);

  const {
    isLoading,
    isError,
    data: fetchedFeaturedProperties,
  } = useQuery({ queryKey: ["featuredProperties"], queryFn: getFeaturedProperties, initialData: [], staleTime: 0 });

  useEffect(() => {
    console.log("fetchedFeaturedProperties: ", fetchedFeaturedProperties);
  }, [fetchedFeaturedProperties]);

  return (
    <div className="">
      <div className="pt-[64px] bg-[#EAE7E3]">
        <div className="bg-[#EAE7E3] py-20 flex flex-col items-center px-5">
          <h1 className="text-3xl md:text-5xl lg:text-6xl text-darkBlueDK font-semibold text-center leading-tight">
            Visitez et louez votre <br /> logement depuis chez vous.
          </h1>

          <div className="flex flex-col items-center">
            <Image src={HeroHouse} alt="Hero House Image" className="md:w-[600px] md:-mb-14 -mt-1 md:-mt-5" />
            <div className="w-full z-10">
              <HeroCard />
            </div>
          </div>
        </div>
      </div>
      <div className="py-10 md:py-20 space-y-10 bg-[#F7F7F7] px-5">
        <div className="grid sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-5 w-fit mx-auto">
          {fetchedFeaturedProperties.map((fetchedFeaturedProperty, index) => (
            <Link href={`/appartements/${fetchedFeaturedProperty.webpage_slug}`}>
              <SpotlightProperty property={fetchedFeaturedProperty} numOfVisitors={numOfVisitors[index]} />
            </Link>
          ))}
        </div>
        <div className="flex items-center justify-center pb-5">
          {/* <Button
            className={classNames(
              "flex py-6 lg:py-7 bg-blackDK text-white font-medium hover:bg-blackDK hover:text-white rounded-full px-6 whitespace-nowrap text-center text-lg lg:text-2xl items-center gap-4"
            )}
          >
            <Image src={MagnifyingGlass} alt="Magnifying glass icon" className="w-5 md:w-6 h-5 md:h-6 " />
            Découvrir nos logements
          </Button> */}
          <StyledLink
            href="/appartements"
            className={classNames(
              "flex py-3 bg-blackDK text-white font-medium hover:bg-blackDK hover:text-white rounded-full px-6 whitespace-nowrap text-center text-lg lg:text-2xl items-center gap-4"
            )}
            name="Découvrir nos logements"
          >
            <Image src={MagnifyingGlass} alt="Magnifying glass icon" className="w-5 md:w-6 h-5 md:h-6 " />
          </StyledLink>
        </div>

        <div className="space-y-2 text-2xl md:text-4xl lg:text-5xl py-5 md:py-10">
          <h2 className="text-pinkDK font-semibold text-center">Plus besoin de se déplacer.</h2>
          <h2 className="font-semibold text-center text-blackDK">Visitez et louez depuis votre canapé.</h2>
        </div>

        <div className="space-y-10">
          <div>
            <div className="flex justify-center pb-5 md:py-10">
              <div className="inline-flex rounded-full bg-white shadow">
                <button
                  onClick={() => setOwnerTabIsActive(true)}
                  className={`px-10 md:px-20 py-5 text-sm md:text-2xl font-semibold rounded-full focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-100 focus:ring-blackDK ${
                    ownerTabIsActive ? "bg-blackDK text-white" : ""
                  }`}
                >
                  Propriétaire
                </button>
                <button
                  onClick={() => setOwnerTabIsActive(false)}
                  className={`px-10 md:px-20 py-5 text-sm md:text-2xl font-semibold text-gray-700 rounded-full focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-100 focus:ring-blackDK ${
                    ownerTabIsActive ? "" : "bg-blackDK text-white"
                  }`}
                >
                  Locataire
                </button>
              </div>
            </div>
          </div>
          {ownerTabIsActive ? (
            <div className="flex flex-col sm:flex-row items-center justify-center gap-10 md:gap-20">
              <div className="text-center space-y-2 flex flex-col items-center">
                <div className="w-44 md:w-80">
                  <Image src={Phone} alt="Phone image" className="" />
                </div>
              </div>
              <VerticalOwnerList />
            </div>
          ) : (
            <>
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
                <VerticalList />
              </div>
              <div className="flex items-center justify-center md:pt-10">
                <StyledLink
                  href="/appartements"
                  className={classNames(
                    "flex py-3 bg-pinkDK text-white font-medium hover:bg-pinkDK hover:text-white rounded-full px-6 whitespace-nowrap text-center text-lg lg:text-2xl items-center gap-4"
                  )}
                  name="Trouver le logement parfait"
                >
                  <Image src={MagnifyingGlass} alt="Magnifying glass icon" className="w-5 md:w-6 h-5 md:h-6 " />
                </StyledLink>
              </div>
            </>
          )}
        </div>
      </div>
      <div className="py-10 md:py-20 space-y-5 md:space-y-10 px-5">
        <div className="pb-5 md:pb-10">
          <div className="space-y-2 text-2xl md:text-4xl lg:text-5xl">
            <h2 className="text-pinkDK font-semibold text-center">Plus facile. Plus rapide.</h2>
            <h2 className="font-semibold text-center text-blackDK">Et moins cher.</h2>
          </div>
        </div>

        <div className="flex justify-center">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 max-w-7xl">
            <BenefitCard
              logo={Suitcase}
              title="Evitez la paperasse "
              description="Fini les dossiers imprimés en plusieurs exemplaires. Renseignez vos documents une bonne fois pour toutes. Et on s’occupe du reste."
            />
            <BenefitCard
              logo={Arrow}
              title="Louez en un clic"
              description="Votre logement  loué comme un hotel. Plus besoin de déplacements et de visites inutiles, finies les galères !"
            />
            <BenefitCard
              logo={Clock}
              title="Qualitée assurée"
              description="Chaque logement Dreamkeys est minutieusement contrôlé par nos agents pour s'assurer qu'il correspond parfaitement aux visuels présentées."
            />
          </div>
        </div>

        <div className="relative max-w-7xl mx-auto md:pt-52">
          <figure className="relative w-full overflow-hidden rounded-lg shadow-lg">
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
            <figcaption className="relative w-full h-full flex flex-col items-center md:items-start justify-center p-10 space-y-5 md:space-y-10">
              <h2 className="font-semibold text-center text-blackDK text-2xl md:text-4xl">Vous êtes propriétaire ?</h2>
              <p className="font-medium text-center md:text-start text-blackDK text-xl md:text-2xl">
                Nous vous trouvons un locataire en <br /> moins de 15 jours.
              </p>
              <StyledLink
                href="/gestion-locative"
                className={classNames(
                  "rounded-[10px] flex py-3 bg-pinkDK text-white font-medium hover:bg-pinkDK hover:text-white px-6 whitespace-nowrap text-center sm:text-lg items-center gap-4"
                )}
                name="Je découvre l'offre propriétaire"
              >
                <Image src={MagnifyingGlass} alt="Magnifying glass icon" className="w-5 h-5" />
              </StyledLink>
            </figcaption>
          </figure>
          <div className="absolute bottom-0 right-0 w-64 z-30 hidden md:block">
            <Image alt="Character" className="" src={Character} />
          </div>
        </div>
      </div>

      <div>
        <div className="space-y-2 text-2xl md:text-4xl lg:text-5xl py-5 md:py-10 font-semibold text-center text-blackDK">
          <h2>Nos clients en parlent</h2>
          <h2>mieux que nous</h2>
        </div>

        <div className="mx-auto w-full flex items-center flex-col">
          <Carousel className="w-full md:max-w-4xl lg:max-w-6xl xl:max-w-7xl">
            <CarouselContent>
              {Array.from({ length: 5 }).map((_, index) => (
                <CarouselItem key={index}>
                  {/* <div className="p-10 flex gap-20"> */}
                  <div className="p-5 sm:p-10 sm:pb-20 grid md:grid-cols-2 lg:grid-cols-3 gap-10 sm:gap-20">
                    <div className="lg:col-span-2">
                      <div className="flex items-center justify-between">
                        <h1 className="text-[150px] lg:text-[250px] text-[#C2C2C2] leading-none h-20 lg:h-40">“</h1>
                        <div>
                          <Image src={TrustpilotStars} alt="Trustpilot star" className="w-32 lg:w-52" />
                        </div>
                      </div>
                      <div className="space-y-5 xl:space-y-10 lg:text-xl xl:text-2xl text-justify">
                        <p>Un appartement identique à celui de la visite virtuelle.</p>
                        <p>
                          Avant lorsque je passais par des agence classiques, je me retrouvais à visiter des logements qui ne
                          ressemblait jamais à l'annonce à cause des photos prises en grand angle. Avec dreamkeys l'experience est
                          differente et immersive
                        </p>
                      </div>
                      <div className="flex items-center justify-between mt-10 md:mt-20 gap-5">
                        <div className="text-lg lg:text-xl xl:text-2xl">
                          <p className="text-darkBlueDK font-semibold">Justine</p>
                          <p>Retour expérience locataire</p>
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

      <div className="py-10 md:py-20 space-y-10 bg-[#F7F7F7] px-5">
        <div className="pb-5 md:pb-10">
          <div className="space-y-2 text-2xl md:text-4xl lg:text-5xl font-semibold text-center text-blackDK">
            <h2>Découvrez une nouvelle façon de</h2>
            <h2>louer votre appartement</h2>
          </div>
        </div>

        <div className="space-y-10">
          <div>
            <h2 className="text-xl xl:text-2xl text-blackDK text-center font-semibold">Je suis un</h2>
            <div className="flex justify-center py-4">
              <div className="inline-flex rounded-full bg-white shadow">
                <button
                  onClick={() => setOwnerTabIsActive(true)}
                  className={`px-10 md:px-20 py-5 text-sm md:text-2xl font-semibold rounded-full focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-100 focus:ring-pinkDK  ${
                    ownerTabIsActive ? "bg-pinkDK text-white" : ""
                  }`}
                >
                  Propriétaire
                </button>
                <button
                  onClick={() => setOwnerTabIsActive(false)}
                  className={`px-10 md:px-20 py-5 text-sm md:text-2xl font-semibold text-gray-700 rounded-full focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-100 focus:ring-pinkDK ${
                    ownerTabIsActive ? "" : "bg-pinkDK text-white"
                  }`}
                >
                  Locataire
                </button>
              </div>
            </div>
          </div>
        </div>

        {ownerTabIsActive ? <OwnerApplicationFeatures /> : <TenantApplicationFeatures />}

        {ownerTabIsActive ? (
          <div className="flex items-center justify-center md:pt-10">
            <Link
              href="/gestion-locative"
              className={classNames(
                "flex lg:py-7 text-pinkDK font-normal rounded-full px-6 whitespace-nowrap text-center text-md sm:text-lg md:text-2xl items-center gap-4"
              )}
            >
              Mettre mon logement en ligne
              <ChevronRightIcon className="w-8 h-8 text-pinkDK" />
            </Link>
          </div>
        ) : null}
      </div>

      <div className="py-10 md:py-20 space-y-5 md:space-y-10 px-5">
        <div className="pb-5 md:pb-10">
          <h2 className="leading-normal text-2xl md:text-4xl lg:text-5xl font-semibold text-center text-blackDK">
            Des questions ? Voici des réponses.
          </h2>
        </div>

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
          // href=""
          // name="Commencer"
        >
          Commencer
        </Button>
      </div>

      <AuthModal openModal={showModalSignInAccess} setOpenModal={setShowModalSignInAcces} noRedirection />
      <ContactModal openContactModal={openContactModal} setOpenContactModal={() => setOpenContactModal(!openContactModal)} />
    </div>
  );
}

function SpotlightProperty({ property, numOfVisitors }) {
  const {
    isLoading,
    isError,
    data: fetchedSpotlightPropertyFilePhotos,
  } = useQuery({
    queryKey: ["spotlightPropertyFilePhotos"],
    queryFn: () => getPublicPropertyPhotosFromStorage(property?.property_id),
    initialData: [],
  });

  // useEffect(() => {
  //   console.log(`fetched spotlight property file photos: ${property.property_id}`, fetchedSpotlightPropertyFilePhotos[0]?.url);
  // }, [fetchedSpotlightPropertyFilePhotos]);

  const coverImageUrl = fetchedSpotlightPropertyFilePhotos[0]?.url || "/placeholder-image-url.jpg"; // Placeholder image URL

  return (
    <div className="flex flex-col items-center">
      <div className="text-pinkDK text-lg flex items-center gap-2">
        <Image src={RedDot} alt="Red dot image" className="w-4" />
        {/* <strong>{property.number_of_visitors}</strong> */}
        <strong>{numOfVisitors}</strong>
        <p className="font-extralight">visiteurs en ce moment</p>
      </div>
      <Card className="mt-4 relative">
        <div className="bg-[#C7F7EC] text-[12px] px-2 py-1 rounded-sm text-greenDK font-medium mb-3 inline-block absolute top-3 left-3 z-30">
          À la une
        </div>

        <div className="relative">
          <Image
            alt={`${property.address} property cover image`}
            className="rounded-t-lg"
            height="200"
            src={coverImageUrl}
            style={{
              aspectRatio: "300/200",
              objectFit: "cover",
            }}
            width="300"
          />
          <Avatar className="absolute -bottom-6 left-1/2 -translate-x-1/2">
            <AvatarImage alt="Profile picture" src="/stephanie.webp" className="object-cover" />
            <AvatarFallback>U</AvatarFallback>
          </Avatar>
        </div>

        <div className="p-4 flex flex-col gap-1 items-center justify-center mt-5">
          <div className="text-md text-gray-500 flex items-center">
            <span>{property.number_of_rooms} pièces</span>
            <Dot className="w-5" />
            <span>{property.surface}m²</span>
            <Dot className="w-5" />
            <span>{property.furnished}</span>
          </div>
          <div className="text-grayDK text-md white text-center">{truncateSentence(property.address, 30)}</div>
          <div className="text-gray-900 font-bold text-2xl">{property.rent}€ cc</div>
        </div>
      </Card>
    </div>
  );
}

function SpotlightPropertySkeleton() {
  return (
    <div className="flex flex-col items-center animate-pulse">
      <div className="w-4 h-4 bg-gray-300 rounded-full mb-2"></div>
      <div className="rounded-lg shadow-lg mt-4">
        <div className="bg-gray-200 h-48 w-96 rounded-t-lg"></div>
        <div className="p-4 flex flex-col gap-3 items-center justify-center">
          <div className="h-4 bg-gray-300 w-3/4 rounded"></div>
          <div className="h-4 bg-gray-300 w-1/2 rounded"></div>
          <div className="h-4 bg-gray-300 w-1/4 rounded"></div>
        </div>
      </div>
    </div>
  );
}

function VerticalList() {
  return (
    <div className="max-w-2xl">
      <ol className="">
        <ListPoint
          num={1}
          title="Choisissez votre futur logement."
          text="Indiquez une localisation, puis parcourez des milliers de logement mises à disposition par les propriétaires."
        />
        <ListPoint
          num={2}
          title="Visitez dans les moindre recoins."
          text={`Faites une visite complète grâce à une <span class="text-pinkDK">vidéo guidée par un agent immobilier</span>. Ce n'est pas tout, grâce à la fonction “3D” vous pourrez visiter pièce par pièce dans les moindre recoins votre futur logement.`}
        />
        <ListPoint
          num={3}
          title="Déposez votre dossier en ligne."
          text="Une fois que vous avez trouvé ce que vous cherchez, renseignez-vous sur les critères, lisez l'annonce, puis déposez votre dossier en quelques clics."
        />
        <ListPoint
          num={4}
          title="Faites vos cartons."
          text={`<p>La confirmation d'un bail prend généralement 48 heures.</p><p>Une fois que le propriétaire a approuvé votre dossier, préparez vous à emménager.</p><p>Si celui-ci ne correspond pas à la visite virtuelle, vous pouvez <span class="text-pinkDK">vous rétracter sans frais</span> lors de ce rendez-vous.</p>`}
          last
        />
      </ol>
    </div>
  );
}

function ListPoint({ num, title, text, last = false }) {
  return (
    <li className="flex">
      <div className="flex flex-col items-center">
        <div className="flex-shrink-0">
          <div
            className={`flex items-center justify-center h-10 w-10 md:h-12 md:w-12 rounded-full bg-white border-2 border-blackDK text-blackDK md:text-2xl font-semibold`}
          >
            {num}
          </div>
        </div>
        {!last && <div className="w-[2px] h-full bg-[#A8A8A8]" />}
        {/* <div className="w-[2px] h-full bg-[#A8A8A8]" /> */}
      </div>
      <div className={`ml-5 md:ml-7 ${!last && "pb-5 md:pb-16"}`}>
        <h3 className="text-lg md:text-2xl text-blackDK font-semibold">{title}</h3>
        <div className="mt-1 text-[#5B5B5B] text-sm md:text-lg font-extralight" dangerouslySetInnerHTML={{ __html: text }} />
      </div>
    </li>
  );
}

function BenefitCard({ logo, title, description }) {
  return (
    <div className="flex flex-col items-center p-6 space-y-4 rounded-xl shadow-xl">
      <Image src={logo} alt="Suitcase icon" className="w-10" />
      <h3 className="text-lg md:text-xl font-semibold text-blackDK">{title}</h3>
      <p className="text-sm md:text-lg text-center font-extralight">{description}</p>
    </div>
  );
}
