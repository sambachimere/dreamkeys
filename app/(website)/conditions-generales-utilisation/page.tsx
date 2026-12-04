import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Mentions légales & CGU | DreamKeys",
  description: "Mentions légales, agréments immobiliers et conditions générales d'utilisation de la plateforme DreamKeys.",
};

export default function Page() {
  return (
    <div className="bg-white pb-20">
      <header className="border-b border-stone-200/80 bg-[#F7F5F2] px-5 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="mx-auto max-w-4xl text-center">
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-pinkDK">Informations légales</p>
          <h1 className="mt-3 font-serif text-balance text-3xl font-medium tracking-tight text-darkBlueDK sm:text-5xl">
            Mentions légales &amp; conditions générales d&apos;utilisation
          </h1>
          <p className="mt-3 text-sm text-slate-500">Dernière mise à jour : mars 2026</p>
        </div>
      </header>

      <div className="mx-auto mt-14 max-w-4xl space-y-12 px-5 text-sm leading-relaxed text-slate-600 sm:px-6 sm:text-base">
        <section className="space-y-4">
          <h2 className="font-serif text-2xl font-medium tracking-tight text-darkBlueDK sm:text-3xl">
            1. Mentions légales de l&apos;éditeur
          </h2>
          <p>
            La plateforme <strong className="font-semibold text-darkBlueDK">DreamKeys</strong> est éditée par{" "}
            <strong className="font-semibold text-darkBlueDK">DreamKeys SAS</strong>, société par actions simplifiée au
            capital social de 50&nbsp;000&nbsp;€, immatriculée au Registre du Commerce et des Sociétés de Paris sous le
            numéro 914&nbsp;582&nbsp;595, dont le siège social est situé au 24 rue du Faubourg Saint-Antoine, 75012
            Paris, France.
          </p>
          <p>
            DreamKeys SAS est titulaire de la carte professionnelle «&nbsp;Transaction sur immeubles et fonds de
            commerce&nbsp;» et «&nbsp;Gestion immobilière&nbsp;» n°&nbsp;CPI&nbsp;7501&nbsp;2024&nbsp;000&nbsp;048&nbsp;219
            délivrée par la Chambre de Commerce et d&apos;Industrie de Paris Île-de-France. Ses garanties financières
            (120&nbsp;000&nbsp;€ en transaction et 2&nbsp;060&nbsp;000&nbsp;€ en gestion immobilière) sont assurées par{" "}
            <strong className="font-semibold text-darkBlueDK">GALIAN Assurances</strong>, 89 rue La Boétie, 75008
            Paris.
          </p>
          <p>
            Hébergement : Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, États-Unis. Infrastructure base de
            données hébergée au sein de l&apos;Union européenne. Pour toute question :{" "}
            <a href="mailto:contact@dreamkeys.fr" className="font-medium text-darkBlueDK underline underline-offset-4">
              contact@dreamkeys.fr
            </a>
            .
          </p>
        </section>

        <section className="space-y-4 border-t border-stone-200/80 pt-10">
          <h2 className="font-serif text-2xl font-medium tracking-tight text-darkBlueDK sm:text-3xl">
            2. Objet &amp; définitions
          </h2>
          <p>
            Les présentes Conditions Générales d&apos;Utilisation (ci-après «&nbsp;CGU&nbsp;») définissent les modalités
            d&apos;accès et d&apos;utilisation des services de mise en location et de gestion locative digitale proposés
            sur la plateforme DreamKeys par les utilisateurs particuliers, professionnels ou sociétés civiles
            immobilières (SCI).
          </p>
          <ul className="list-disc space-y-2 pl-5">
            <li>
              <strong className="text-darkBlueDK">Bailleur :</strong> propriétaire ou mandataire dûment habilité
              confiant un bien immobilier à la location ou à la gestion via la plateforme.
            </li>
            <li>
              <strong className="text-darkBlueDK">Candidat / Locataire :</strong> personne physique consultant les
              offres vérifiées, constituant un dossier locatif conforme au décret n°&nbsp;2015-1437 du 5&nbsp;novembre
              2015 et signant un bail électronique.
            </li>
            <li>
              <strong className="text-darkBlueDK">Dossier locatif :</strong> ensemble des pièces justificatives
              transmises de manière sécurisée afin d&apos;évaluer la solvabilité d&apos;une candidature.
            </li>
          </ul>
        </section>

        <section className="space-y-4 border-t border-stone-200/80 pt-10">
          <h2 className="font-serif text-2xl font-medium tracking-tight text-darkBlueDK sm:text-3xl">
            3. Accès aux services &amp; comptes utilisateurs
          </h2>
          <p>
            La consultation des annonces immobilières et des visites virtuelles 360° est libre et gratuite. Le dépôt
            d&apos;une candidature, la signature électronique d&apos;un bail ou le suivi d&apos;un mandat de gestion
            nécessitent la création d&apos;un compte personnel. L&apos;utilisateur s&apos;engage à fournir des
            informations exactes, complètes et à jour, ainsi que des pièces justificatives authentiques.
          </p>
          <p>
            DreamKeys SAS se réserve le droit de suspendre ou clôturer sans préavis tout compte présentant des documents
            falsifiés ou contrevenant aux présentes conditions.
          </p>
        </section>

        <section className="space-y-4 border-t border-stone-200/80 pt-10">
          <h2 className="font-serif text-2xl font-medium tracking-tight text-darkBlueDK sm:text-3xl">
            4. Honoraires &amp; transparence tarifaire
          </h2>
          <p>
            Les honoraires de location facturés aux locataires respectent strictement les plafonds fixés par la loi ALUR
            (décret n°&nbsp;2014-890), incluant au maximum 3&nbsp;€ TTC par m² pour la réalisation de l&apos;état des
            lieux d&apos;entrée. Aucun frais n&apos;est exigé avant la signature effective du contrat de bail.
          </p>
          <p>
            Pour les bailleurs, les honoraires de mise en location et de gestion locative (dès 3,9&nbsp;% TTC en formule
            Standard) sont précisés dans le mandat de gestion signé électroniquement.
          </p>
        </section>

        <section className="space-y-4 border-t border-stone-200/80 pt-10">
          <h2 className="font-serif text-2xl font-medium tracking-tight text-darkBlueDK sm:text-3xl">
            5. Protection des données &amp; médiation
          </h2>
          <p>
            Les données personnelles et pièces justificatives sont traitées conformément au Règlement Général sur la
            Protection des Données (RGPD — UE 2016/679) et à la loi Informatique et Libertés. Les dossiers des candidats
            non retenus sont supprimés automatiquement dans un délai maximal de 3&nbsp;mois.
          </p>
          <p>
            En cas de différend non résolu à l&apos;amiable après réclamation écrite auprès de notre service client (
            <a href="mailto:contact@dreamkeys.fr" className="font-medium text-darkBlueDK underline underline-offset-4">
              contact@dreamkeys.fr
            </a>
            ), tout consommateur peut saisir gratuitement le médiateur de la consommation : Association{" "}
            <strong className="text-darkBlueDK">MEDIMMOCONSO</strong>, 1 allée du Parc de Mesemena, Bât. A, CS&nbsp;25222,
            44505 La Baule Cedex.
          </p>
        </section>
      </div>
    </div>
  );
}
