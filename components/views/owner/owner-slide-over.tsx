"use client";

import { Fragment, useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Dialog, Transition } from "@headlessui/react";
import { XMarkIcon, ArrowLeftIcon } from "@heroicons/react/24/outline";
import { ChatBubbleOvalLeftEllipsisIcon, CheckCircleIcon, ChevronDownIcon } from "@heroicons/react/24/solid";

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/custom/tabs";

import {
  LayoutSlideOverTabs,
  LayoutSlideOverSections,
  useLayoutSlideOverStore,
} from "@/stores/layout-slide-over-store";

import Sponsor from "@/public/icons/sponsor.png";
import Clipboard from "@/public/icons/clipboard.webp";
import GreenLink from "@/public/icons/green-link.webp";
import GreenFb from "@/public/logos/green-fb.webp";
import GreenTwitter from "@/public/logos/green-twitter.webp";
import MenuIcon from "@/public/icons/menu.webp";
import SponsorshipIcon from "@/public/icons/sponsorship.webp";
import ProfilIcon from "@/public/icons/profil.webp";
import Filleuls from "@/public/icons/filleuls.webp";

import { useProfilesStore } from "@/stores/profiles-store";
import { Profiles, updateUserProfileByUserId } from "@/services/client/profile-service";
import { createClient } from "@/lib/supabase/client";
import { usePathname, useRouter } from "next/navigation";
import { formatDate } from "@/lib/utils";
import { GodsonsType, sponsorshipService } from "@/services/client/sponsorship-service";
import SponsorshipList from "@/components/views/sponsorship/sponsorship-list";
import { formatGodsonsData } from "@/lib/sponsorship/formatGodsonsData";

interface OwnerSlideOverProps {
  userProfile: Profiles["Row"];
  godsons: GodsonsType[];
}

export function OwnerSlideOver({ userProfile, godsons }: OwnerSlideOverProps) {
  const { isOpen, closeSlideOver, tab } = useLayoutSlideOverStore();

  function tabToDisplay() {
    if (tab === LayoutSlideOverTabs.NOTIFICATIONS) {
      return <NotificationsTab />;
    } else if (tab === LayoutSlideOverTabs.HELP) {
      return <HelpTab />;
    } else if (tab === LayoutSlideOverTabs.PROFILE) {
      return <ProfileTab userProfile={userProfile} godsons={godsons} />;
    }
  }

  return (
    <Transition.Root show={isOpen} as={Fragment}>
      <Dialog as="div" className="relative z-40" onClose={closeSlideOver}>
        <Transition.Child
          as={Fragment}
          enter="ease-in-out duration-500"
          enterFrom="opacity-0"
          enterTo="opacity-100"
          leave="ease-in-out duration-500"
          leaveFrom="opacity-100"
          leaveTo="opacity-0"
        >
          <div className="fixed inset-0 top-[65px] bg-blackDK/30 bg-opacity-75 transition-opacity" />
        </Transition.Child>

        <div className="fixed inset-0 top-[65px] overflow-hidden">
          <div className="absolute inset-0 top-[65px] overflow-hidden">
            <div className="pointer-events-none fixed inset-y-0 right-0 flex max-w-full pl-10">
              <Transition.Child
                as={Fragment}
                enter="transform transition ease-in-out duration-500 sm:duration-700"
                enterFrom="translate-x-full"
                enterTo="translate-x-0"
                leave="transform transition ease-in-out duration-500 sm:duration-700"
                leaveFrom="translate-x-0"
                leaveTo="translate-x-full"
              >
                <Dialog.Panel className="pointer-events-auto w-screen max-w-md">{tabToDisplay()}</Dialog.Panel>
              </Transition.Child>
            </div>
          </div>
        </div>
      </Dialog>
    </Transition.Root>
  );
}

