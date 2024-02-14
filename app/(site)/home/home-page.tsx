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
import { StyledLink } from "@/components/UI/styled-link";
import { VerticalOwnerList } from "@/components/views/vertical-owner-list";
import { OwnerApplicationFeatures } from "@/components/views/owner-application-features";
import { TenantApplicationFeatures } from "@/components/views/tenant-application-features";
import { Faq } from "@/components/views/website/faq";
import { ProvenSuccess } from "@/components/views/proven-success";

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
import DreamKeysGreyLogo from "@/public/logos/grey-dreamkeys.svg";
import TenantTestimonial from "@/public/tenant-testimonial.png";

import { truncateSentence } from "@/lib/utils";

const numOfVisitors = [14, 30, 9, 23];

export function HomePage({ userProfile, featuredProperties }) {
  const [showModalSignInAccess, setShowModalSignInAcces] = useState(false);
  const [openContactModal, setOpenContactModal] = useState(false);
  const [ownerTabIsActive, setOwnerTabIsActive] = useState(false);

  const {
    isLoading,
    isError,
    data: fetchedFeaturedProperties,
  } = useQuery({
    queryKey: ["featuredProperties"],
    queryFn: getFeaturedProperties,
    initialData: featuredProperties,
    staleTime: 0,
  });

  useEffect(() => {
    console.log("fetchedFeaturedProperties: ", fetchedFeaturedProperties);
  }, [fetchedFeaturedProperties]);

  return (
    <div className="">
      <div className="bg-[#EAE7E3]">
        <div className="flex flex-col items-center bg-[#EAE7E3] px-5 py-20">
          <h1 className="text-center text-3xl font-semibold leading-tight text-darkBlueDK md:text-5xl lg:text-6xl">
            Visitez et louez votre <br /> logement depuis chez vous.
          </h1>

          <div className="flex flex-col items-center">
            <Image src={HeroHouse} alt="Hero House Image" className="-mt-1 md:-mb-14 md:-mt-5 md:w-[600px]" />
            <div className="z-10 w-full">
              <HeroCard />
            </div>
          </div>
        </div>
      </div>
      <div className="space-y-10 bg-[#F7F7F7] px-5 py-10 md:py-20">
        <div className="mx-auto grid w-fit gap-5 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4">
          {fetchedFeaturedProperties.map((fetchedFeaturedProperty, index) => (
            <Link href={`/appartements/${fetchedFeaturedProperty.webpage_slug}`} key={fetchedFeaturedProperty.property_id}>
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
              "flex items-center gap-4 whitespace-nowrap rounded-full bg-blackDK px-6 py-3 text-center text-lg font-medium text-white hover:bg-blackDK hover:text-white lg:text-2xl",
            )}
            name="Découvrir nos logements"
          >
            <Image src={MagnifyingGlass} alt="Magnifying glass icon" className="h-5 w-5 md:h-6 md:w-6 " />
          </StyledLink>
        </div>

        <div className="space-y-2 py-5 text-2xl md:py-10 md:text-4xl lg:text-5xl">
          <h2 className="text-center font-semibold text-pinkDK">Plus besoin de se déplacer.</h2>
          <h2 className="text-center font-semibold text-blackDK">Visitez et louez depuis votre canapé.</h2>
        </div>

        <div className="space-y-10">
          <div>
            <div className="flex justify-center pb-5 md:py-10">
              <div className="inline-flex rounded-full bg-white shadow">
                <button
                  onClick={() => setOwnerTabIsActive(true)}
                  className={`rounded-full px-10 py-5 text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-blackDK focus:ring-offset-2 focus:ring-offset-gray-100 md:px-20 md:text-2xl ${
                    ownerTabIsActive ? "bg-blackDK text-white" : ""
                  }`}
                >
                  Propriétaire
                </button>
                <button
                  onClick={() => setOwnerTabIsActive(false)}
                  className={`rounded-full px-10 py-5 text-sm font-semibold text-gray-700 focus:outline-none focus:ring-2 focus:ring-blackDK focus:ring-offset-2 focus:ring-offset-gray-100 md:px-20 md:text-2xl ${
                    ownerTabIsActive ? "" : "bg-blackDK text-white"
                  }`}
                >
                  Locataire
                </button>
              </div>
            </div>
          </div>
          {ownerTabIsActive ? (
            <div className="flex flex-col items-center justify-center gap-10 sm:flex-row md:gap-20">
              <div className="flex flex-col items-center space-y-2 text-center">
                <div className="w-44 md:w-80">
                  <Image src={Phone} alt="Phone image" className="" />
                </div>
              </div>
              <VerticalOwnerList />
            </div>
          ) : (
            <>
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
                <VerticalList />
              </div>
              <div className="flex items-center justify-center md:pt-10">
                <StyledLink
                  href="/appartements"
                  className={classNames(
                    "flex items-center gap-4 whitespace-nowrap rounded-full bg-pinkDK px-6 py-3 text-center text-lg font-medium text-white hover:bg-pinkDK hover:text-white lg:text-2xl",
                  )}
                  name="Trouver le logement parfait"
                >
                  <Image src={MagnifyingGlass} alt="Magnifying glass icon" className="h-5 w-5 md:h-6 md:w-6 " />
                </StyledLink>
              </div>
            </>
          )}
        </div>
      </div>
      <div className="space-y-5 px-5 py-10 md:space-y-10 md:py-20">
        <div className="pb-5 md:pb-10">
          <div className="space-y-2 text-2xl md:text-4xl lg:text-5xl">
            <h2 className="text-center font-semibold text-pinkDK">Plus facile. Plus rapide.</h2>
            <h2 className="text-center font-semibold text-blackDK">Et moins cher.</h2>
          </div>
        </div>

        <div className="flex justify-center">
          <div className="grid max-w-7xl grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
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

        <div className="relative mx-auto max-w-7xl md:pt-52">
          <figure className="relative w-full overflow-hidden rounded-lg shadow-lg">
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
            <figcaption className="relative flex h-full w-full flex-col items-center justify-center space-y-5 p-10 md:items-start md:space-y-10">
              <h2 className="text-center text-2xl font-semibold text-blackDK md:text-4xl">Vous êtes propriétaire ?</h2>
              <p className="text-center text-xl font-medium text-blackDK md:text-start md:text-2xl">
                Nous vous trouvons un locataire en <br /> moins de 15 jours.
              </p>
              <StyledLink
                href="/gestion-locative"
                className={classNames(
                  "flex items-center gap-4 whitespace-nowrap rounded-[10px] bg-pinkDK px-6 py-3 text-center font-medium text-white hover:bg-pinkDK hover:text-white sm:text-lg",
                )}
                name="Je découvre l'offre propriétaire"
              >
                <Image src={MagnifyingGlass} alt="Magnifying glass icon" className="h-5 w-5" />
              </StyledLink>
            </figcaption>
          </figure>
          <div className="absolute bottom-0 right-0 z-30 hidden w-64 md:block">
            <Image alt="Character" className="" src={Character} />
          </div>
        </div>
      </div>

      <div>
        <div className="space-y-2 py-5 text-center text-2xl font-semibold text-blackDK md:py-10 md:text-4xl lg:text-5xl">
          <h2>Nos clients en parlent</h2>
          <h2>mieux que nous</h2>
        </div>

        <div className="mx-auto flex w-full flex-col items-center">
          <Carousel className="w-full md:max-w-4xl lg:max-w-6xl xl:max-w-7xl">
            <CarouselContent>
              {Array.from({ length: 5 }).map((_, index) => (
                <CarouselItem key={index}>
                  {/* <div className="p-10 flex gap-20"> */}
                  <div className="grid gap-10 p-5 sm:gap-20 sm:p-10 sm:pb-20 md:grid-cols-2 lg:grid-cols-3">
                    <div className="lg:col-span-2">
                      <div className="flex items-center justify-between">
                        <h1 className="h-20 text-[150px] leading-none text-[#C2C2C2] lg:h-40 lg:text-[250px]">“</h1>
                        <div>
                          <Image src={TrustpilotStars} alt="Trustpilot star" className="w-32 lg:w-52" />
                        </div>
                      </div>
                      <div className="space-y-5 text-justify lg:text-xl xl:space-y-10 xl:text-2xl">
                        <p>Un appartement identique à celui de la visite virtuelle.</p>
                        <p>
                          Avant lorsque je passais par des agence classiques, je me retrouvais à visiter des logements qui ne
                          ressemblait jamais à l'annonce à cause des photos prises en grand angle. Avec dreamkeys l'experience est
                          differente et immersive
                        </p>
                      </div>
                      <div className="mt-10 flex items-center justify-between gap-5 md:mt-20">
                        <div className="text-lg lg:text-xl xl:text-2xl">
                          <p className="font-semibold text-darkBlueDK">Justine</p>
                          <p>Retour expérience locataire</p>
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

      <div className="space-y-10 bg-[#F7F7F7] px-5 py-10 md:py-20">
        <div className="pb-5 md:pb-10">
          <div className="space-y-2 text-center text-2xl font-semibold text-blackDK md:text-4xl lg:text-5xl">
            <h2>Découvrez une nouvelle façon de</h2>
            <h2>louer votre appartement</h2>
          </div>
        </div>

        <div className="space-y-10">
          <div>
            <h2 className="text-center text-xl font-semibold text-blackDK xl:text-2xl">Je suis un</h2>
            <div className="flex justify-center py-4">
              <div className="inline-flex rounded-full bg-white shadow">
                <button
                  onClick={() => setOwnerTabIsActive(true)}
                  className={`rounded-full px-10 py-5 text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-pinkDK focus:ring-offset-2 focus:ring-offset-gray-100 md:px-20 md:text-2xl  ${
                    ownerTabIsActive ? "bg-pinkDK text-white" : ""
                  }`}
                >
                  Propriétaire
                </button>
                <button
                  onClick={() => setOwnerTabIsActive(false)}
                  className={`rounded-full px-10 py-5 text-sm font-semibold text-gray-700 focus:outline-none focus:ring-2 focus:ring-pinkDK focus:ring-offset-2 focus:ring-offset-gray-100 md:px-20 md:text-2xl ${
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
                "text-md flex items-center gap-4 whitespace-nowrap rounded-full px-6 text-center font-normal text-pinkDK sm:text-lg md:text-2xl lg:py-7",
              )}
            >
              Mettre mon logement en ligne
              <ChevronRightIcon className="h-8 w-8 text-pinkDK" />
            </Link>
          </div>
        ) : null}
      </div>

      <div className="space-y-5 px-5 py-10 md:space-y-10 md:py-20">
        <div className="pb-5 md:pb-10">
          <h2 className="text-center text-2xl font-semibold leading-normal text-blackDK md:text-4xl lg:text-5xl">
            Des questions ? Voici des réponses.
          </h2>
        </div>
        <Faq />
      </div>

      {/* <div className="flex items-center justify-center pb-10 lg:pb-20">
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
      </div> */}

      <ProvenSuccess />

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

  const coverImageUrl = fetchedSpotlightPropertyFilePhotos[1]?.url || ""; // Placeholder image URL

  return (
    <div className="flex flex-col items-center">
      <div className="flex items-center gap-2 text-lg text-pinkDK">
        <Image src={RedDot} alt="Red dot image" className="w-4" />
        {/* <strong>{property.number_of_visitors}</strong> */}
        <strong>{numOfVisitors}</strong>
        <p className="font-extralight">visiteurs en ce moment</p>
      </div>
      <Card className="relative mt-4">
        <div className="absolute left-3 top-3 z-30 mb-3 inline-block rounded-sm bg-[#C7F7EC] px-2 py-1 text-[12px] font-medium text-greenDK">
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

        <div className="mt-5 flex flex-col items-center justify-center gap-1 p-4">
          <div className="text-md flex items-center text-gray-500">
            <span>{property.number_of_rooms} pièces</span>
            <Dot className="w-5" />
            <span>{property.surface}m²</span>
            <Dot className="w-5" />
            <span>{property.furnished}</span>
          </div>
          <div className="text-md white text-center text-grayDK">{truncateSentence(property.address, 30)}</div>
          <div className="text-2xl font-bold text-gray-900">{property.rent}€ cc</div>
        </div>
      </Card>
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
            className={`flex h-10 w-10 items-center justify-center rounded-full border-2 border-blackDK bg-white font-semibold text-blackDK md:h-12 md:w-12 md:text-2xl`}
          >
            {num}
          </div>
        </div>
        {!last && <div className="h-full w-[2px] bg-[#A8A8A8]" />}
        {/* <div className="w-[2px] h-full bg-[#A8A8A8]" /> */}
      </div>
      <div className={`ml-5 md:ml-7 ${!last && "pb-5 md:pb-16"}`}>
        <h3 className="text-lg font-semibold text-blackDK md:text-2xl">{title}</h3>
        <div className="mt-1 text-sm font-extralight text-[#5B5B5B] md:text-lg" dangerouslySetInnerHTML={{ __html: text }} />
      </div>
    </li>
  );
}

function BenefitCard({ logo, title, description }) {
  return (
    <div className="flex flex-col items-center space-y-4 rounded-xl p-6 shadow-xl">
      <Image src={logo} alt="Suitcase icon" className="w-10" />
      <h3 className="text-lg font-semibold text-blackDK md:text-xl">{title}</h3>
      <p className="text-center text-sm font-extralight md:text-lg">{description}</p>
    </div>
  );
}
