"use client";

import dynamic from "next/dynamic";
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check, MapPin, ShieldCheck, Star } from "lucide-react";

import { SavingsSimulation } from "./savings-simulation";
import { GeoSearch } from "@/components/ui/custom/geo-search/geo-search";
import { ProvenSuccess } from "@/components/views/website/proven-success";
import { GuidedTourVideo } from "@/components/ui/custom/website/guided-tour-video";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { VerticalOwnerBenefitsList } from "@/components/views/website/vertical-owner-benefits-list";
import { OwnerApplicationFeatures } from "@/components/views/website/owner-application-features";
import { AuthModal } from "@/components/ui/custom/modals/auth-modal";
import { Faq } from "@/components/views/website/faq";

import HouseInMountain from "@/public/images/house-in-mountain.png";
import DreamKeysMapPinLogo from "@/public/logos/dreamkeys-map-pin.svg";

import { useWebsiteStore } from "@/stores/website-store";
import { useAppartmentsMapStore } from "@/stores/appartements-map-store";

import { Lookup } from "@/types/lib/HERE/lookup";
import { formatCurrency } from "@/lib/formatters";
import { cn } from "@/lib/utils";

const GestionLocativeMap = dynamic(() => import("./gestion-locative-map"), { ssr: false });

const LANDLORD_REVIEWS = [
  {
    name: "Béatrice & Marc D.",
    role: "Propriétaires d'un T2 à Paris 11e",
    rating: 5,
    quote:
      "DreamKeys a envoyé un photographe et planifié les diagnostics en quelques jours avant notre départ. Le logement a été loué en 11 jours à un locataire au dossier solide. Équipe réactive et suivi irréprochable.",
  },
  {
    name: "Antoine L.",
    role: "Gérant de SCI · Lyon & Bordeaux",
    rating: 5,
    quote:
      "Je pilote désormais trois appartements depuis un seul tableau de bord : loyers reversés à J+5, quittances générées automatiquement et suivi des interventions transparent. Le tarif à 3,9\u00A0% TTC est imbattable.",
  },
  {
    name: "Céline M.",
    role: "Propriétaire d'un T3 à Nice",
    rating: 5,
    quote:
      "Plus besoin de me déplacer pour les visites : la visite virtuelle a filtré les candidatures et j'ai pu comparer trois dossiers vérifiés en ligne avant de signer le bail électroniquement.",
  },
];

