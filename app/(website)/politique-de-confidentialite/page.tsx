import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Politique de confidentialité | DreamKeys",
  description: "Comment DreamKeys protège vos données personnelles et pièces justificatives conformément au RGPD.",
};

export default function Page() {
  return (
    <div className="bg-white pb-20">
      <header className="border-b border-stone-200/80 bg-[#F7F5F2] px-5 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="mx-auto max-w-4xl text-center">
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-pinkDK">Protection des données</p>
          <h1 className="mt-3 font-serif text-balance text-3xl font-medium tracking-tight text-darkBlueDK sm:text-5xl">
            Politique de confidentialité
          </h1>
          <p className="mt-3 text-sm text-slate-500">Conforme au RGPD (UE 2016/679) · Mise à jour mars 2026</p>
        </div>
      </header>

      <div className="mx-auto mt-14 max-w-4xl space-y-12 px-5 text-sm leading-relaxed text-slate-600 sm:px-6 sm:text-base">
        <section className="space-y-4">
          <h2 className="font-serif text-2xl font-medium tracking-tight text-darkBlueDK sm:text-3xl">
            1. Responsable du traitement
          </h2>
          <p>
            DreamKeys SAS accorde la plus haute importance à la confidentialité et à la sécurité de vos données
            personnelles. Les traitements réalisés via la plateforme sont conformes au Règlement (UE) 2016/679 (RGPD) et
            à la loi n°&nbsp;78-17 du 6&nbsp;janvier 1978 modifiée.
          </p>
        </section>

        <section className="space-y-4 border-t border-stone-200/80 pt-10">
          <h2 className="font-serif text-2xl font-medium tracking-tight text-darkBlueDK sm:text-3xl">
            2. Données collectées &amp; finalités
          </h2>
          <p>Nous collectons uniquement les données strictement nécessaires à la fourniture de nos services :</p>
          <ul className="list-disc space-y-2 pl-5">
            <li>
              <strong className="text-darkBlueDK">Données d&apos;identification :</strong> nom, prénom, adresse e-mail,
              numéro de téléphone et statut (locataire, propriétaire bailleur ou représentant de SCI).
            </li>
            <li>
              <strong className="text-darkBlueDK">Dossier locatif :</strong> justificatifs d&apos;identité, de revenus
              et de garanties encadrés par le décret n°&nbsp;2015-1437 afin d&apos;instruire vos candidatures.
            </li>
            <li>
              <strong className="text-darkBlueDK">Gestion locative &amp; comptabilité :</strong> coordonnées bancaires
              (IBAN), mandats, baux, quittances, loyers encaissés et suivi des interventions techniques.
            </li>
          </ul>
        </section>

        <section className="space-y-4 border-t border-stone-200/80 pt-10">
          <h2 className="font-serif text-2xl font-medium tracking-tight text-darkBlueDK sm:text-3xl">
            3. Sécurité, hébergement &amp; conservation
          </h2>
          <p>
            Vos justificatifs sont stockés de façon chiffrée sur des serveurs sécurisés au sein de l&apos;Union
            européenne, avec contrôle d&apos;accès strict par rôle (Row-Level Security). DreamKeys ne revend jamais vos
            données personnelles à des tiers.
          </p>
          <p>
            Les données des dossiers locataires non retenus sont effacées au bout de 3&nbsp;mois sans renouvellement.
            Les documents contractuels liés à un bail ou à un mandat de gestion sont conservés pour la durée légale
            applicable en matière immobilière et fiscale.
          </p>
        </section>

        <section className="space-y-4 border-t border-stone-200/80 pt-10">
          <h2 className="font-serif text-2xl font-medium tracking-tight text-darkBlueDK sm:text-3xl">
            4. Vos droits sur vos données
          </h2>
          <p>
            Vous disposez à tout moment d&apos;un droit d&apos;accès, de rectification, d&apos;effacement, de limitation,
            d&apos;opposition et de portabilité de vos données personnelles, ainsi que du droit de définir des directives
            relatives au sort de vos données après votre décès.
          </p>
          <p>
            Pour exercer ces droits, écrivez à notre Délégué à la Protection des Données :{" "}
            <a href="mailto:dpo@dreamkeys.fr" className="font-medium text-darkBlueDK underline underline-offset-4">
              dpo@dreamkeys.fr
            </a>
            . Vous pouvez également introduire une réclamation auprès de la CNIL (www.cnil.fr).
          </p>
        </section>
      </div>
    </div>
  );
}
