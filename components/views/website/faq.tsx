import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

const FAQ_ITEMS = [
  {
    id: "faq-1",
    question: "Quels sont les honoraires en tant que locataire ?",
    answer:
      "Les honoraires locataires sont encadrés par la loi ALUR (décret n°\u00A02014-890) selon la zone géographique et la surface habitable du logement. L'état des lieux d'entrée est facturé 3\u00A0€ TTC par m² maximum.",
  },
  {
    id: "faq-2",
    question: "Comment visiter un logement sur DreamKeys ?",
    answer:
      "Chaque annonce présente 5 photos haute définition, des mesures précises (luminosité, isolation acoustique, DPE/GES) et une visite virtuelle 360° interactive pour vous permettre de candidater en toute confiance.",
  },
  {
    id: "faq-3",
    question: "Comment déposer mon dossier pour candidater ?",
    answer:
      "Créez votre compte locataire et renseignez votre dossier une seule fois (pièce d'identité, justificatifs de revenus, garant physique ou Garantme). Vous pourrez ensuite postuler en un clic sur les logements qui vous correspondent.",
  },
  {
    id: "faq-4",
    question: "Quels sont les honoraires pour un propriétaire bailleur ?",
    answer:
      "La gestion locative complète est proposée à 3,9\u00A0% TTC du loyer en formule Standard et 5,9\u00A0% TTC en formule Premium. La mise en location seule est facturée à 75\u00A0% d'un mois de loyer TTC (formule Standard).",
  },
  {
    id: "faq-5",
    question: "Pourquoi choisir DreamKeys plutôt qu'une agence traditionnelle ?",
    answer:
      "DreamKeys réunit l'accompagnement d'une agence agréée et la transparence du numérique : suivi en temps réel des candidatures, des loyers, des quittances et des interventions, avec des tarifs clairs et sans frais cachés.",
  },
];

export function Faq({ defaultOpenId = "faq-1" }: { defaultOpenId?: string }) {
  return (
    <section id="faq" className="border-y border-stone-200/70 bg-[#F7F5F2] px-5 py-20 sm:px-6 lg:px-8 lg:py-24">
      <div className="mx-auto max-w-4xl space-y-10">
        <div className="text-center">
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-pinkDK">Questions fréquentes</p>
          <h2 className="mt-2 font-serif text-balance text-3xl font-medium tracking-tight text-darkBlueDK sm:text-4xl">
            Des questions ? Voici nos réponses.
          </h2>
        </div>

        <Accordion
          type="single"
          collapsible
          defaultValue={defaultOpenId}
          className="w-full divide-y divide-stone-200/80 rounded-2xl border border-stone-200/80 bg-white px-6 shadow-surface sm:px-8"
        >
          {FAQ_ITEMS.map((item) => (
            <AccordionItem key={item.id} value={item.id} className="border-b-0">
              <AccordionTrigger className="py-5 text-left text-base font-semibold text-darkBlueDK hover:text-pinkDK hover:no-underline sm:text-lg">
                {item.question}
              </AccordionTrigger>
              <AccordionContent className="pb-5 text-sm leading-relaxed text-slate-600 sm:text-base">
                {item.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