export function GestionLocativePage() {
  const [showModalSignInAccess, setShowModalSignInAcces] = useState(false);
  const [setLookupPosition] = useAppartmentsMapStore((state) => [state.setLookupPosition]);
  const [premiumFormula, togglePremiumFormula] = useWebsiteStore((state) => [
    state.premiumFormula,
    state.togglePremiumFormula,
  ]);
  const [annualRevenue, setAnnualRevenue] = useState(14400);

  const monthlyEstimate = Math.round(annualRevenue / 12);

  function handleValueChange(e: React.ChangeEvent<HTMLInputElement>) {
    const parsed = Number(e.target.value);
    if (Number.isNaN(parsed)) return;
    setAnnualRevenue(Math.max(0, Math.min(100000, parsed)));
  }

  function handleSliderChange(newValue: number[]) {
    if (typeof newValue[0] === "number") {
      setAnnualRevenue(newValue[0]);
    }
  }

  function handleLookupResult(lookupResult: Lookup) {
    if (!lookupResult?.position) return;

    const { lat, lng } = lookupResult.position;
    setLookupPosition({ lat, lng });
  }

  return (
    <div className="bg-white">
      {/* Hero + Interactive Map */}
      <section className="border-b border-slate-200/80 bg-slate-50/70">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 py-12 lg:grid-cols-2 lg:gap-14 lg:py-16">
          <div className="space-y-6">
            <div className="space-y-3 text-center lg:text-left">
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-pinkDK">
                Gestion locative 100&nbsp;% digitale
              </p>
              <h1 className="text-balance text-3xl font-bold tracking-tight text-darkBlueDK sm:text-4xl xl:text-5xl">
                Confiez votre logement à DreamKeys et optimisez vos revenus.
              </h1>
            </div>

            <Card className="rounded-2xl border-slate-200/90 bg-white p-6 shadow-surface">
              <div className="space-y-5">
                <div className="text-center">
                  <p className="text-sm font-medium text-slate-500">Vous pourriez percevoir jusqu&apos;à</p>
                  <div className="mt-2 inline-flex items-baseline justify-center gap-1.5">
                    <Label htmlFor="annual-revenue-input" className="sr-only">
                      Revenus locatifs annuels estimés en euros
                    </Label>
                    <Input
                      id="annual-revenue-input"
                      style={{ width: `${Math.max(4, String(annualRevenue).length) + 1}ch` }}
                      className="h-auto border-0 bg-transparent p-0 text-center text-4xl font-bold tracking-tight tabular-nums text-darkBlueDK shadow-none focus-visible:ring-0 sm:text-5xl"
                      type="number"
                      min={0}
                      max={100000}
                      step={100}
                      inputMode="numeric"
                      value={annualRevenue}
                      onChange={handleValueChange}
                    />
                    <span className="text-3xl font-bold text-darkBlueDK sm:text-4xl" aria-hidden="true">
                      €
                    </span>
                  </div>
                  <p className="mt-1.5 text-sm text-slate-600 tabular-nums">
                    par an, soit environ{" "}
                    <span className="font-semibold text-darkBlueDK">{formatCurrency(monthlyEstimate)} / mois</span>
                  </p>
                </div>

                <Slider
                  aria-label="Revenus annuels estimés"
                  value={[annualRevenue]}
                  min={3600}
                  max={60000}
                  step={300}
                  onValueChange={handleSliderChange}
                />

                <div className="text-center">
                  <Link
                    href="#simulation"
                    className="text-sm font-medium text-darkBlueDK underline decoration-slate-300 underline-offset-4 transition-colors hover:text-pinkDK hover:decoration-pinkDK"
                  >
                    Simuler mes économies par rapport à une agence classique
                  </Link>
                </div>

                <div className="space-y-3 pt-1">
                  <div className="relative">
                    <Label htmlFor="gestion-city-search" className="sr-only">
                      Localisation de votre bien
                    </Label>
                    <MapPin
                      className="pointer-events-none absolute left-3.5 top-1/2 z-30 h-4 w-4 -translate-y-1/2 text-pinkDK"
                      aria-hidden="true"
                    />
                    <GeoSearch
                      id="gestion-city-search"
                      onLookupResult={handleLookupResult}
                      className="h-12 w-full"
                      inputClassName="h-12 rounded-xl border-slate-200 bg-slate-50/70 pl-10 text-base md:text-sm text-slate-900 placeholder:text-slate-400 focus:bg-white"
                      placeholder="Localisez votre bien (ex. Paris, Lyon, Bordeaux…)"
                    />
                  </div>

                  <Button
                    asChild
                    className="h-12 w-full rounded-xl bg-pinkDK text-base font-semibold text-white shadow-sm hover:bg-pinkDK/90"
                  >
                    <Link href="/sign-in" className="inline-flex items-center justify-center gap-2">
                      <span>Estimer et mettre mon bien en ligne</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </Button>
                </div>
              </div>
            </Card>
          </div>

          <div className="relative z-10 h-[380px] w-full overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-surface sm:h-[460px] lg:h-[520px]">
            <GestionLocativeMap />
          </div>
        </div>
      </section>

      {/* Process + Savings Simulation */}
      <section className="space-y-16 bg-slate-50/40 px-5 py-16 md:space-y-24 md:py-20">
        <div className="mx-auto max-w-7xl space-y-12">
          <div className="mx-auto max-w-3xl space-y-3 text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-pinkDK">Mise en location express</p>
            <h2 className="text-balance text-2xl font-bold tracking-tight text-darkBlueDK sm:text-3xl md:text-4xl">
              Nous vous trouvons un locataire en 15&nbsp;jours. <span className="text-pinkDK">Promis.</span>
            </h2>
            <p className="text-pretty text-sm text-slate-600 sm:text-base">
              Commencer sur DreamKeys est simple : zéro visite chronophage, dossiers vérifiés et signature 100&nbsp;% en
              ligne.
            </p>
          </div>

          <div className="flex flex-col items-center justify-center gap-10 lg:flex-row lg:gap-16">
            <div className="flex flex-col items-center space-y-3 text-center">
              <div className="w-48 md:w-60 lg:w-72">
                <GuidedTourVideo />
              </div>
              <Link
                href="/appartements/t2-haussmannien-lumineux-oberkampf-paris-11"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-darkBlueDK underline decoration-slate-300 underline-offset-4 transition-colors hover:text-pinkDK hover:decoration-pinkDK md:text-base"
              >
                <span>Voir un exemple d&apos;annonce vérifiée</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
            <VerticalOwnerBenefitsList />
          </div>
        </div>

        <div id="simulation">
          <SavingsSimulation />
        </div>
      </section>

      {/* Pricing Formulas */}
      <section id="offres" className="px-5 py-16 md:py-24">
        <div className="mx-auto max-w-7xl space-y-10">
          <div className="text-center">
            <div className="mb-5 flex justify-center">
              <Link href="/" aria-label="Accueil DreamKeys">
                <Image src={DreamKeysMapPinLogo} alt="Logo DreamKeys" className="h-auto w-14" />
              </Link>
            </div>
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-pinkDK">Tarifs transparents</p>
            <h2 className="mt-1.5 text-balance text-2xl font-bold tracking-tight text-darkBlueDK sm:text-3xl md:text-4xl">
              Choisissez la formule qui vous convient.
            </h2>
          </div>

          <div className="flex justify-center">
            <div
              role="group"
              aria-label="Niveau de formule"
              className="inline-flex rounded-full border border-slate-200 bg-slate-100 p-1 shadow-surface"
            >
              <button
                type="button"
                aria-pressed={!premiumFormula}
                onClick={() => {
                  if (premiumFormula) togglePremiumFormula();
                }}
                className={cn(
                  "rounded-full px-7 py-2.5 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-darkBlueDK focus-visible:ring-offset-2 sm:px-9 sm:text-base",
                  !premiumFormula ? "bg-darkBlueDK text-white shadow-sm" : "text-slate-600 hover:text-darkBlueDK",
                )}
              >
                Standard
              </button>
              <button
                type="button"
                aria-pressed={premiumFormula}
                onClick={() => {
                  if (!premiumFormula) togglePremiumFormula();
                }}
                className={cn(
                  "rounded-full px-7 py-2.5 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-darkBlueDK focus-visible:ring-offset-2 sm:px-9 sm:text-base",
                  premiumFormula ? "bg-emerald-600 text-white shadow-sm" : "text-slate-600 hover:text-darkBlueDK",
                )}
              >
                Premium
              </button>
            </div>
          </div>

          <div className="grid gap-8 lg:grid-cols-2">
            <Formula
              iconInfos={{
                src: "/icons/customer.webp",
                name: "Icône mise en location",
                width: 44,
                height: 44,
              }}
              title="Mise en location"
              standardPercent="75"
              premiumPercent="100"
              pricingUnit="d'un mois de loyer HC"
              footnote="Facturé uniquement au succès, à la signature du bail"
              services={
                <>
                  <Service text="Reportage photo HD détaillé avec visite virtuelle 360°" />
                  <Service text="Sélection rigoureuse du locataire et validation du dossier par un conseiller dédié" />
                  <Service
                    text="Rédaction du bail conforme loi ALUR et réalisation des états des lieux"
                    isLast
                  />
                </>
              }
              premiumServices={
                <>
                  <Service text="Récupération de vos clés où vous le souhaitez" premium />
                  <Service text="Coordination des travaux et de l'ameublement pré-location" premium />
                  <Service
                    text="Mise en avant sponsorisée sur les portails immobiliers majeurs pour multiplier les dossiers"
                    premium
                    isLast
                  />
                </>
              }
            />

            <Formula
              iconInfos={{
                src: "/icons/people.webp",
                name: "Icône gestion locative complète",
                width: 44,
                height: 44,
              }}
              title="Gestion locative complète"
              standardPercent="3,9"
              premiumPercent="5,9"
              pricingUnit="du loyer mensuel CC TTC"
              footnote="Sans engagement de durée · Déductible de vos revenus fonciers"
              services={
                <>
                  <Service text="Versement sécurisé des loyers à J+5" />
                  <Service
                    text="Gestion administrative et comptable complète :"
                    subText="Quittances de loyers, avis d'échéance, régularisation des charges, dépôt de garantie et aide à la déclaration fiscale."
                  />
                  <Service
                    text="Gestion quotidienne de la relation locataire et suivi des interventions"
                    isLast
                  />
                </>
              }
              premiumServices={
                <>
                  <Service text="Règlement de vos charges de copropriété" premium />
                  <Service text={"Relocation offerte si votre locataire reste moins de 6\u00A0mois"} premium />
                  <Service
                    text="Gestion intégrale du contentieux en cas d'impayé"
                    premium
                    isLast
                  />
                </>
              }
            />
          </div>
        </div>
      </section>

      {/* Authentic French Landlord Reviews */}
      <section className="border-y border-slate-200/80 bg-slate-50/70 px-5 py-16 md:py-20">
        <div className="mx-auto max-w-7xl space-y-10">
          <div className="mx-auto max-w-2xl space-y-2 text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-pinkDK">Retours propriétaires</p>
            <h2 className="text-balance text-2xl font-bold tracking-tight text-darkBlueDK sm:text-3xl md:text-4xl">
              Nos clients en parlent mieux que nous.
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {LANDLORD_REVIEWS.map((review) => (
              <Card
                key={review.name}
                className="flex h-full flex-col justify-between rounded-2xl border-slate-200/90 bg-white shadow-surface"
              >
                <CardContent className="flex h-full flex-col justify-between gap-6 p-6">
                  <div className="space-y-4">
                    <div className="flex items-center gap-1" aria-label={`Note de ${review.rating} sur 5`}>
                      {Array.from({ length: review.rating }).map((_, idx) => (
                        <Star
                          key={idx}
                          className="h-4 w-4 fill-emerald-500 text-emerald-500"
                          aria-hidden="true"
                        />
                      ))}
                    </div>
                    <p className="text-sm leading-relaxed text-slate-700">«&nbsp;{review.quote}&nbsp;»</p>
                  </div>
                  <div className="border-t border-slate-100 pt-4">
                    <p className="text-sm font-semibold text-darkBlueDK">{review.name}</p>
                    <p className="text-xs text-slate-500">{review.role}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Owner App Features */}
      <section className="bg-white px-5 py-16 md:py-20">
        <div className="mx-auto max-w-7xl space-y-10">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-pinkDK">Espace propriétaire</p>
            <h2 className="mt-1.5 text-balance text-2xl font-bold tracking-tight text-darkBlueDK sm:text-3xl md:text-4xl">
              Découvrez une nouvelle façon de piloter votre appartement.
            </h2>
          </div>

          <OwnerApplicationFeatures />

          <div className="flex justify-center pt-4">
            <Button
              asChild
              variant="outline"
              className="h-12 rounded-full border-slate-300 px-7 text-base font-semibold text-darkBlueDK shadow-surface hover:bg-slate-50"
            >
              <Link href="/sign-in" className="inline-flex items-center gap-2">
                <span>Mettre mon logement en ligne</span>
                <ArrowRight className="h-4 w-4 text-pinkDK" aria-hidden="true" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* GLI Insurance Highlight */}
      <section className="px-5 py-14 md:py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-10 overflow-hidden rounded-3xl bg-darkBlueDK p-8 text-white shadow-elevated lg:grid-cols-2 lg:gap-14 lg:p-12">
          <div className="space-y-6">
            <Badge className="rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-emerald-300 hover:bg-white/10">
              <ShieldCheck className="mr-1.5 h-3.5 w-3.5" aria-hidden="true" />
              Garantie Loyers Impayés (GLI)
            </Badge>
            <h2 className="text-balance text-2xl font-bold tracking-tight sm:text-3xl lg:text-4xl">
              Sécurisez vos loyers avec notre assurance loyers impayés à 2,5&nbsp;% TTC.
            </h2>
            <p className="text-pretty text-sm leading-relaxed text-slate-300 sm:text-base">
              Indemnisation dès le 1er euro impayé, prise en charge des dégradations immobilières et protection juridique
              incluse sans franchise.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <Button
                asChild
                className="h-12 rounded-full bg-pinkDK px-7 text-sm font-semibold text-white hover:bg-pinkDK/90 sm:text-base"
              >
                <Link href="/sign-in" className="inline-flex items-center gap-2">
                  <span>Souscrire avec mon mandat</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </Button>
              <Button
                asChild
                variant="outline"
                className="h-12 rounded-full border-white/25 bg-transparent px-6 text-sm font-semibold text-white hover:bg-white/10 hover:text-white sm:text-base"
              >
                <Link href="#offres">Comparer nos formules</Link>
              </Button>
            </div>
          </div>

          <div className="overflow-hidden rounded-2xl border border-white/10">
            <Image
              src={HouseInMountain}
              alt="Résidence immobilière sécurisée par la garantie loyers impayés DreamKeys"
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </section>

      <Faq />
      <ProvenSuccess />
      <AuthModal openModal={showModalSignInAccess} setOpenModal={setShowModalSignInAcces} noRedirection />
    </div>
  );
}

function Formula({
  iconInfos,
  title,
  standardPercent,
  premiumPercent,
  pricingUnit,
  footnote,
  services,
  premiumServices,
}: {
  iconInfos?: { src: string; name: string; width: number; height: number };
  title: string;
  standardPercent: string;
  premiumPercent: string;
  pricingUnit: string;
  footnote: string;
  services: React.ReactNode;
  premiumServices: React.ReactNode;
}) {
  const [premiumFormula] = useWebsiteStore((state) => [state.premiumFormula]);

  return (
    <Card className="flex flex-col overflow-hidden rounded-3xl border-slate-200/90 bg-white shadow-surface">
      <div className="flex flex-col items-center gap-3 px-6 pt-8 text-center">
        {iconInfos ? (
          <Image
            src={iconInfos.src}
            alt={iconInfos.name}
            width={iconInfos.width}
            height={iconInfos.height}
            className="h-10 w-10 object-contain"
          />
        ) : null}
        <h3 className="text-xl font-bold tracking-tight text-darkBlueDK lg:text-2xl">{title}</h3>
      </div>

      <div className="px-6 py-7">
        <div className="grid grid-cols-2 divide-x divide-slate-200 rounded-2xl border border-slate-100 bg-slate-50/70 p-4">
          <div className="flex flex-col items-center gap-2 pr-3 text-center">
            <span
              className={cn(
                "rounded-full px-3 py-0.5 text-xs font-semibold transition-colors",
                !premiumFormula ? "bg-darkBlueDK text-white" : "text-slate-500",
              )}
            >
              Standard
            </span>
            <p className="text-3xl font-bold tracking-tight tabular-nums text-darkBlueDK lg:text-4xl">
              {standardPercent}&nbsp;%
            </p>
          </div>

          <div className="flex flex-col items-center gap-2 pl-3 text-center">
            <span
              className={cn(
                "rounded-full px-3 py-0.5 text-xs font-semibold transition-colors",
                premiumFormula ? "bg-emerald-600 text-white" : "text-slate-500",
              )}
            >
              Premium
            </span>
            <p className="text-3xl font-bold tracking-tight tabular-nums text-darkBlueDK lg:text-4xl">
              {premiumPercent}&nbsp;%
            </p>
          </div>
        </div>
        <p className="mt-3 text-center text-sm font-medium text-slate-600">{pricingUnit}</p>
      </div>

      <div className="flex-1 px-6">{services}</div>

      <div
        className={cn(
          "mt-4 border-y px-6 py-2 transition-colors",
          premiumFormula ? "border-emerald-300 bg-emerald-50/70" : "border-slate-100 bg-slate-50/40",
        )}
      >
        {premiumServices}
      </div>

      <div className="flex flex-col items-center gap-2.5 p-6">
        <Button
          asChild
          className="h-12 w-full rounded-full bg-darkBlueDK text-base font-semibold text-white hover:bg-pinkDK"
        >
          <Link href="/sign-in">Choisir cette formule</Link>
        </Button>
        <p className="text-center text-xs text-slate-500">{footnote}</p>
      </div>
    </Card>
  );
}

function Service({
  premium = false,
  text,
  subText,
  isLast = false,
}: {
  premium?: boolean;
  text: string;
  subText?: string;
  isLast?: boolean;
}) {
  const [premiumFormula] = useWebsiteStore((state) => [state.premiumFormula]);

  return (
    <div
      className={cn(
        "flex items-start gap-3 py-3.5 transition-opacity",
        !isLast && "border-b border-slate-100",
        premium && !premiumFormula ? "opacity-45" : "opacity-100",
      )}
    >
      {premium ? (
        <Badge className="mt-0.5 shrink-0 rounded-full bg-emerald-600 px-2.5 py-0.5 text-[11px] font-semibold text-white hover:bg-emerald-600">
          Premium
        </Badge>
      ) : (
        <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-50 text-emerald-700">
          <Check className="h-3.5 w-3.5" aria-hidden="true" />
        </span>
      )}

      <div className="min-w-0">
        <p className="text-sm font-medium leading-snug text-darkBlueDK">{text}</p>
        {subText ? <p className="mt-1 text-xs leading-relaxed text-slate-500">{subText}</p> : null}
      </div>
    </div>
  );
}
