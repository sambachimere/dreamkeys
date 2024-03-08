import { ListItem } from '@/components/ui/custom/list-item';

export function VerticalTenantBenefitsList() {
  return (
    <div className="">
      <ol className="flex flex-col">
        <ListItem
          num={1}
          title="Choisissez votre futur logement."
          text="Indiquez une localisation, puis parcourez des milliers de logement mises à disposition par les propriétaires."
          liClassnames="sm:h-40"
        />
        <ListItem
          num={2}
          title="Visitez dans les moindre recoins."
          text={`Faites une visite complète grâce à une <span class="text-pinkDK">vidéo guidée par un agent immobilier</span>. Ce n'est pas tout, grâce à la fonction “3D” vous pourrez visiter pièce par pièce dans les moindre recoins votre futur logement.`}
          liClassnames="sm:h-40"
        />
        <ListItem
          num={3}
          title="Déposez votre dossier en ligne."
          text="Une fois que vous avez trouvé ce que vous cherchez, renseignez-vous sur les critères, lisez l'annonce, puis déposez votre dossier en quelques clics."
          liClassnames="sm:h-40"
        />
        <ListItem
          num={4}
          title="Faites vos cartons."
          text={`<p>La confirmation d'un bail prend généralement 48 heures.</p><p>Une fois que le propriétaire a approuvé votre dossier, préparez vous à emménager.</p><p>Si celui-ci ne correspond pas à la visite virtuelle, vous pouvez <span class="text-pinkDK">vous rétracter sans frais</span> lors de ce rendez-vous.</p>`}
          liClassnames="sm:h-fit"
          last
        />
      </ol>
    </div>
  );
}
