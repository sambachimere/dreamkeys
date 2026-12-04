import Image from "next/image";
import { Star } from "lucide-react";

import { Card, CardContent } from "@/components/ui/card";

const REVIEWS = [
  {
    headline: "Un appartement fidèle en tout point à l'annonce.",
    quote:
      "Contrairement aux agences classiques où les photos grand angle masquent souvent les défauts, tout était transparent dès le début : mesures précises, DPE détaillé et signature du bail en ligne en moins de 48\u00A0heures.",
    author: "Justine M.",
    role: "Locataire · Paris 11e",
    avatar: "/images/avatars/avatar-1.webp",
  },
  {
    headline: "Mon T3 lyonnais loué en 9\u00A0jours sans paperasse.",
    quote:
      "J'ai pu comparer des dossiers complets et vérifiés directement depuis mon espace propriétaire. Les loyers sont suivis mois par mois et les interventions techniques sont validées en un clic.",
    author: "Claire M.",
    role: "Propriétaire bailleur · Lyon 4e",
    avatar: "/images/avatars/avatar-2.webp",
  },
  {
    headline: "Une gestion locative claire et sans frais cachés.",
    quote:
      "Pour notre SCI familiale à Nantes et Lille, disposer d'un récapitulatif financier exportable et de quittances automatiques nous fait gagner plusieurs heures chaque mois. L'équipe est toujours réactive.",
    author: "Antoine L.",
    role: "Propriétaire SCI · Nantes & Lille",
    avatar: "/images/avatars/avatar-4.webp",
  },
];

export type CustomerReviewProps = {
  children?: React.ReactNode;
};

export function CustomerReview({}: CustomerReviewProps) {
  return (
    <section className="border-y border-stone-200/70 bg-[#F7F5F2] px-5 py-20 sm:px-6 lg:px-8 lg:py-24">
      <div className="mx-auto max-w-7xl space-y-12">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-pinkDK">Témoignages vérifiés</p>
          <h2 className="mt-2 font-serif text-balance text-3xl font-medium tracking-tight text-darkBlueDK sm:text-4xl">
            Nos clients en parlent mieux que nous.
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-7 md:grid-cols-3">
          {REVIEWS.map((review) => (
            <Card
              key={review.author}
              className="flex h-full flex-col justify-between rounded-2xl border-stone-200/80 bg-white shadow-surface"
            >
              <CardContent className="flex h-full flex-col justify-between gap-6 p-7">
                <div className="space-y-4">
                  <div className="flex items-center gap-1 text-emerald-600" aria-label="Note de 5 sur 5">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-current" aria-hidden="true" />
                    ))}
                  </div>

                  <h3 className="font-serif text-xl font-medium leading-snug text-darkBlueDK">
                    «&nbsp;{review.headline}&nbsp;»
                  </h3>

                  <p className="text-sm leading-relaxed text-slate-600">{review.quote}</p>
                </div>

                <div className="flex items-center gap-3.5 border-t border-stone-100 pt-5">
                  <Image
                    src={review.avatar}
                    alt={review.author}
                    width={40}
                    height={40}
                    className="h-10 w-10 rounded-full object-cover ring-2 ring-[#F7F5F2]"
                  />
                  <div>
                    <p className="text-sm font-semibold text-darkBlueDK">{review.author}</p>
                    <p className="text-xs text-slate-500">{review.role}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
