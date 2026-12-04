"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Building2, Check, KeyRound, MapPin, ShieldCheck, Sparkles, Star } from "lucide-react";

import { SavingsSimulation } from "./savings-simulation";
import { GeoSearch } from "@/components/ui/custom/geo-search/geo-search";
import { ProvenSuccess } from "@/components/views/website/proven-success";
import { GuidedTourVideo } from "@/components/ui/custom/website/guided-tour-video";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { VerticalOwnerBenefitsList } from "@/components/views/website/vertical-owner-benefits-list";
import { OwnerApplicationFeatures } from "@/components/views/website/owner-application-features";
import { AuthModal } from "@/components/ui/custom/modals/auth-modal";
import { Faq } from "@/components/views/website/faq";

import { useWebsiteStore } from "@/stores/website-store";
import { useAppartmentsMapStore } from "@/stores/appartements-map-store";

import { Lookup } from "@/types/lib/HERE/lookup";
import { formatCurrency } from "@/lib/formatters";
import { cn } from "@/lib/utils";

const GestionLocativeMap = dynamic(() => import("./gestion-locative-map"), {
  ssr: false,
  loading: () => <Skeleton className="h-full w-full rounded-2xl" />,
});

const ROOM_PRESET_ANNUAL: Record<string, number> = {
  "1": 9600,
  "2": 16800,
  "3": 21600,
  "4": 28800,
};

const LANDLORD_REVIEWS = [
  {
    name: "Béatrice & Marc D.",
    role: "Propriétaires d'un T2 · Paris 11e",
    rating: 5,
    quote:
      "DreamKeys a envoyé un photographe et planifié les diagnostics en quelques jours avant notre départ. Le logement a été loué en 11\u00A0jours à un locataire au dossier solide. Équipe réactive et suivi irréprochable.",
  },
  {
    name: "Antoine L.",
    role: "Gérant de SCI · Lyon, Nantes & Lille",
    rating: 5,
    quote:
      "Je pilote désormais tout notre patrimoine depuis un seul tableau de bord : loyers reversés à J+5, quittances générées automatiquement et suivi des interventions transparent. Le tarif à 3,9\u00A0% TTC est imbattable.",
  },
  {
    name: "Céline M.",
    role: "Propriétaire d'un T3 · Nice",
    rating: 5,
    quote:
      "Plus besoin de me déplacer pour les visites : les dossiers pré-vérifiés m'ont permis de comparer trois candidatures solides en ligne avant de signer le bail électroniquement.",
  },
];

