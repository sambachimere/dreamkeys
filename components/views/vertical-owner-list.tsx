import { ListItem } from "../UI/list-item";

export function VerticalOwnerList() {
  return (
    <div className="max-w-2xl">
      <ol className="">
        <ListItem
          num={1}
          title="Inscrivez votre logement en un clic."
          text="Indiquez une localisation, puis parcourez des milliers de logement mises à disposition par les propriétaires."
          liClassnames="h-40 md:h-56"
        />
        <ListItem
          num={2}
          title={`Vous gagnez de l'argent. <br /> On s'occupe de tout.`}
          text={`Envoyez nous juste les clés. Notre équipe se déplacera pour mettre en valeur votre logement et le louer rapidement. <span class="text-pinkDK">Vous choisissez votre futur locataire.</span>`}
          liClassnames="h-44 md:h-56"
        />
        <ListItem
          num={3}
          title="Faites visiter sans vous déplacer."
          text="Vos futurs locataire pourront visiter votre bien grace à une visite virtuelle réalisé par un agent immobilier. On a pensé à tous les détails."
          liClassnames=" sm:h-fit"
          last
        />
      </ol>
    </div>
  );
}
