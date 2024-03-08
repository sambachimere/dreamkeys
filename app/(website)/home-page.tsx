'use client';

import { useState } from 'react';
import Image from 'next/image';
import { useQuery } from '@tanstack/react-query';
import Link from 'next/link';
import { Dot } from 'lucide-react';

import { ChevronRightIcon } from '@heroicons/react/20/solid';

import { AuthModal } from '@/components/ui/custom/modals/auth-modal';
import { ContactModal } from '@/components/ui/custom/modals/contact-modal';
import { AvatarImage, AvatarFallback, Avatar } from '@/components/ui/avatar';
import { Card } from '@/components/ui/card';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';
import { StyledLink } from '@/components/ui/custom/styled-link';
import { VerticalOwnerBenefitsList } from '@/components/views/website/vertical-owner-benefits-list';
import { OwnerApplicationFeatures } from '@/components/views/website/owner-application-features';
import { TenantApplicationFeatures } from '@/components/views/website/tenant-application-features';
import { HomeHeroCard } from '@/components/views/website/home-hero-card';
import { Faq } from '@/components/views/website/faq';
import { ProvenSuccess } from '@/components/views/website/proven-success';
import { GuidedTourVideo } from '@/components/ui/custom/website/guided-tour-video';

import {
  getFeaturedProperties,
  getPublicPropertyPhotosFromStorage,
} from '@/services/client/properties-service';

import HeroHouse from '@/public/images/hero-house.webp';
import RedDot from '@/public/icons/red-dot.webp';
import MagnifyingGlass from '@/public/icons/magnifying-glass.png';
import Arrow from '@/public/icons/arrow.png';
import Clock from '@/public/icons/clock.webp';
import Suitcase from '@/public/icons/suitcase.webp';
import Character from '@/public/images/character.webp';
import TrustpilotStars from '@/public/logos/trustpilot-stars.svg';
import DreamKeysGreyLogo from '@/public/logos/grey-dreamkeys.svg';
import TenantTestimonial from '@/public/images/tenant-testimonial.png';