export function GestionLocativePage() {
  const searchParams = useSearchParams();
  const initialLocation = searchParams?.get("location") || "";
  const initialRooms = searchParams?.get("rooms") || "";

  const [showModalSignInAccess, setShowModalSignInAcces] = useState(false);
  const [setLookupPosition] = useAppartmentsMapStore((state) => [state.setLookupPosition]);
  const [premiumFormula, togglePremiumFormula] = useWebsiteStore((state) => [
    state.premiumFormula,
    state.togglePremiumFormula,
  ]);
  const [annualRevenue, setAnnualRevenue] = useState(ROOM_PRESET_ANNUAL[initialRooms] || 14400);

  useEffect(() => {
    if (initialRooms && ROOM_PRESET_ANNUAL[initialRooms]) {
      setAnnualRevenue(ROOM_PRESET_ANNUAL[initialRooms]);
    }
  }, [initialRooms]);

  const monthlyEstimate = Math.round(annualRevenue / 12);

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
      <section className="border-b border-stone-200/80 bg-[#F7F5F2]">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 py-14 sm:px-6 lg:grid-cols-2 lg:gap-14 lg:px-8 lg:py-20">
          <div className="space-y-6">
            <div className="space-y-3 text-center lg:text-left">
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-pinkDK">
                Gestion locative 100&nbsp;% digitale
              </p>
              <h1 className="font-serif text-balance text-3xl font-medium tracking-tight text-darkBlueDK sm:text-4xl xl:text-[3rem] xl:leading-[1.1]">
                Confiez votre logement à DreamKeys et optimisez vos revenus.
              </h1>
            </div>

            <Card className="rounded-2xl border-stone-200/90 bg-white p-6 shadow-surface sm:p-7">
              <div className="space-y-5">
                <div className="text-center">
                  <p className="text-xs font-medium uppercase tracking-wider text-slate-500">
                    Revenus locatifs annuels estimés
                  </p>
                  <p className="mt-2 font-serif text-4xl font-medium tracking-tight tabular-nums text-darkBlueDK sm:text-5xl">
                    {formatCurrency(annualRevenue)}
                  </p>
                  <p className="mt-1.5 text-sm text-slate-600 tabular-nums">
                    soit environ{" "}
                    <span className="font-semibold text-darkBlueDK">{formatCurrency(monthlyEstimate)} / mois</span>
                  </p>
                </div>

                <Slider
                  aria-label="Revenus annuels estimés"
                  value={[annualRevenue]}
                  min={4800}
                  max={60000}
                  step={600}
                  onValueChange={handleSliderChange}
                />

                <div className="flex justify-between text-[11px] font-medium tabular-nums text-slate-400">
                  <span>4&nbsp;800&nbsp;€ / an</span>
                  <span>60&nbsp;000&nbsp;€ / an</span>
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
                      defaultValue={initialLocation}
                      onLookupResult={handleLookupResult}
                      className="h-12 w-full"
                      inputClassName="h-12 rounded-xl border-stone-200 bg-[#F7F5F2]/70 pl-10 text-base md:text-sm text-darkBlueDK placeholder:text-slate-400 focus:bg-white"
                      placeholder="Localisez votre bien (Paris, Lyon, Bordeaux, Lille…)"
                    />
                  </div>

                  <Button
                    asChild
                    className="h-12 w-full rounded-full bg-darkBlueDK text-sm font-semibold text-white shadow-sm transition-colors hover:bg-pinkDK sm:text-base"
                  >
                    <Link href="/sign-in" className="inline-flex items-center justify-center gap-2">
                      <span>Estimer et mettre mon bien en ligne</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </Button>

                  <div className="text-center">
                    <Link
                      href="#simulation"
                      className="text-xs font-semibold text-slate-500 underline decoration-stone-300 underline-offset-4 transition-colors hover:text-darkBlueDK"
                    >
                      Comparer mes économies face à une agence traditionnelle
                    </Link>
                  </div>
                </div>
              </div>
            </Card>
          </div>

          <div className="relative z-10 h-[380px] w-full overflow-hidden rounded-2xl border border-stone-200/90 bg-[#EFECE7] shadow-surface sm:h-[460px] lg:h-[520px]">
            <GestionLocativeMap />
          </div>
        </div>
      </section>

      {/* Process — borderless phone without outer card */}
      <section className="bg-white px-5 py-20 sm:px-6 lg:px-8 lg:py-24">
        <div className="mx-auto max-w-7xl space-y-14">
          <div className="mx-auto max-w-3xl space-y-3 text-center">
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-pinkDK">
              Mise en location express
            </p>
            <h2 className="font-serif text-balance text-3xl font-medium tracking-tight text-darkBlueDK sm:text-4xl">
              Nous vous trouvons un locataire en 15&nbsp;jours. <span className="text-pinkDK">Promis.</span>
            </h2>
            <p className="text-pretty text-sm text-slate-600 sm:text-base">
              Zéro visite chronophage, dossiers vérifiés et signature 100&nbsp;% électronique.
            </p>
          </div>

          <div className="mx-auto grid max-w-5xl items-center gap-12 lg:grid-cols-12">
            <div className="flex flex-col items-center space-y-5 text-center lg:col-span-5">
              <GuidedTourVideo surface="light" />
              <Link
                href="/appartements/t2-haussmannien-lumineux-oberkampf-paris-11"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-darkBlueDK underline decoration-stone-300 underline-offset-4 transition-colors hover:text-pinkDK hover:decoration-pinkDK"
              >
                <span>Voir un exemple d&apos;annonce vérifiée</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
            <div className="lg:col-span-7">
              <VerticalOwnerBenefitsList />
            </div>
          </div>
        </div>
      </section>

      {/* Savings Simulation — flattened, no outer nested card */}
      <section id="simulation" className="border-y border-stone-200/70 bg-[#F7F5F2] px-5 py-20 sm:px-6 lg:px-8 lg:py-24">
        <SavingsSimulation />
      </section>

      {/* Pricing Formulas */}
      <section id="offres" className="bg-white px-5 py-20 sm:px-6 lg:px-8 lg:py-24">
        <div className="mx-auto max-w-7xl space-y-12">
          <div className="text-center">
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-pinkDK">Tarifs transparents</p>
            <h2 className="mt-2 font-serif text-balance text-3xl font-medium tracking-tight text-darkBlueDK sm:text-4xl">
              Choisissez la formule qui vous convient.
            </h2>
          </div>

          <div className="flex justify-center">
            <div
              role="group"
              aria-label="Niveau de formule"
              className="inline-flex rounded-full border border-stone-200 bg-[#F7F5F2] p-1"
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
                  premiumFormula ? "bg-emerald-700 text-white shadow-sm" : "text-slate-600 hover:text-darkBlueDK",
                )}
              >
                Premium
              </button>
            </div>
          </div>

          <div className="grid items-stretch gap-8 lg:grid-cols-2">
            <Formula
              icon={KeyRound}
              title="Mise en location"
              standardPercent="75"
              premiumPercent="100"
              pricingUnit="d'un mois de loyer HC"
              footnote="Facturé uniquement au succès, à la signature du bail"
              services={
                <>
                  <Service text="Reportage photo HD détaillé avec visite virtuelle 360°" />
                  <Service text="Sélection rigoureuse du locataire et validation du dossier par un conseiller dédié" />
                  <Service text="Rédaction du bail conforme loi ALUR et réalisation des états des lieux" isLast />
                </>
              }
              premiumServices={
                <>
                  <Service text="Récupération de vos clés où vous le souhaitez" premium />
                  <Service text="Coordination des travaux et de l'ameublement pré-location" premium />
                  <Service
                    text="Mise en avant sponsorisée sur les portails majeurs pour multiplier les dossiers"
                    premium
                    isLast
                  />
                </>
              }
            />

            <Formula
              icon={Building2}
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
                    subText="Quittances, avis d'échéance, régularisation des charges et aide fiscale."
                  />
                  <Service text="Gestion quotidienne de la relation locataire et suivi des interventions" isLast />
                </>
              }
              premiumServices={
                <>
                  <Service text="Règlement de vos charges de copropriété" premium />
                  <Service text={"Relocation offerte si votre locataire reste moins de 6\u00A0mois"} premium />
                  <Service text="Gestion intégrale du contentieux en cas d'impayé" premium isLast />
                </>
              }
            />
          </div>
        </div>
      </section>

      {/* Authentic French Landlord Reviews */}
      <section className="border-y border-stone-200/70 bg-[#F7F5F2] px-5 py-20 sm:px-6 lg:px-8 lg:py-24">
        <div className="mx-auto max-w-7xl space-y-12">
          <div className="mx-auto max-w-2xl space-y-2 text-center">
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-pinkDK">Retours propriétaires</p>
            <h2 className="font-serif text-balance text-3xl font-medium tracking-tight text-darkBlueDK sm:text-4xl">
              Nos clients en parlent mieux que nous.
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-7 md:grid-cols-3">
            {LANDLORD_REVIEWS.map((review) => (
              <Card
                key={review.name}
                className="flex h-full flex-col justify-between rounded-2xl border-stone-200/80 bg-white shadow-surface"
              >
                <CardContent className="flex h-full flex-col justify-between gap-6 p-7">
                  <div className="space-y-4">
                    <div className="flex items-center gap-0.5 text-amber-500" aria-label={`Note de ${review.rating} sur 5`}>
                      {Array.from({ length: review.rating }).map((_, idx) => (
                        <Star key={idx} className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                      ))}
                    </div>
                    <p className="text-sm leading-relaxed text-slate-600">«&nbsp;{review.quote}&nbsp;»</p>
                  </div>
                  <div className="border-t border-stone-100 pt-4">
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
      <section className="bg-white px-5 py-20 sm:px-6 lg:px-8 lg:py-24">
        <div className="mx-auto max-w-7xl space-y-12">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-pinkDK">Espace propriétaire</p>
            <h2 className="mt-2 font-serif text-balance text-3xl font-medium tracking-tight text-darkBlueDK sm:text-4xl">
              Découvrez une nouvelle façon de piloter votre appartement.
            </h2>
          </div>

          <OwnerApplicationFeatures />

          <div className="flex justify-center pt-4">
            <Button
              asChild
              variant="outline"
              className="h-12 rounded-full border-stone-300 px-7 text-sm font-semibold text-darkBlueDK shadow-surface hover:border-darkBlueDK hover:bg-darkBlueDK hover:text-white sm:text-base"
            >
              <Link href="/sign-in" className="inline-flex items-center gap-2">
                <span>Tester l&apos;espace propriétaire en 1 clic</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* GLI Insurance Highlight — urban architectural interior */}
      <section className="bg-white px-5 pb-20 sm:px-6 lg:px-8 lg:pb-24">
        <div className="mx-auto grid max-w-7xl items-center gap-10 overflow-hidden rounded-3xl bg-darkBlueDK p-8 text-white shadow-elevated lg:grid-cols-2 lg:gap-14 lg:p-14">
          <div className="space-y-6">
            <Badge className="rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-emerald-300 hover:bg-white/10">
              <ShieldCheck className="mr-1.5 h-3.5 w-3.5" aria-hidden="true" />
              Garantie Loyers Impayés (GLI)
            </Badge>
            <h2 className="font-serif text-balance text-3xl font-medium tracking-tight sm:text-4xl">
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

          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-white/10">
            <Image
              src="/images/gli-urban-apartment.jpg"
              alt="Intérieur résidentiel français protégé par la garantie loyers impayés DreamKeys"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      <Faq defaultOpenId="faq-4" />
      <ProvenSuccess ctaHref="/sign-in" ctaLabel="Tester l'espace propriétaire en 1 clic" />
      <AuthModal openModal={showModalSignInAccess} setOpenModal={setShowModalSignInAcces} noRedirection />
    </div>
  );
}