function NotificationsTab() {
  const { closeSlideOver } = useLayoutSlideOverStore();
  return (
    <div className="mt-[65px] flex h-full flex-col overflow-y-scroll bg-white shadow-xl">
      <div className="cursor-pointer border-b py-4" onClick={closeSlideOver}>
        <div className="flex items-center justify-between px-4">
          <ArrowLeftIcon className="w-8 text-blackDK" />
          <Dialog.Title className="text-lg font-semibold leading-6 text-blackDK lg:text-xl">
            Mes notifications
          </Dialog.Title>
          <div />
        </div>
      </div>
      <div className="relative mt-6 flex-1">
        <div className="flex flex-col items-center justify-center border-b px-4 pb-8 text-center text-blackDK sm:px-6">
          <CheckCircleIcon className="w-14 text-[#21B86E]" />
          <h2 className="text-xl font-semibold lg:text-2xl">Vous êtes à jour !</h2>
          <p className="">Aucune notification en attente</p>
        </div>
        <div className="flex flex-col justify-center space-y-2 border-b px-4 py-4 text-blackDK sm:px-6">
          <h2 className="text-md font-semibold lg:text-lg">Rappel:</h2>
          <p className="text-sm lg:text-base">Informations manquantes pour le transfert de gestion</p>
          <p className="text-sm text-grayDK lg:text-base">Il y a 1h</p>
        </div>
        <div className="flex flex-col justify-center space-y-2 border-b px-4 py-4 text-blackDK sm:px-6">
          <h2 className="text-md font-semibold lg:text-lg">Rappel:</h2>
          <p className="text-sm lg:text-base">Informations manquantes pour le transfert de gestion</p>
          <p className="text-sm text-grayDK lg:text-base">Il y a 1h</p>
        </div>
        <div className="flex cursor-pointer items-center gap-4 border-b px-4 py-4 text-sm text-blackDK sm:px-6 lg:text-base">
          <ChevronDownIcon className="w-6 lg:w-7" />
          <p>Notifications précédentes</p>
        </div>
      </div>
    </div>
  );
}

function HelpTab() {
  const { closeSlideOver } = useLayoutSlideOverStore();
  return (
    <div className="mt-[65px] flex h-full flex-col overflow-y-scroll bg-white pb-[65px] shadow-xl">
      <div className="cursor-pointer border-b py-4" onClick={closeSlideOver}>
        <div className="flex items-center justify-between px-4">
          <ArrowLeftIcon className="w-8 text-blackDK" />
          <Dialog.Title className="text-lg font-semibold leading-6 text-blackDK lg:text-xl">
            Besoin d'aide ?
          </Dialog.Title>
          <div />
        </div>
      </div>
      <div className="relative mt-6 flex h-full flex-col justify-between">
        <div className="">
          <div className="flex flex-col items-center justify-center gap-4 px-4 pb-8 text-center text-blackDK sm:px-6">
            <h2 className="text-xl font-semibold lg:text-2xl">Questions fréquentes</h2>
            <p className="text-sm lg:text-base">
              Pour vous aider, nous ajoutons régulièrement les réponses à vos questions les plus fréquentes.
            </p>
            <a
              href="/#faq"
              target="_blank"
              className="w-60 rounded-full bg-pinkDK px-4 py-2 text-sm font-semibold text-white transition hover:bg-pinkDK hover:text-white lg:text-base"
            >
              CONSULTER LA FAQ
            </a>
          </div>
          <div className="flex flex-col items-center justify-center gap-4 px-4 pb-8 text-center text-blackDK sm:px-6">
            <h2 className="text-xl font-semibold lg:text-2xl">Votre service client</h2>
            <p className="text-sm lg:text-base">
              Notre équipe est là pour vous accompagner du lundi au vendredi de 9:00 à 22:00 et tout le week-end de
              10:00 à 18:00.
            </p>
            <Link
              href="#"
              className="w-60 rounded-full bg-pinkDK px-4 py-2 text-sm font-semibold text-white transition hover:bg-pinkDK hover:text-white lg:text-base"
            >
              OUVRIR LE CHAT
            </Link>
            <a
              href="mailto:support@dreamkeys.fr"
              target="_blank"
              className="w-60 rounded-full bg-[#EFEFF2] px-4 py-2 text-sm font-semibold text-blackDK transition lg:text-base"
            >
              support@dreamkeys.fr
            </a>
          </div>
        </div>

        <div className="flex cursor-pointer items-center justify-between gap-4 border-t px-4 py-6 text-lg font-semibold text-blackDK sm:px-6 lg:text-xl">
          <p>Mon gestionnaire</p>
          <ChatBubbleOvalLeftEllipsisIcon className="w-9 text-pinkDK lg:w-10" />
        </div>
      </div>
    </div>
  );
}

