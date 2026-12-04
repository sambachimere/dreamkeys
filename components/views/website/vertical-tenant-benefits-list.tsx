import { ListItem } from '@/components/ui/custom/list-item';

export function VerticalTenantBenefitsList() {
  return (
    <div className="">
      <ol className="flex flex-col">
        <ListItem
          num={1}
          title="Choisissez votre futur logement."
          text="Indiquez une localisation, puis parcourez nos logements vérifiés partout en France."
          liClassnames="sm:h-40"
        />
        <ListItem
          num={2}
          title="Visitez dans les moindres recoins."
          text={`Faites une visite complète grâce à une <span class="text-pinkDK">vidéo guidée par un conseiller immobilier</span>. Avec la visite 3D, parcourez chaque pièce dans les moindres recoins depuis chez vous.`}
          liClassnames="sm:h-40"
        />
        <ListItem
          num={3}
          title="Déposez votre dossier en ligne."
          text="Une fois le logement idéal sélectionné, consultez les critères de l'annonce puis déposez votre dossier complet en quelques clics."
          liClassnames="sm:h-40"
        />
        <ListItem
          num={4}
          title="Faites vos cartons."
          text={`<p>La réponse sur votre dossier intervient généralement sous 48\u00A0heures.</p><p>Une fois votre candidature approuvée par le propriétaire, signez votre bail en ligne et préparez votre emménagement.</p><p>Si le bien ne correspond pas à la visite virtuelle, vous pouvez <span class="text-pinkDK">vous rétracter sans frais</span> lors de l'état des lieux d'entrée.</p>`}
          liClassnames="sm:h-fit"
          last
        />
      </ol>
    </div>
  );
}