function Formula({
  icon: Icon,
  title,
  standardPercent,
  premiumPercent,
  pricingUnit,
  footnote,
  services,
  premiumServices,
}: {
  icon: typeof KeyRound;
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
    <Card className="flex h-full flex-col overflow-hidden rounded-3xl border-stone-200/90 bg-white shadow-surface">
      <div className="flex flex-col items-center gap-3 px-7 pt-8 text-center">
        <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#F7F5F2] text-darkBlueDK">
          <Icon className="h-5 w-5" aria-hidden="true" />
        </span>
        <h3 className="font-serif text-2xl font-medium tracking-tight text-darkBlueDK">{title}</h3>
      </div>

      <div className="px-7 py-7">
        <div className="grid grid-cols-2 divide-x divide-stone-200 rounded-2xl border border-stone-200/70 bg-[#F7F5F2]/80 p-4">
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
                premiumFormula ? "bg-emerald-700 text-white" : "text-slate-500",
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

      <div className="flex-1 px-7 lg:min-h-[210px]">{services}</div>

      <div
        className={cn(
          "mt-5 border-y px-7 py-5 transition-colors",
          premiumFormula ? "border-emerald-200 bg-emerald-50/60" : "border-stone-100 bg-[#F7F5F2]/50",
        )}
      >
        <p
          className={cn(
            "mb-2 inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.14em]",
            premiumFormula ? "text-emerald-800" : "text-slate-400",
          )}
        >
          <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Options incluses en formule Premium</span>
        </p>
        {premiumServices}
      </div>

      <div className="flex flex-col items-center gap-2.5 p-7">
        <Button
          asChild
          className="h-12 w-full rounded-full bg-darkBlueDK text-sm font-semibold text-white transition-colors hover:bg-pinkDK sm:text-base"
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
        "flex items-start gap-3 py-3 transition-opacity",
        !isLast && "border-b border-stone-200/60",
        premium && !premiumFormula ? "opacity-45" : "opacity-100",
      )}
    >
      <span
        className={cn(
          "mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full",
          premium ? "bg-emerald-100 text-emerald-700" : "bg-[#F7F5F2] text-darkBlueDK",
        )}
      >
        <Check className="h-3.5 w-3.5" aria-hidden="true" />
      </span>

      <div className="min-w-0">
        <p className="text-sm font-medium leading-snug text-darkBlueDK">{text}</p>
        {subText ? <p className="mt-1 text-xs leading-relaxed text-slate-500">{subText}</p> : null}
      </div>
    </div>
  );
}
