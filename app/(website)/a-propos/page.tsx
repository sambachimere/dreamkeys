import Link from 'next/link';
import { Building2, CheckCircle2, FileCheck2, ShieldCheck } from 'lucide-react';

export const metadata = {
  title: 'À propos | DreamKeys',
  description:
    "Découvrez DreamKeys, l'agence immobilière digitale spécialisée en location et gestion locative transparente en France.",
};

const PILLARS = [
  {
    icon: ShieldCheck,
    title: 'Sécurité & sélection rigoureuse',
    description:
      'Chaque dossier locataire est vérifié pièce par pièce afin de sécuriser durablement vos revenus locatifs.',
  },
  {
    icon: FileCheck2,
    title: '100 % digital, 0 paperasse',
    description:
      'Signature électronique des mandats et baux, quittances automatisées et suivi des interventions en temps réel.',
  },
  {
    icon: Building2,
    title: 'Présence dans les grandes métropoles',
    description:
      'Paris, Lyon, Bordeaux, Nice, Nantes : un accompagnement local allié à la réactivité d’une plateforme moderne.',
  },
];

export default function Page() {
  return (
    <div className="bg-white">
      <section className="bg-[#EAE7E3] px-5 py-20 md:py-28">
        <div className="mx-auto max-w-4xl text-center">
          <span className="inline-block rounded-full bg-white px-4 py-1.5 text-xs font-semibold uppercase tracking-wide text-pinkDK shadow-sm">
            À propos de DreamKeys
          </span>
          <h1 className="mt-6 text-3xl font-bold leading-tight text-darkBlueDK md:text-5xl">
            Réinventer la location et la gestion locative en France.
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-gray-700 md:text-lg">
            DreamKeys associe l’expertise d’une agence immobilière dédiée à la fluidité du numérique : visites
            enrichies, dossiers vérifiés, bail électronique et pilotage financier transparent pour les propriétaires
            comme pour les locataires.
          </p>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/appartements"
              className="rounded-full bg-pinkDK px-7 py-3.5 text-sm font-semibold text-white transition hover:brightness-105"
            >
              Découvrir nos logements
            </Link>
            <Link
              href="/gestion-locative"
              className="rounded-full border border-darkBlueDK bg-white px-7 py-3.5 text-sm font-semibold text-darkBlueDK transition hover:bg-darkBlueDK hover:text-white"
            >
              Confier mon bien
            </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-20">
        <div className="grid gap-8 md:grid-cols-3">
          {PILLARS.map(({ icon: Icon, title, description }) => (
            <div
              key={title}
              className="rounded-2xl border border-gray-100 bg-white p-8 shadow-sm transition hover:shadow-md"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-pinkDK/10 text-pinkDK">
                <Icon className="h-6 w-6" />
              </div>
              <h2 className="mt-5 text-xl font-bold text-darkBlueDK">{title}</h2>
              <p className="mt-3 text-sm leading-relaxed text-gray-600">{description}</p>
            </div>
          ))}
        </div>

        <div className="mt-16 rounded-3xl bg-darkBlueDK p-8 text-white md:p-12">
          <div className="grid items-center gap-8 md:grid-cols-2">
            <div>
              <h2 className="text-2xl font-bold md:text-3xl">Une relation transparente au quotidien</h2>
              <p className="mt-4 text-sm leading-relaxed text-gray-200 md:text-base">
                Propriétaires et locataires disposent chacun d’un espace dédié pour suivre les candidatures, signer
                leurs documents officiels, consulter les encaissements et déclarer ou valider une intervention en
                quelques clics.
              </p>
            </div>
            <ul className="space-y-3 text-sm text-gray-100">
              <li className="flex items-center gap-3">
                <CheckCircle2 className="h-5 w-5 shrink-0 text-greenDK" />
                <span>Mise en location accélérée grâce aux dossiers complets et vérifiés</span>
              </li>
              <li className="flex items-center gap-3">
                <CheckCircle2 className="h-5 w-5 shrink-0 text-greenDK" />
                <span>Suivi des loyers, charges et honoraires clair mois par mois</span>
              </li>
              <li className="flex items-center gap-3">
                <CheckCircle2 className="h-5 w-5 shrink-0 text-greenDK" />
                <span>Support réactif pour les incidents techniques et démarches administratives</span>
              </li>
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
}
