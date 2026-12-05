"use client";

import { useState } from "react";
import Image, { StaticImageData } from "next/image";
import { ChevronDown, ChevronUp, ExternalLink } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

import EngieLogo from "@/public/logos/partners/engie-logo.png";
import FreeLogo from "@/public/logos/partners/free-logo.svg";
import IlekLogo from "@/public/logos/partners/ilek-logo.png";
import LukoLogo from "@/public/logos/partners/luko-logo.png";
import NextoriesLogo from "@/public/logos/partners/nextories-logo.png";
import MonPetitPlacementLogo from "@/public/logos/partners/mon-petit-placement-logo.svg";
import ClimbLogo from "@/public/logos/partners/climb-logo.png";
import PapernestLogo from "@/public/logos/partners/papernest-logo.png";
import MBSLogo from "@/public/logos/partners/mbs-logo.svg";
import HBSLogo from "@/public/logos/partners/hbs-logo.jpeg";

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

const TENANT_PARTNERS: PartnerItem[] = [
  {
    id: "partnerLuko",
    name: "Luko",
    logo: LukoLogo,
    sector: "Assurance habitation",
    paragraphs: [
      "DreamKeys s’associe à Luko pour vous offrir votre 1er\u00A0mois d’assurance habitation lors de votre emménagement.",
    ],
    bullets: [
      "Attestation d’assurance immédiate en 2\u00A0minutes",
      "Tarifs jusqu’à 20\u00A0% plus avantageux en moyenne",
      "Indemnisation accélérée en cas de sinistre",
    ],
    moreParagraphs: [
      "Que vous veniez d’emménager ou souhaitiez changer d’assureur, profitez d’un service 100\u00A0% digital et de votre premier mois offert via DreamKeys.",
    ],
    ctaLabel: "1\u00A0mois offert chez Luko",
    ctaUrl: "https://www.luko.eu/fr/",
  },
  {
    id: "partnerPapernest",
    name: "Papernest",
    logo: PapernestLogo,
    sector: "Conciergerie emménagement",
    paragraphs: [
      "Conciergerie administrative 100\u00A0% gratuite qui teste votre éligibilité et s’occupe du transfert de vos contrats d’énergie, internet et courrier.",
    ],
    ctaLabel: "Découvrir Papernest",
    ctaUrl: "https://app.papernest.com/",
  },
  {
    id: "partnerIlek",
    name: "ilek",
    logo: IlekLogo,
    sector: "Électricité verte & biogaz",
    paragraphs: [
      "Emménagez en toute sérénité grâce à ilek\u00A0: électricité renouvelable et gaz vert produits en France, avec un service client français et engagé.",
    ],
    moreParagraphs: [
      "En choisissant ilek, vous connaissez l’origine locale de votre énergie et soutenez directement des producteurs indépendants.",
    ],
    ctaLabel: "20\u00A0€ offerts chez ilek",
    ctaUrl: "https://www.ilek.fr/particuliers/",
  },
  {
    id: "partnerFree",
    name: "Free",
    logo: FreeLogo,
    sector: "Box internet & fibre",
    paragraphs: [
      "Équipez votre nouveau logement en très haut débit fibre et profitez d’avantages tarifaires sur vos forfaits Freebox et mobiles.",
    ],
    moreParagraphs: ["Pourquoi choisir Free pour votre box internet\u00A0:"],
    moreBullets: [
      "93\u00A0% des abonnés recommandent Free",
      "Service abonnés disponible 7\u00A0j/7 de 7\u00A0h à minuit",
      "Plus de 180\u00A0boutiques en France",
    ],
    ctaLabel: "Choisir votre Freebox",
    ctaUrl: "https://www.free.fr/freebox/",
  },
  {
    id: "partnerNextories",
    name: "Nextories",
    logo: NextoriesLogo,
    sector: "Plateforme de déménageurs",
    paragraphs: [
      "Nextories vous accompagne dans votre déménagement du début à la fin grâce à des déménageurs certifiés.",
    ],
    bullets: [
      "100\u00A0% gratuit et sans engagement",
      "Interlocuteur dédié et estimation rigoureuse en visioconférence",
      "Devis comparables et transparents sans mauvaise surprise",
    ],
    ctaLabel: "Déménager avec Nextories",
    ctaUrl: "https://www.nextories.com/",
  },
  {
    id: "partnerEngie",
    name: "Engie",
    logo: EngieLogo,
    sector: "Fournisseur de gaz naturel",
    paragraphs: [
      "Premier fournisseur de gaz naturel en France. Souscrivez votre contrat gaz en 5\u00A0minutes, sans engagement et sans frais d’annulation.",
    ],
    ctaLabel: "Découvrir Engie",
    ctaUrl: "https://particuliers.engie.fr/fournisseur-energie.html",
  },
  {
    id: "partnerMonPetitPlacement",
    name: "Mon Petit Placement",
    logo: MonPetitPlacementLogo,
    sector: "Épargne et investissement",
    paragraphs: [
      "Faites fructifier votre épargne dès 300\u00A0€ en moins de 10\u00A0minutes. Avec DreamKeys, bénéficiez de 30\u00A0% de réduction sur vos commissions (code\u00A0: DreamKeys30).",
    ],
    ctaLabel: "30\u00A0% offerts sur vos commissions",
    ctaUrl: "https://www.monpetitplacement.fr",
  },
  {
    id: "partnerClimb",
    name: "Climb",
    logo: ClimbLogo,
    sector: "Déclaration & fiscalité",
    paragraphs: [
      "Les conseillers Climb vous accompagnent gratuitement pour optimiser votre déclaration de revenus et réduire vos impôts.",
    ],
    ctaLabel: "Découvrir Climb",
    ctaUrl: "https://www.weareclimb.fr/",
  },
  {
    id: "partnerMBS",
    name: "MBS Services & Travaux",
    logo: MBSLogo,
    sector: "Plomberie et dépannage",
    paragraphs: [
      "Entreprise familiale spécialisée en plomberie, recherche de fuite et travaux tout corps d’état pour des interventions rapides et soignées.",
    ],
    ctaLabel: "Découvrir MBS",
    ctaUrl: "https://www.mbs-services.fr/",
  },
  {
    id: "partnerHBS",
    name: "HBS Couverture",
    logo: HBSLogo,
    sector: "Couverture et étanchéité",
    paragraphs: [
      "Artisans couvreurs spécialisés dans la réparation de toitures, zinguerie et étanchéité des terrasses.",
    ],
    ctaLabel: "Contacter HBS",
    ctaUrl: "mailto:partenaires@dreamkeys.fr?subject=Demande%20d%27information%20HBS%20Couverture",
  },
];

