"use client";

import { useState } from "react";
import Image, { StaticImageData } from "next/image";
import { ChevronDown, ChevronUp, ExternalLink } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

import MBSLogo from "@/public/logos/partners/mbs-logo.svg";
import HBSLogo from "@/public/logos/partners/hbs-logo.jpeg";
import EngieLogo from "@/public/logos/partners/engie-logo.png";
import FreeLogo from "@/public/logos/partners/free-logo.svg";
import IlekLogo from "@/public/logos/partners/ilek-logo.png";
import LukoLogo from "@/public/logos/partners/luko-logo.png";
import NextoriesLogo from "@/public/logos/partners/nextories-logo.png";
import MonPetitPlacementLogo from "@/public/logos/partners/mon-petit-placement-logo.svg";
import ClimbLogo from "@/public/logos/partners/climb-logo.png";
import PapernestLogo from "@/public/logos/partners/papernest-logo.png";

type PartnerItem = {
  id: string;
  name: string;
  logo: StaticImageData | string;
  sector: string;
  paragraphs: string[];
  bullets?: string[];
  moreParagraphs?: string[];
  moreBullets?: string[];
  ctaLabel: string;
  ctaUrl: string;
};

const PARTNERS: PartnerItem[] = [
  {
    id: "partnerMBS",
    name: "MBS Services & Travaux",
    logo: MBSLogo,
    sector: "Plomberie et travaux tout corps d’état",
    paragraphs: [
      "Entreprise familiale expérimentée spécialisée dans la recherche de fuite, le dégorgement, la plomberie et les travaux tout corps d’état.",
      "Faire appel à MBS Services & Travaux, c’est choisir la réactivité, la qualité d’exécution et la sérénité pour vos interventions.",
    ],
    ctaLabel: "Découvrir MBS",
    ctaUrl: "https://www.mbs-services.fr/",
  },
  {
    id: "partnerHBS",
    name: "HBS Couverture",
    logo: HBSLogo,
    sector: "Couverture, zinguerie et étanchéité",
    paragraphs: [
      "Artisans couvreurs spécialisés dans l’entretien, la réparation et la rénovation de toitures, charpentes, gouttières et terrasses.",
      "HBS intervient rapidement en cas d’infiltration ou pour vos travaux préventifs d’étanchéité et d’isolation.",
    ],
    ctaLabel: "Demander un devis toiture",
    ctaUrl: "mailto:partenaires@dreamkeys.fr?subject=Demande%20de%20devis%20HBS%20Couverture",
  },
  {
    id: "partnerEngie",
    name: "Engie",
    logo: EngieLogo,
    sector: "Fournisseur de gaz naturel",
    paragraphs: [
      "Premier fournisseur de gaz naturel en France. Engie vous permet de souscrire votre contrat en 5\u00A0minutes, sans engagement et sans frais d’annulation.",
    ],
    ctaLabel: "Découvrir Engie",
    ctaUrl: "https://particuliers.engie.fr/fournisseur-energie.html",
  },
  {
    id: "partnerFree",
    name: "Free",
    logo: FreeLogo,
    sector: "Box internet & fibre",
    paragraphs: [
      "Choisissez Free pour équiper votre logement en très haut débit fibre et bénéficiez d’avantages sur vos forfaits Freebox et mobiles.",
    ],
    moreParagraphs: ["Pourquoi choisir Free pour votre connexion internet\u00A0:"],
    moreBullets: [
      "93\u00A0% des abonnés recommandent Free",
      "Service abonnés disponible 7\u00A0j/7 de 7\u00A0h à minuit",
      "Plus de 180\u00A0boutiques en France",
      "Débit fibre parmi les plus rapides du marché",
    ],
    ctaLabel: "Choisir une Freebox",
    ctaUrl: "https://www.free.fr/freebox/",
  },
  {
    id: "partnerIlek",
    name: "ilek",
    logo: IlekLogo,
    sector: "Électricité verte & biogaz",
    paragraphs: [
      "Fournisseur français d’électricité renouvelable et de gaz vert en circuit court, à des tarifs compétitifs et avec un service client basé en France.",
    ],
    moreParagraphs: [
      "En choisissant ilek, vous connaissez l’origine locale de votre énergie et soutenez directement des producteurs indépendants en France.",
    ],
    ctaLabel: "20\u00A0€ offerts chez ilek",
    ctaUrl: "https://www.ilek.fr/particuliers/",
  },
  {
    id: "partnerLuko",
    name: "Luko",
    logo: LukoLogo,
    sector: "Assurance habitation",
    paragraphs: [
      "DreamKeys s’associe à Luko pour vous offrir le 1er\u00A0mois sur votre assurance habitation ou propriétaire non occupant (PNO).",
    ],
    bullets: [
      "Souscription 100\u00A0% digitale en 2\u00A0minutes",
      "Tarifs jusqu’à 20\u00A0% plus avantageux en moyenne",
      "Indemnisation accélérée en cas de sinistre",
    ],
    moreParagraphs: [
      "Que vous assuriez un bien nouvellement mis en location ou que vous changiez d’assureur, le premier mois est offert via votre espace DreamKeys.",
    ],
    ctaLabel: "1\u00A0mois offert chez Luko",
    ctaUrl: "https://www.luko.eu/fr/",
  },
  {
    id: "partnerNextories",
    name: "Nextories",
    logo: NextoriesLogo,
    sector: "Plateforme de déménageurs",
    paragraphs: [
      "Nextories accompagne vos déménagements de bout en bout avec un réseau de professionnels certifiés.",
    ],
    bullets: [
      "100\u00A0% gratuit et sans engagement",
      "Interlocuteur dédié et estimation précise en visioconférence",
      "Comparatif transparent des meilleures offres certifiées",
    ],
    moreParagraphs: ["Les étapes de votre accompagnement Nextories\u00A0:"],
    moreBullets: [
      "Évaluation du besoin\u00A0: un conseiller dédié réalise l’inventaire avec vous.",
      "Sélection des meilleures offres\u00A0: mise en concurrence de déménageurs professionnels certifiés.",
      "Choix en toute transparence sur la base de devis comparables et détaillés.",
    ],
    ctaLabel: "Déménager avec Nextories",
    ctaUrl: "https://www.nextories.com/",
  },
  {
    id: "partnerMonPetitPlacement",
    name: "Mon Petit Placement",
    logo: MonPetitPlacementLogo,
    sector: "Épargne et investissement",
    paragraphs: [
      "Donnez un nouvel élan à votre épargne avec Mon Petit Placement. Grâce à DreamKeys, bénéficiez de 30\u00A0% de réduction sur les commissions (code\u00A0: DreamKeys30).",
      "Accessible dès 300\u00A0€ en moins de 10\u00A0minutes avec un accompagnement personnalisé.",
    ],
    moreParagraphs: [
      "Une équipe de conseillers construit une allocation sur mesure adaptée à votre profil et disponible 7\u00A0j/7.",
      "Portefeuilles thématiques responsables\u00A0: climat, solidarité, santé, technologie ou immobilier.",
    ],
    ctaLabel: "30\u00A0% offerts sur vos commissions",
    ctaUrl: "https://www.monpetitplacement.fr",
  },
  {
    id: "partnerClimb",
    name: "Climb",
    logo: ClimbLogo,
    sector: "Optimisation fiscale",
    paragraphs: [
      "Les conseillers Climb vous accompagnent dans l’optimisation de votre fiscalité immobilière et la déclaration de vos revenus fonciers ou LMNP.",
      "Plus de 800\u00A0000 utilisateurs accompagnés avec une note moyenne de 4,9/5.",
    ],
    ctaLabel: "Découvrir Climb",
    ctaUrl: "https://www.weareclimb.fr/",
  },
  {
    id: "partnerPapernest",
    name: "Papernest",
    logo: PapernestLogo,
    sector: "Conciergerie contrats & abonnements",
    paragraphs: [
      "Conciergerie administrative gratuite qui compare, souscrit et résilie vos contrats d’énergie, box internet et assurance en un seul appel.",
    ],
    ctaLabel: "Découvrir Papernest",
    ctaUrl: "https://app.papernest.com/",
  },
];

