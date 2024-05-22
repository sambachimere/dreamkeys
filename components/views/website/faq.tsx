import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

export function Faq() {
  return (
    <Accordion type="single" collapsible defaultValue="faq-1" className="mx-auto w-full max-w-7xl">
      <AccordionItem value="faq-1" className="mr-2 text-blackDK sm:text-lg md:text-2xl">
        <AccordionTrigger className="text-start hover:no-underline">
          Quels sont les honoraires en tant que locataire ?
        </AccordionTrigger>
        <AccordionContent className="text-sm font-light md:text-lg">
          Les frais pour nos locataires sont établis selon un tarif au mètre carré, déterminé en fonction de la zone
          géographique du logement, conformément au décret n°2014-890. Quant à l'état des lieux, il est facturé à 3€
          toutes taxes comprises (TTC) par mètre carré de surface habitable.
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="faq-2" className="mr-2 text-blackDK sm:text-lg md:text-2xl">
        <AccordionTrigger className="text-start hover:no-underline">
          Est-ce qu'il est possible de faire des visites de logements en physique ?
        </AccordionTrigger>
        <AccordionContent className="text-sm font-light md:text-lg">
          La seule possibilité qui s'offre à vous est de découvrir les logements en ligne à travers nos outils de visite
          virtuelle immersive. Un photographe professionnel se rend sur place pour créer la visite virtuelle, capturer
          des images et filmer à la fois l'intérieur de l'appartement et les espaces communs. En parallèle, des mesures,
          notamment d'humidité et de son, sont prises pour fournir toutes les informations nécessaires dans nos annonces
          de location.
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="faq-3" className="mr-2 text-blackDK sm:text-lg md:text-2xl">
        <AccordionTrigger className="text-start hover:no-underline">
          Comment déposer mon dossier pour candidater à un logement ?
        </AccordionTrigger>
        <AccordionContent className="text-sm font-light md:text-lg">
          Pour candidater à nos offres, la première étape est de vous enregistrer sur notre plateforme et de télécharger
          l'ensemble des documents requis pour constituer un dossier complet. La complétude de votre dossier augmente
          significativement vos chances d'obtenir le logement.
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="faq-4" className="mr-2 text-blackDK sm:text-lg md:text-2xl">
        <AccordionTrigger className="text-start hover:no-underline">
          Quels sont les honoraires en tant que propriétaire bailleur ?
        </AccordionTrigger>
        <AccordionContent className="text-sm font-light md:text-lg">
          Les frais de gestion locative s'élèvent à 3,9% du loyer toutes taxes comprises (TTC) pour la gestion standard,
          et à 5,9% du loyer TTC pour la gestion Premium. La tarification pour la mise en location représente 75% du
          montant du loyer TTC. Explorez en détail la grille tarifaire de DreamKeys.
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="faq-5" className="mr-2 border-b-0 text-blackDK sm:text-lg md:text-2xl">
        <AccordionTrigger className="text-start hover:no-underline">
          Pourquoi choisir DreamKeys plutôt qu'une agence traditionnelle en tant que propriétaire ?
        </AccordionTrigger>
        <AccordionContent className="text-sm font-light md:text-lg">
          Nous sommes fièrement la première agence 100% en ligne de France, assurant la location et la gestion à
          distance optimale de votre propriété. Toutes nos actions sont transparentes, offrant une visibilité totale.
          Cela facilite grandement la progression à travers les différentes étapes de la location et/ou de la gestion
          locative.
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  );
}