import { truncateSentence } from '@/lib/utils';
import { classNames } from '@/lib/classNames';
import { VerticalTenantBenefitsList } from '@/components/views/website/vertical-tenant-benefits-list';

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
    queryKey: ['featuredProperties'],
    queryFn: getFeaturedProperties,
    initialData: featuredProperties,
    staleTime: 0,
  });

  return (
    <div className="">
      <div className="bg-[#EAE7E3]">
        <div className="flex flex-col items-center bg-[#EAE7E3] px-5 py-20">
          <h1 className="text-darkBlueDK text-center text-3xl font-semibold leading-tight md:text-5xl lg:text-6xl">
            Visitez et louez votre logement <br /> depuis chez vous.
          </h1>

          <div className="flex flex-col items-center">
            <Image
              src={HeroHouse}
              alt="Hero House Image"
              className="-mt-1 md:-mb-14 md:-mt-5 md:w-[600px]"
            />
            <div className="z-10 w-full">
              <HomeHeroCard />
            </div>
          </div>
        </div>
      </div>
      <div className="space-y-10 bg-[#F7F7F7] px-5 py-10 md:py-20">
        <div className="mx-auto grid w-fit gap-5 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4">
          {fetchedFeaturedProperties.map((fetchedFeaturedProperty, index) => (
            <Link
              href={`/appartements/${fetchedFeaturedProperty.webpage_slug}`}
              key={fetchedFeaturedProperty.property_id}
            >
              <SpotlightProperty
                property={fetchedFeaturedProperty}
                numOfVisitors={numOfVisitors[index]}
              />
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
              'bg-blackDK hover:bg-blackDK flex items-center gap-4 whitespace-nowrap rounded-full px-6 py-3 text-center text-lg font-medium text-white hover:text-white lg:text-xl',
            )}
            name="Découvrir nos logements"
          >
            <Image
              src={MagnifyingGlass}
              alt="Magnifying glass icon"
              className="h-5 w-5 md:h-6 md:w-6 "
            />
          </StyledLink>
        </div>

        <div className="space-y-2 py-5 text-2xl md:py-10 md:text-4xl lg:text-5xl">
          <h2 className="text-pinkDK text-center font-semibold">
            Plus besoin de se déplacer.
          </h2>
          <h2 className="text-blackDK text-center font-semibold">
            Visitez et louez depuis votre canapé.
          </h2>
        </div>

        <div className="space-y-10">
          <div>
            <div className="flex justify-center pb-5 md:py-10">
              <div className="inline-flex rounded-full bg-white shadow">
                <button
                  onClick={() => setOwnerTabIsActive(true)}
                  className={`focus:ring-blackDK rounded-full px-10 py-5 text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-100 md:text-xl ${
                    ownerTabIsActive ? 'bg-blackDK text-white' : ''
                  }`}
                >
                  Propriétaire
                </button>
                <button
                  onClick={() => setOwnerTabIsActive(false)}
                  className={`focus:ring-blackDK rounded-full px-10 py-5 text-sm font-semibold text-gray-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-100 md:text-xl ${
                    ownerTabIsActive ? '' : 'bg-blackDK text-white'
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
                <div className="w-44 md:w-56 lg:w-80">
                  <GuidedTourVideo />
                </div>
              </div>
              <VerticalOwnerBenefitsList />
            </div>
          ) : (
            <>
              <div className="flex flex-col items-center justify-center gap-10 sm:flex-row md:gap-20">
                <div className="flex flex-col items-center space-y-2 text-center">
                  <div className="w-44 md:w-56 lg:w-80">
                    <GuidedTourVideo />
                  </div>

                  <div>
                    <Link
                      href="/appartements/location-rue-de-la-paix-75002-paris-meuble-29"
                      className="text-darkBlueDK text-center text-sm font-semibold underline md:text-lg "
                    >
                      Voir l'exemple d'une visite guidée
                    </Link>
                  </div>
                </div>
                <VerticalTenantBenefitsList />
              </div>
              <div className="flex items-center justify-center md:pt-10">
                <StyledLink
                  href="/appartements"
                  className={classNames(
                    'bg-pinkDK hover:bg-pinkDK flex items-center gap-4 whitespace-nowrap rounded-full px-6 py-3 text-center text-lg font-medium text-white hover:text-white lg:text-xl',
                  )}
                  name="Trouver le logement parfait"
                >
                  <Image
                    src={MagnifyingGlass}
                    alt="Magnifying glass icon"
                    className="h-5 w-5 md:h-6 md:w-6 "
                  />
                </StyledLink>
              </div>
            </>
          )}
        </div>
      </div>
      <div className="space-y-5 px-5 py-10 md:space-y-10 md:py-20">
        <div className="pb-5 md:pb-10">
          <div className="space-y-2 text-2xl md:text-4xl lg:text-5xl">
            <h2 className="text-pinkDK text-center font-semibold">
              Plus facile. Plus rapide.
            </h2>
            <h2 className="text-blackDK text-center font-semibold">
              Et moins cher.
            </h2>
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
              src="/images/shape.png"
              style={{
                aspectRatio: '600/400',
                objectFit: 'cover',
              }}
              width="600"
            />
            {/* <div className="absolute inset-0 bg-gradient-to-r from-[#EBE6E3]/95 via-[#EBE6E3]/95 to-[#EBE6E3]/95" /> */}
            <div className="absolute inset-0 bg-gradient-to-r from-[#F7F7F7]/[0.97] via-[#F7F7F7]/[0.97] to-[#F7F7F7]/[0.97]" />
            <figcaption className="relative flex h-full w-full flex-col items-center justify-center space-y-5 p-10 md:items-start md:space-y-10">
              <h2 className="text-blackDK text-center text-2xl font-semibold md:text-4xl">
                Vous êtes propriétaire ?
              </h2>
              <p className="text-blackDK text-center text-xl font-medium md:text-start md:text-2xl">
                Nous vous trouvons un locataire en <br /> moins de 15 jours.
              </p>
              <StyledLink
                href="/gestion-locative"
                className={classNames(
                  'bg-pinkDK hover:bg-pinkDK flex items-center gap-4 whitespace-nowrap rounded-[10px] px-6 py-3 text-center font-medium text-white hover:text-white sm:text-lg',
                )}
                name="Je découvre l'offre propriétaire"
              >
                <Image
                  src={MagnifyingGlass}
                  alt="Magnifying glass icon"
                  className="h-5 w-5"
                />
              </StyledLink>
            </figcaption>
          </figure>
          <div className="absolute bottom-0 right-0 z-30 hidden w-64 md:block">
            <Image alt="Character" className="" src={Character} />
          </div>
        </div>
      </div>

      <div>
        <div className="text-blackDK space-y-2 py-5 text-center text-2xl font-semibold md:py-10 md:text-4xl lg:text-5xl">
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
                        <h1 className="h-20 text-[150px] leading-none text-[#C2C2C2] lg:h-40 lg:text-[250px]">
                          “
                        </h1>
                        <div>
                          <Image
                            src={TrustpilotStars}
                            alt="Trustpilot star"
                            className="w-32 lg:w-52"
                          />
                        </div>
                      </div>
                      <div className="space-y-5 text-justify lg:text-xl xl:space-y-10 xl:text-2xl">
                        <p>
                          Un appartement identique à celui de la visite
                          virtuelle.
                        </p>
                        <p>
                          Avant lorsque je passais par des agence classiques, je
                          me retrouvais à visiter des logements qui ne
                          ressemblait jamais à l'annonce à cause des photos
                          prises en grand angle. Avec dreamkeys l'experience est
                          differente et immersive
                        </p>
                      </div>
                      <div className="mt-10 flex items-center justify-between gap-5 md:mt-20">
                        <div className="text-lg lg:text-xl xl:text-2xl">
                          <p className="text-darkBlueDK font-semibold">
                            Justine
                          </p>
                          <p>Retour expérience locataire</p>
                        </div>
                        <div>
                          <Image
                            src={DreamKeysGreyLogo}
                            alt="DreamKeys grey logo"
                            className="w-28"
                          />
                        </div>
                      </div>
                    </div>

                    <div className="relative mx-3">
                      <CarouselPrevious className="-left-5" />
                      <Image
                        src={TenantTestimonial}
                        alt="DreamKeys grey logo"
                        className="mx-auto rounded-2xl"
                      />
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
          <div className="text-blackDK space-y-2 text-center text-2xl font-semibold md:text-4xl lg:text-5xl">
            <h2>Découvrez une nouvelle façon de</h2>
            <h2>louer votre appartement</h2>
          </div>
        </div>

        <div className="space-y-10">
          <div>
            <h2 className="text-blackDK text-center text-xl font-semibold xl:text-2xl">
              Je suis un
            </h2>
            <div className="flex justify-center py-4">
              <div className="inline-flex rounded-full bg-white shadow">
                <button
                  onClick={() => setOwnerTabIsActive(true)}
                  className={`focus:ring-pinkDK rounded-full px-10 py-5 text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-100 md:text-xl  ${
                    ownerTabIsActive ? 'bg-pinkDK text-white' : ''
                  }`}
                >
                  Propriétaire
                </button>
                <button
                  onClick={() => setOwnerTabIsActive(false)}
                  className={`focus:ring-pinkDK rounded-full px-10 py-5 text-sm font-semibold text-gray-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-100 md:text-xl ${
                    ownerTabIsActive ? '' : 'bg-pinkDK text-white'
                  }`}
                >
                  Locataire
                </button>
              </div>
            </div>
          </div>
        </div>

        {ownerTabIsActive ? (
          <OwnerApplicationFeatures />
        ) : (
          <TenantApplicationFeatures />
        )}

        {ownerTabIsActive ? (
          <div className="flex items-center justify-center md:pt-10">
            <Link
              href="/gestion-locative"
              className={classNames(
                'text-md text-pinkDK flex items-center gap-4 whitespace-nowrap rounded-full px-6 text-center font-normal sm:text-lg md:text-2xl lg:py-7',
              )}
            >
              Mettre mon logement en ligne
              <ChevronRightIcon className="text-pinkDK h-8 w-8" />
            </Link>
          </div>
        ) : null}
      </div>

      <div className="space-y-5 px-5 py-10 md:space-y-10 md:py-20">
        <div className="pb-5 md:pb-10">
          <h2 className="text-blackDK text-center text-2xl font-semibold leading-normal md:text-4xl lg:text-5xl">
            Des questions ? Voici des réponses.
          </h2>
        </div>
        <Faq />
      </div>

      <ProvenSuccess />

      <AuthModal
        openModal={showModalSignInAccess}
        setOpenModal={setShowModalSignInAcces}
        noRedirection
      />
      <ContactModal
        openContactModal={openContactModal}
        setOpenContactModal={() => setOpenContactModal(!openContactModal)}
      />
    </div>
  );
}

function SpotlightProperty({ property, numOfVisitors }) {
  const {
    isLoading,
    isError,
    data: fetchedSpotlightPropertyFilePhotos,
  } = useQuery({
    queryKey: ['spotlightPropertyFilePhotos'],
    queryFn: () => getPublicPropertyPhotosFromStorage(property?.property_id),
    initialData: [],
  });

  // useEffect(() => {
  //   console.log(`fetched spotlight property file photos: ${property.property_id}`, fetchedSpotlightPropertyFilePhotos[0]?.url);
  // }, [fetchedSpotlightPropertyFilePhotos]);

  const coverImageUrl =
    fetchedSpotlightPropertyFilePhotos[1]?.url ||
    '/logos/dreamkeys-map-pin-logo-with-bg.png'; // Placeholder image URL

  return (
    <div className="flex flex-col items-center">
      <div className="text-pinkDK flex items-center gap-2 text-lg">
        <Image src={RedDot} alt="Red dot image" className="w-4" />
        {/* <strong>{property.number_of_visitors}</strong> */}
        <strong>{numOfVisitors}</strong>
        <p className="font-extralight">visiteurs en ce moment</p>
      </div>
      <Card className="relative mt-4">
        <div className="text-greenDK absolute left-3 top-3 z-30 mb-3 inline-block rounded-sm bg-[#C7F7EC] px-2 py-1 text-[12px] font-medium">
          À la une
        </div>

        <div className="relative">
          <Image
            alt={`${property.address} property cover image`}
            className="rounded-t-lg"
            height="200"
            src={coverImageUrl}
            style={{
              aspectRatio: '300/200',
              objectFit: 'cover',
            }}
            width="300"
          />
          <Avatar className="absolute -bottom-6 left-1/2 -translate-x-1/2">
            <AvatarImage
              alt="Profile picture"
              src="/images/stephanie.webp"
              className="object-cover"
            />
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
          <div className="text-md white text-grayDK text-center">
            {truncateSentence(property.address, 30)}
          </div>
          <div className="text-2xl font-bold text-gray-900">
            {property.rent}€ cc
          </div>
        </div>
      </Card>
    </div>
  );
}

function BenefitCard({ logo, title, description }) {
  return (
    <div className="flex flex-col items-center space-y-4 rounded-xl p-6 shadow-xl">
      <Image src={logo} alt="Suitcase icon" className="w-10" />
      <h3 className="text-blackDK text-lg font-semibold md:text-xl">{title}</h3>
      <p className="text-center text-sm font-extralight md:text-lg">
        {description}
      </p>
    </div>
  );
}