function ProfileTab({ userProfile, godsons }) {
  const { section } = useLayoutSlideOverStore();
  const [showSponsorshipPage, setShowSponsorshipPage] = useState(false);

  console.log("ProfileTab section: ", section);

  function pageToShow() {
    if (showSponsorshipPage || section === LayoutSlideOverSections.SPONSORSHIP) {
      return <Sponsorship userProfile={userProfile} godsons={godsons} goBack={() => setShowSponsorshipPage(false)} />;
    }

    return <HomeProfileTab onShowSponsorshipPageClick={() => setShowSponsorshipPage(true)} />;
  }

  return <>{pageToShow()}</>;
}

function HomeProfileTab({ onShowSponsorshipPageClick }) {
  const router = useRouter();
  const supabase = createClient();
  const [userProfile] = useProfilesStore((state) => [state.userProfile, state.fetchUserProfile]);

  // useEffect(() => {
  //   console.log("HomeProfileTab -> userProfile: ", userProfile);
  // }, []);

  async function handleSignOut() {
    try {
      await updateUserProfileByUserId({
        userId: userProfile?.profile_id,
        updateParams: {
          ...userProfile,
          last_active_dashboard: "owner",
        },
      });

      await supabase.auth.signOut();

      router.push("/");
    } catch (error) {
      alert("Erreur lors de la mise à jour du dashboard actif");
      console.warn(error);
    }
  }

  return (
    <div className="mt-[65px] flex h-full flex-col overflow-y-scroll bg-white pb-[65px] shadow-xl">
      <div className="border-b py-4 md:py-8">
        <div className="space-y-4 px-8">
          <span className="inline-flex h-24 w-24 items-center justify-center rounded-full bg-[#FFD6E4]">
            <span className="text-xl font-semibold leading-none text-blackDK sm:text-2xl md:text-3xl lg:text-4xl">
              {userProfile?.first_name?.charAt(0)}
              {userProfile?.last_name?.charAt(0)}
            </span>
          </span>
          <div className="text-blackDK">
            <p className="text-lg font-semibold md:text-xl lg:text-2xl">
              {userProfile?.first_name} {userProfile?.last_name}
            </p>
            <p className="lg:text-md">Membre depuis le {formatDate(userProfile?.created_at)}</p>
          </div>
        </div>
      </div>
      <div className="relative flex h-full flex-col justify-between">
        <div className="font-semibold text-blackDK">
          <div className="text-md lg:text-lg">
            <div className="flex items-center justify-between border-b px-8 py-6">
              <p className="">Mon gestionnaire</p>
              <ChatBubbleOvalLeftEllipsisIcon className="w-9 text-pinkDK lg:w-10" />
            </div>
            <Link
              href="/user/owner/edit/payment-details"
              className="flex w-full items-center justify-between border-b px-8 py-6"
            >
              <p>Mon offre</p>
              <Image src={MenuIcon} alt="Menu Icon" className="w-[30px] p-0.5" />
            </Link>
            {/* </div> */}
            <button
              className="flex w-full items-center justify-between border-b px-8 py-6"
              onClick={onShowSponsorshipPageClick}
            >
              <p>Parrainer un ami</p>
              <Image src={SponsorshipIcon} alt="Sponsorship Icon" className="w-[40px] p-0.5" />
            </button>
            <Link
              href="/user/owner/edit/account"
              className="flex w-full items-center justify-between border-b px-8 py-6"
            >
              <p>Profil</p>
              <Image src={ProfilIcon} alt="Profil Icon" className="w-[30px]" />
            </Link>
          </div>
        </div>

        <div className="mx-auto py-6">
          <Link
            href="/user/owner/properties/create/your-property/step-1"
            className="inline-block rounded-full bg-pinkDK px-6 py-2 text-center text-lg font-semibold text-white lg:text-xl"
          >
            Ajouter un logement
          </Link>
        </div>

        <button
          onClick={handleSignOut}
          className="cursor-pointer gap-4 border-t px-4 py-6 text-center text-lg font-normal uppercase text-blackDK sm:px-6 lg:text-xl"
        >
          <p>Me Déconnecter</p>
        </button>
      </div>
    </div>
  );
}

