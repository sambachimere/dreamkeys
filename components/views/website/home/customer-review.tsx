import { Star } from "lucide-react";

const REVIEWS = [
  {
    headline: "Un appartement fidèle en tout point à l'annonce.",
    quote:
      "Contrairement aux agences classiques où les photos grand angle masquent souvent les défauts, tout était clair dès le début : visite 360°, DPE détaillé et signature du bail en ligne en moins de 48\u00A0heures.",
    author: "Justine M.",
    role: "Locataire, Paris 11e",
  },
  {
    headline: "Mon T3 lyonnais loué en 9\u00A0jours sans paperasse.",
    quote:
      "J'ai pu comparer des dossiers complets et vérifiés directement depuis mon espace propriétaire. Les loyers sont suivis mois par mois et les interventions techniques sont validées en un clic.",
    author: "Claire M.",
    role: "Propriétaire bailleur, Lyon 4e",
  },
  {
    headline: "Une gestion locative claire et sans frais cachés.",
    quote:
      "Pour notre SCI familiale à Nantes et Lille, disposer d'un récapitulatif financier exportable et de quittances automatiques nous fait gagner plusieurs heures chaque mois. L'équipe est toujours réactive.",
    author: "Antoine L.",
    role: "Propriétaire SCI, Nantes & Lille",
  },
];

export type CustomerReviewProps = {
  children?: React.ReactNode;
};

export function CustomerReview({}: CustomerReviewProps) {
  return (
    <section className="border-y border-stone-200/70 bg-[#F7F5F2] px-5 py-20 sm:px-6 lg:px-8 lg:py-24">
      <div className="mx-auto max-w-7xl space-y-12">
        <div className="max-w-2xl">
          <h2 className="font-serif text-balance text-3xl font-medium tracking-tight text-darkBlueDK sm:text-4xl">
            Nos clients en parlent mieux que nous.
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-8 border-t border-stone-200/90 pt-10 md:grid-cols-3 md:gap-10">
          {REVIEWS.map((review) => (
            <article key={review.author} className="flex h-full flex-col justify-between gap-6">
              <div className="space-y-4">
                <div className="flex items-center gap-0.5 text-amber-500" aria-label="Note de 5 sur 5">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                  ))}
                </div>

                <h3 className="font-serif text-xl font-medium leading-snug text-darkBlueDK">
                  «&nbsp;{review.headline}&nbsp;»
                </h3>

                <p className="text-sm leading-relaxed text-slate-600">{review.quote}</p>
              </div>

              <div className="border-t border-stone-200/80 pt-4">
                <p className="text-sm font-semibold text-darkBlueDK">{review.author}</p>
                <p className="text-xs text-slate-500">{review.role}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
