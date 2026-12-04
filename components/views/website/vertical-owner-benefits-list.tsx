import { ListItem } from "@/components/ui/custom/list-item";

export function VerticalOwnerBenefitsList() {
  return (
    <ol className="flex flex-col">
      <ListItem
        num={1}
        title="Inscrivez votre logement en quelques minutes."
        text="Renseignez les caractéristiques de votre bien, estimez votre loyer et programmez la prise de vues avec notre équipe locale."
      />
      <ListItem
        num={2}
        title="Vous percevez vos loyers, on s'occupe de tout."
        text={
          <>
            Confiez-nous les clés : notre équipe réalise les photos HD, la visite virtuelle 360° et la multidiffusion.{" "}
            <strong className="font-semibold text-darkBlueDK">Vous gardez le dernier mot sur votre locataire.</strong>
          </>
        }
      />
      <ListItem
        num={3}
        title="Faites visiter sans vous déplacer."
        text="Vos futurs locataires découvrent votre bien grâce à une visite immersive réalisée par un conseiller immobilier. Zéro déplacement inutile, uniquement des dossiers complets et vérifiés."
        last
      />
    </ol>
  );
}
