import Image from "next/image";
import { Star } from "lucide-react";

import TenantTestimonial from "@/public/images/tenant-testimonial.png";
import { Card, CardContent } from "@/components/ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselPrevious,
  CarouselNext,
} from "@/components/ui/carousel";

const REVIEWS = [
  {
    headline: "Un appartement fidèle en tout point à l'annonce.",
    quote:
      "Contrairement aux agences classiques où les photos grand angle masquent souvent les défauts, tout était transparent dès le début : mesures précises, DPE détaillé et signature du bail en ligne en moins de 48 heures.",
    author: "Justine M.",
    role: "Locataire — Paris 11e",
    avatar: "/images/avatars/avatar-1.webp",
  },
  {
    headline: "Mon T3 lyonnais loué en 9 jours sans aucune paperasse.",
    quote:
      "J'ai pu comparer des dossiers complets et vérifiés directement depuis mon espace propriétaire. Les loyers sont suivis mois par mois et les rares interventions techniques sont gérées avec des devis validés en un clic.",
    author: "Claire M.",
    role: "Propriétaire bailleur — Lyon 4e",
    avatar: "/images/avatars/avatar-2.webp",
  },
  {
    headline: "Une recherche fluide à distance pour notre mutation à Bordeaux.",
    quote:
      "Nous avons constitué notre dossier couple avec garant en dix minutes et suivi l'avancement de notre candidature en temps réel. L'état des lieux d'entrée numérique a été d'une simplicité exemplaire.",
    author: "Lucas & Camille B.",
    role: "Locataires — Bordeaux Chartrons",
    avatar: "/images/avatars/avatar-3.webp",
  },
  {
    headline: "Une gestion locative claire et sans frais cachés.",
    quote:
      "Pour notre SCI familiale à Nantes, disposer d'un récapitulatif financier exportable et de quittances automatiques nous fait gagner plusieurs heures chaque mois. L'équipe est toujours réactive.",
    author: "Antoine L.",
    role: "Propriétaire SCI — Nantes",
    avatar: "/images/avatars/avatar-4.webp",
  },
];

export type CustomerReviewProps = {
  children?: React.ReactNode;
};

export function CustomerReview({}: CustomerReviewProps) {
  return (
    <section className="bg-white px-5 py-16 md:py-24">
      <div className="mx-auto max-w-6xl">
        <div className="mb-10 text-center">
          <p className="text-sm font-semibold uppercase tracking-wider text-pinkDK">Témoignages vérifiés</p>
          <h2 className="mt-1 text-2xl font-bold tracking-tight text-darkBlueDK sm:text-3xl md:text-4xl">
            Nos clients en parlent mieux que nous
          </h2>
        </div>

        <Carousel className="mx-auto w-full max-w-5xl" opts={{ loop: true }}>
          <CarouselContent>
            {REVIEWS.map((review) => (
              <CarouselItem key={review.author}>
                <Card className="overflow-hidden rounded-3xl border-slate-200/80 bg-[#FAF9F7] shadow-sm">
                  <CardContent className="grid items-center gap-8 p-6 sm:p-10 lg:grid-cols-5">
                    <div className="space-y-5 lg:col-span-3">
                      <div className="flex items-center gap-1 text-amber-400" aria-label="Note de 5 sur 5">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <Star key={i} className="h-4 w-4 fill-current" />
                        ))}
                      </div>

                      <h3 className="text-xl font-bold leading-snug text-darkBlueDK sm:text-2xl">
                        « {review.headline} »
                      </h3>

                      <p className="text-sm leading-relaxed text-slate-600 sm:text-base">{review.quote}</p>

                      <div className="flex items-center gap-3.5 pt-2">
                        <Image
                          src={review.avatar}
                          alt={review.author}
                          width={44}
                          height={44}
                          className="h-11 w-11 rounded-full object-cover ring-2 ring-white"
                        />
                        <div>
                          <p className="text-sm font-bold text-darkBlueDK">{review.author}</p>
                          <p className="text-xs text-slate-500">{review.role}</p>
                        </div>
                      </div>
                    </div>

                    <div className="hidden lg:col-span-2 lg:block">
                      <Image
                        src={TenantTestimonial}
                        alt={`Témoignage client ${review.author}`}
                        className="mx-auto h-64 w-full rounded-2xl object-cover"
                      />
                    </div>
                  </CardContent>
                </Card>
              </CarouselItem>
            ))}
          </CarouselContent>
          <div className="mt-6 flex items-center justify-center gap-3">
            <CarouselPrevious className="static translate-y-0 border-slate-300 bg-white text-darkBlueDK hover:bg-slate-100" />
            <CarouselNext className="static translate-y-0 border-slate-300 bg-white text-darkBlueDK hover:bg-slate-100" />
          </div>
        </Carousel>
      </div>
    </section>
  );
}
