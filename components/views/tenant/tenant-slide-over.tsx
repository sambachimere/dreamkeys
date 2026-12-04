"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";

import { ArrowLeftIcon } from "@heroicons/react/24/outline";
import { ChatBubbleOvalLeftEllipsisIcon } from "@heroicons/react/24/solid";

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
import { useRouter } from "next/navigation";
import { cn, formatDate } from "@/lib/utils";
import { GodsonsType, sponsorshipService } from "@/services/client/sponsorship-service";
import SponsorshipList from "@/components/views/sponsorship/sponsorship-list";
import { formatGodsonsData } from "@/lib/sponsorship/formatGodsonsData";
import { NotificationsList } from "@/components/views/notifications/notifications-list";
import { User } from "@supabase/supabase-js";

interface TenantSlideOverProps {
  user: User;
  userProfile: Profiles["Row"];
  godsons: GodsonsType[];
}

export function TenantSlideOver({ user, userProfile, godsons }: TenantSlideOverProps) {
  const { tenantSlideOverIsOpen, closeTenantSlideOver, tenantTab } = useLayoutSlideOverStore();

  useEffect(() => {
    if (!tenantSlideOverIsOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeTenantSlideOver();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [tenantSlideOverIsOpen, closeTenantSlideOver]);

  function _RenderTab() {
    if (tenantTab === LayoutSlideOverTabs.NOTIFICATIONS) {
      return <NotificationsList user={user} />;
    } else if (tenantTab === LayoutSlideOverTabs.HELP) {
      return <HelpTab />;
    } else if (tenantTab === LayoutSlideOverTabs.PROFILE) {
      return <ProfileTab userProfile={userProfile} godsons={godsons} />;
    }
  }

  return (
    <>
      <div
        className={cn(
          "fixed z-[35] h-[100dvh] w-[100dvw] bg-black bg-opacity-50",
          tenantSlideOverIsOpen ? "" : "hidden",
        )}
        onClick={() => closeTenantSlideOver()}
      ></div>
      <div
        role={tenantSlideOverIsOpen ? "dialog" : undefined}
        aria-modal={tenantSlideOverIsOpen ? "true" : undefined}
        className={cn(
          "fixed right-0 top-0 z-40 h-[100dvh] overflow-hidden overscroll-contain bg-white transition-[width] duration-300",
          tenantSlideOverIsOpen ? "w-full md:w-[50vw] xl:w-[33vw] 2xl:w-[30vw]" : "w-0",
        )}
      >
        <div className="h-full w-[100vw] overflow-hidden md:w-[50vw] xl:w-[33vw] 2xl:w-[30vw]">
          <_RenderTab />
        </div>
      </div>
    </>
  );
}

function HelpTab() {
  const { closeTenantSlideOver } = useLayoutSlideOverStore();
  return (
    <div className="mt-[56px] flex h-full flex-col overflow-y-scroll bg-white pb-[65px] shadow-xl sm:mt-[72px]">
      <button type="button" className="w-full cursor-pointer border-b py-4 text-left" onClick={closeTenantSlideOver}>
        <div className="flex items-center justify-between px-4">
          <ArrowLeftIcon className="w-7 text-darkBlueDK" />
          <p className="text-lg font-semibold leading-6 text-darkBlueDK lg:text-xl">Besoin d&apos;aide ?</p>
          <div className="w-7" />
        </div>
      </button>
      <div className="relative mt-6 flex h-full flex-col justify-between">
        <div>
          <div className="flex flex-col items-center justify-center gap-4 px-4 pb-8 text-center text-darkBlueDK sm:px-6">
            <h2 className="text-xl font-semibold lg:text-2xl">Questions fréquentes</h2>
            <p className="text-sm text-slate-600 lg:text-base">
              Pour vous aider, nous ajoutons régulièrement les réponses à vos questions les plus fréquentes.
            </p>
            <Link
              href="/#faq"
              onClick={closeTenantSlideOver}
              className="w-60 rounded-full bg-darkBlueDK px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-pinkDK"
            >
              Consulter la FAQ
            </Link>
          </div>
          <div className="flex flex-col items-center justify-center gap-4 px-4 pb-8 text-center text-darkBlueDK sm:px-6">
            <h2 className="text-xl font-semibold lg:text-2xl">Votre service client</h2>
            <p className="text-sm text-slate-600 lg:text-base">
              Notre équipe est là pour vous accompagner du lundi au vendredi de 9h00 à 20h00 et le week-end de 10h00 à
              18h00.
            </p>
            <a
              href="mailto:support@dreamkeys.fr?subject=Accompagnement%20locataire%20DreamKeys"
              className="w-60 rounded-full bg-pinkDK px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-pinkDK/90"
            >
              Contacter un conseiller
            </a>
            <a
              href="mailto:support@dreamkeys.fr"
              className="w-60 rounded-full bg-[#F7F5F2] px-4 py-2.5 text-sm font-semibold text-darkBlueDK transition-colors hover:bg-stone-200/70"
            >
              support@dreamkeys.fr
            </a>
          </div>
        </div>

        <a
          href="mailto:support@dreamkeys.fr?subject=Message%20pour%20mon%20gestionnaire"
          className="flex items-center justify-between gap-4 border-t px-4 py-6 text-lg font-semibold text-darkBlueDK transition-colors hover:bg-[#F7F5F2] sm:px-6"
        >
          <span>Mon gestionnaire</span>
          <ChatBubbleOvalLeftEllipsisIcon className="w-8 text-pinkDK" />
        </a>
      </div>
    </div>
  );
}

function ProfileTab({ userProfile, godsons }) {
  const { section } = useLayoutSlideOverStore();
  const [showSponsorshipPage, setShowSponsorshipPage] = useState(false);

  function pageToShow() {
    if (showSponsorshipPage || section === LayoutSlideOverSections.SPONSORSHIP) {
      return <Sponsorship userProfile={userProfile} godsons={godsons} goBack={() => setShowSponsorshipPage(false)} />;
    }

    return <HomeProfileTab onShowSponsorshipPageClick={() => setShowSponsorshipPage(true)} />;
  }

  return <>{pageToShow()}</>;
}

function HomeProfileTab({ onShowSponsorshipPageClick }) {
  const supabase = createClient();
  const [userProfile] = useProfilesStore((state) => [state.userProfile, state.fetchUserProfile]);

  async function handleSignOut() {
    try {
      if (userProfile?.profile_id) {
        await updateUserProfileByUserId({
          userId: userProfile.profile_id,
          updateParams: {
            ...userProfile,
            last_active_dashboard: "tenant",
          },
        }).catch(() => {});
      }

      await supabase.auth.signOut();
    } finally {
      if (typeof document !== "undefined") {
        document.cookie = "dk_demo_role=; path=/; max-age=0";
      }
      window.location.href = "/sign-in";
    }
  }

  return (
    <div className="mt-[56px] flex h-full flex-col overflow-y-scroll bg-white pb-[65px] shadow-xl sm:mt-[72px]">
      <div className="border-b py-4 md:py-8">
        <div className="space-y-4 px-8">
          <span className="inline-flex h-24 w-24 items-center justify-center rounded-full bg-[#FFD6E4]">
            <span className="text-xl font-semibold leading-none text-blackDK sm:text-2xl md:text-3xl lg:text-4xl">
              {userProfile?.first_name?.charAt(0) && userProfile?.last_name?.charAt(0)
                ? `${userProfile.first_name.charAt(0)}${userProfile.last_name.charAt(0)}`
                : "U"}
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
            <Link href="/user/tenant/partners" className="flex w-full items-center justify-between border-b px-8 py-6">
              <p>Nos partenaires</p>
              <Image src={MenuIcon} alt="Menu Icon" className="w-[30px] p-0.5" />
            </Link>
            {/* </div> */}
            <button
              className="flex w-full items-center justify-between border-b px-8 py-6"
              onClick={onShowSponsorshipPageClick}
            >
              <p>Mon parrainage</p>
              <Image src={SponsorshipIcon} alt="Sponsorship Icon" className="w-[40px] p-0.5" />
            </button>
            <Link href="/user/tenant/edit" className="flex w-full items-center justify-between border-b px-8 py-6">
              <p>Mon Profil</p>
              <Image src={ProfilIcon} alt="Profil Icon" className="w-[30px]" />
            </Link>
          </div>
        </div>

        {/* <div className="mx-auto">
          <Link href="#" className="rounded-full bg-pinkDK px-6 py-2 text-center text-lg font-semibold text-white lg:text-xl">
            Ajouter un logement
          </Link>
        </div> */}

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

function Sponsorship({ userProfile, goBack, godsons }) {
  const [copySuccess, setCopySuccess] = useState("");
  const originUrl: string = (
    process.env.NODE_ENV === "development"
      ? window.origin
      : process.env.NEXT_PUBLIC_SITE_URL || (typeof window !== "undefined" ? window.location.origin : "https://dreamkeys.iteru.agency")
  ).replace(/\/$/, "");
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
    <div className="mt-[56px] flex h-full flex-col overflow-y-scroll bg-white pb-[65px] shadow-xl sm:mt-[72px]">
      <div className="cursor-pointer border-b py-4" onClick={goBack}>
        <div className="flex items-center justify-between px-4">
          <ArrowLeftIcon className="w-8 text-blackDK" />
          <p className="text-lg font-semibold leading-6 text-blackDK lg:text-xl">Mon parrainage</p>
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