function Sponsorship({ goBack, userProfile, godsons }) {
  const [copySuccess, setCopySuccess] = useState("");
  const originUrl: string = process.env.NODE_ENV === "development" ? window.origin : "https://www.dreamkeys.com";
  const referralLink: string = originUrl + sponsorshipService.getLink(userProfile.referral_code);

  const xQuery = {
    text: "Inscris-toi sur Dreamkeys via mon lien : ",
    url: referralLink,
    hashtags: "dreamkeys,proptech",
  };
  const message = "Voici un message personnalisé à partager sur Facebook!";
  const encodedMessage = encodeURIComponent(message);
  const facebookQuery: string = `https://www.facebook.com/share.php?u=${referralLink}&quote=${encodedMessage}`;

  const handleCopyClick = async (textToCopy) => {
    try {
      await navigator.clipboard.writeText(textToCopy);
      setCopySuccess("Copied!");
    } catch (err) {
      setCopySuccess("Failed to copy!");
    }
  };

  return (
    <div className="mt-[65px] flex h-full flex-col overflow-y-scroll bg-white pb-[65px] shadow-xl">
      <div className="cursor-pointer border-b py-4" onClick={goBack}>
        <div className="flex items-center justify-between px-4">
          <ArrowLeftIcon className="w-8 text-blackDK" />
          <Dialog.Title className="text-lg font-semibold leading-6 text-blackDK lg:text-xl">
            Mon parrainage
          </Dialog.Title>
          <div />
        </div>
      </div>
      <div className="mt-1 h-full">
        <Tabs defaultValue="sponsorship" className="h-full w-full">
          <TabsList className="w-full rounded-none border-b bg-white p-0 px-10">
            <TabsTrigger
              value="sponsorship"
              className="lg:text-md w-full rounded-none border-b-[3px] border-transparent text-sm font-semibold uppercase text-blackDK data-[state=active]:border-b-[3px] data-[state=active]:border-blackDK data-[state=active]:text-blackDK"
            >
              Parrainage
            </TabsTrigger>
            <TabsTrigger
              value="referrals"
              className="lg:text-md w-full rounded-none border-b-[3px] border-transparent text-sm font-semibold uppercase text-blackDK data-[state=active]:border-b-[3px] data-[state=active]:border-blackDK data-[state=active]:text-blackDK"
            >
              Mes filleuls
            </TabsTrigger>
          </TabsList>
          <TabsContent value="sponsorship" className="h-full">
            <div className="space-y-10">
              <div className="flex items-center justify-center gap-5 border-b px-4 py-10 lg:gap-10">
                <div className="relative">
                  <Image src={Sponsor} alt="Sponsor Icon" className="w-20" />
                  <span className="absolute -right-2 -top-2 inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#E4E3E3]">
                    <span className="text-[10px] font-medium leading-none text-white">80€</span>
                  </span>
                </div>
                <div className="relative">
                  <Image src={Sponsor} alt="Sponsor Icon" className="w-20" />
                  <span className="absolute -right-2 -top-2 inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#E4E3E3]">
                    <span className="text-[10px] font-medium leading-none text-white">80€</span>
                  </span>
                </div>
                <div className="relative">
                  <Image src={Sponsor} alt="Sponsor Icon" className="w-20" />
                  <span className="absolute -right-2 -top-2 inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#E4E3E3]">
                    {" "}
                    <span className="text-[10px] font-medium leading-none text-white">80€</span>
                  </span>
                  <span className="absolute -bottom-2 -right-2 inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#04A357]">
                    <span className="text-[12px] font-medium leading-none text-white">160€</span>
                  </span>
                </div>
              </div>
              <div className="border-b pb-10 text-center font-semibold text-blackDK">
                <h2 className="text-xl lg:text-2xl">400€ OFFERTS</h2>
                <p className="text-sm lg:text-base">80€ par filleul et 160€ dès 3 filleuls parrainés</p>
              </div>
            </div>
            <div className="h-full space-y-10 bg-[#EEF4F4] py-10">
              <div className="text-center font-semibold text-blackDK">
                <h2 className="text-xl lg:text-2xl">POUR VOS FILLEULS</h2>
                <p className="text-sm lg:text-base">-80€ sur leur 1ère Gestion</p>
              </div>
              <div className={"space-y-5"}>
                <div className="space-y-4 text-center text-blackDK">
                  <h2 className="text-xl lg:text-2xl">Partager votre lien : </h2>
                </div>
                <div className="flex items-center justify-center gap-5 px-4 lg:gap-10">
                  <Link
                    className="twitter-share-button"
                    href={{
                      pathname: "https://twitter.com/intent/tweet",
                      query: xQuery,
                    }}
                    target={"_blank"}
                  >
                    <Image
                      src={GreenTwitter}
                      alt="Green Twitter Logo"
                      className="w-10 cursor-pointer transition duration-150 hover:opacity-60 lg:w-12"
                    />
                  </Link>

                  <button className="twitter-share-button" onClick={() => window.open(facebookQuery, "_blank")}>
                    <Image
                      src={GreenFb}
                      alt="Green Facebook Logo"
                      className="w-10 cursor-pointer transition duration-150 hover:opacity-60 lg:w-12"
                    />
                  </button>
                  <Image
                    src={GreenLink}
                    alt="Green Copy Link Icon"
                    className="w-10 cursor-pointer transition duration-150 hover:opacity-60 lg:w-12"
                    onClick={() => handleCopyClick(referralLink)}
                  />
                </div>
                {copySuccess ? (
                  <p className="text-center text-lg font-semibold text-pinkDK underline">Copié !</p>
                ) : null}
              </div>
              <p className="px-4 text-center text-sm lg:text-base">
                Offre de parrainage valable sans limite de temps. Avantage filleul non cumulable, valable pour toute
                1ère Gestion
              </p>
            </div>
          </TabsContent>
          <TabsContent value="referrals">
            {godsons.length > 0 ? (
              <SponsorshipList item={formatGodsonsData(godsons)} />
            ) : (
              <div className="flex flex-col items-center space-y-10 px-2 py-10 text-blackDK">
                <div className="rounded-full bg-[#E1E1E1] p-5">
                  <Image src={Filleuls} alt="Filleuls Image" className="m-2 mx-auto w-20" />
                </div>

                <p className="text-center text-xl font-semibold lg:text-2xl">Vous n'avez pas encore de filleuls.</p>

                <div className="mx-auto">
                  <Link
                    href="#"
                    className="rounded-full bg-pinkDK px-6 py-2 text-center text-lg font-semibold text-white hover:opacity-80 lg:text-xl"
                  >
                    Inviter mes amis
                  </Link>
                </div>
              </div>
            )}
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