export const PartnersPage = () => {
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({});

  function toggleExpanded(id: string) {
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  }

  return (
    <div className="mx-auto max-w-7xl space-y-6 px-4 py-6 text-darkBlueDK sm:px-6 lg:px-8 lg:py-8">
      <div className="space-y-1">
        <h1 className="text-2xl font-semibold tracking-tight text-darkBlueDK sm:text-3xl">Nos partenaires</h1>
        <p className="max-w-2xl text-pretty text-sm text-slate-500">
          DreamKeys fait équipe avec des prestataires sélectionnés pour faciliter votre emménagement et votre quotidien
          dans votre logement.
        </p>
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        {TENANT_PARTNERS.map((partner) => {
          const isOpen = !!expandedIds[partner.id];
          const hasMore = Boolean(partner.moreParagraphs?.length || partner.moreBullets?.length);

          return (
            <Card
              key={partner.id}
              className="flex flex-col justify-between rounded-xl border-slate-200/80 bg-white shadow-surface"
            >
              <CardContent className="flex flex-1 flex-col justify-between gap-5 p-6">
                <div className="space-y-4">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex h-10 items-center">
                      <Image
                        src={partner.logo}
                        alt={partner.name}
                        className="max-h-9 w-auto max-w-[132px] object-contain"
                      />
                    </div>
                    <Badge
                      variant="secondary"
                      className="rounded-md bg-slate-100 text-xs font-medium text-slate-600"
                    >
                      {partner.sector}
                    </Badge>
                  </div>

                  <div className="space-y-2 text-sm leading-relaxed text-slate-600">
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
                    <div className="space-y-2.5 pt-1">
                      {isOpen && (
                        <div className="space-y-2 rounded-lg border border-slate-200/70 bg-slate-50/70 p-3.5 text-sm leading-relaxed text-slate-600">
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
                        className="inline-flex items-center gap-1.5 text-xs font-medium text-darkBlueDK transition-colors hover:text-pinkDK"
                      >
                        {isOpen ? (
                          <ChevronUp className="h-3.5 w-3.5" aria-hidden="true" />
                        ) : (
                          <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
                        )}
                        <span>{isOpen ? "Masquer les détails" : "En savoir plus"}</span>
                      </button>
                    </div>
                  )}
                </div>

                <div className="border-t border-slate-100 pt-4">
                  <Button
                    asChild
                    size="sm"
                    className="h-9 rounded-lg bg-darkBlueDK px-4 text-xs font-medium text-white hover:bg-darkBlueDK/90"
                  >
                    <a
                      href={partner.ctaUrl}
                      target={partner.ctaUrl.startsWith("http") ? "_blank" : undefined}
                      rel={partner.ctaUrl.startsWith("http") ? "noopener noreferrer" : undefined}
                    >
                      <span>{partner.ctaLabel}</span>
                      <ExternalLink className="ml-1.5 h-3.5 w-3.5" aria-hidden="true" />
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