export const OwnerPartnersPage = () => {
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({});

  function toggleExpanded(id: string) {
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  }

  return (
    <div className="mx-auto max-w-6xl space-y-8 p-4 sm:p-6">
      <div className="space-y-2">
        <h1 className="font-serif text-3xl font-medium tracking-tight text-darkBlueDK sm:text-4xl">
          Nos partenaires
        </h1>
        <p className="max-w-2xl text-pretty text-sm text-slate-600 sm:text-base">
          DreamKeys sélectionne des partenaires de confiance pour l’entretien, l’assurance, la fiscalité et
          l’optimisation de votre patrimoine immobilier.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {PARTNERS.map((partner) => {
          const isOpen = !!expandedIds[partner.id];
          const hasMore = Boolean(partner.moreParagraphs?.length || partner.moreBullets?.length);

          return (
            <Card
              key={partner.id}
              className="flex flex-col justify-between border-slate-200/80 bg-white shadow-surface"
            >
              <CardContent className="flex flex-1 flex-col justify-between gap-6 p-6 sm:p-7">
                <div className="space-y-4">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex h-12 items-center">
                      <Image
                        src={partner.logo}
                        alt={partner.name}
                        className="max-h-11 w-auto max-w-[140px] object-contain"
                      />
                    </div>
                    <Badge
                      variant="secondary"
                      className="rounded-full bg-slate-100 text-xs font-medium text-slate-700"
                    >
                      {partner.sector}
                    </Badge>
                  </div>

                  <div className="space-y-2.5 text-sm leading-relaxed text-slate-600">
                    {partner.paragraphs.map((text, idx) => (
                      <p key={idx}>{text}</p>
                    ))}
                    {partner.bullets && (
                      <ul className="list-disc space-y-1 pl-5 text-slate-600">
                        {partner.bullets.map((bullet, idx) => (
                          <li key={idx}>{bullet}</li>
                        ))}
                      </ul>
                    )}
                  </div>

                  {hasMore && (
                    <div className="space-y-3 pt-1">
                      {isOpen && (
                        <div className="space-y-2 rounded-xl border border-slate-100 bg-slate-50/70 p-4 text-sm leading-relaxed text-slate-600">
                          {partner.moreParagraphs?.map((text, idx) => (
                            <p key={idx}>{text}</p>
                          ))}
                          {partner.moreBullets && (
                            <ul className="list-disc space-y-1 pl-5">
                              {partner.moreBullets.map((bullet, idx) => (
                                <li key={idx}>{bullet}</li>
                              ))}
                            </ul>
                          )}
                        </div>
                      )}
                      <button
                        type="button"
                        onClick={() => toggleExpanded(partner.id)}
                        className="inline-flex items-center gap-1.5 text-sm font-medium text-darkBlueDK transition-colors hover:text-pinkDK"
                      >
                        {isOpen ? (
                          <ChevronUp className="h-4 w-4" aria-hidden="true" />
                        ) : (
                          <ChevronDown className="h-4 w-4" aria-hidden="true" />
                        )}
                        <span>{isOpen ? "Masquer les détails" : "En savoir plus"}</span>
                      </button>
                    </div>
                  )}
                </div>

                <div className="pt-2">
                  <Button
                    asChild
                    className="rounded-full bg-darkBlueDK px-5 text-sm font-semibold text-white hover:bg-pinkDK"
                  >
                    <a
                      href={partner.ctaUrl}
                      target={partner.ctaUrl.startsWith("http") ? "_blank" : undefined}
                      rel={partner.ctaUrl.startsWith("http") ? "noopener noreferrer" : undefined}
                    >
                      <span>{partner.ctaLabel}</span>
                      <ExternalLink className="ml-2 h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </Button>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
};
