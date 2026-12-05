"use client";

import { Fragment } from "react";
import Link from "next/link";
import { Home, Search } from "lucide-react";

import { Button } from "@/components/ui/button";
import { TenantFiles } from "@/services/client/tenant-files-service";
import { Tenants } from "@/services/client/tenant-service";
import { Profiles } from "@/services/client/profile-service";
import { Applications } from "@/services/client/application-service";
import { Guarantors } from "@/services/client/guarantor-service";
import { cn } from "@/lib/utils";

const RENTAL_COMPOSITIONS: Record<string, string> = {
  SINGLE_TENANT: "Locataire seul",
  COUPLE: "En couple",
  FLATSHARE: "Colocation",
  FAMILY: "En famille",
};

const MOVE_IN_SCOPES: Record<string, string> = {
  NOW: "Dès que possible",
  LESS_THAN_A_MONTH: "Dans moins d'un mois",
  ONE_TO_THREE_MONTHS: "Dans 1 à 3 mois",
  MORE_THAN_THREE_MONTHS: "Dans plus de 3 mois",
  ONE_TO_TWO_WEEKS: "D'ici 1 à 2 semaines",
};

const RENTAL_DURATIONS: Record<string, string> = {
  LESS_THAN_A_YEAR: "Moins d'un an",
  ONE_TO_TWO_YEARS: "1 à 2 ans",
  TWO_TO_THREE_YEARS: "2 à 3 ans",
  MORE_THAN_THREE_YEARS: "Plus de 3 ans",
  UNDETERMINED: "Indéterminée",
};

const PRO_SITUATIONS: Record<string, string> = {
  CDI: "Salarié en CDI",
  CDD: "Salarié en CDD",
  STUDENT: "Étudiant",
  FREELANCE: "Indépendant",
  RETIRED: "Retraité",
  PUBLIC_SERVANT: "Fonctionnaire",
  BUSINESS_OWNER: "Chef d'entreprise",
  UNEMPLOYED: "En recherche d'emploi",
  OTHER: "Autre",
};

export type TenantHomePageProps = {
  tenantFile: TenantFiles["Row"];
  tenants: (Tenants["Row"] & { guarantors: Guarantors["Row"][] })[];
  userProfile: Profiles["Row"];
  applications: Applications["Row"][];
};

export const TenantHomePage = ({ tenantFile, tenants = [], userProfile, applications = [] }: TenantHomePageProps) => {
  const allGuarantors = tenants.flatMap((item) => item.guarantors || []);
  const totalProfiles = tenants.length + allGuarantors.length;
  const completedProfiles =
    tenants.filter((item) => item.file_is_complete).length +
    allGuarantors.filter((item) => item.file_is_complete).length;
  const totalApplications = applications.length;
  const fileIsReady = Boolean(tenantFile?.file_is_complete);

  return (
    <div className="mx-auto max-w-7xl space-y-8 px-4 py-6 text-darkBlueDK sm:px-6 lg:px-8 lg:py-8">
      <header className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-darkBlueDK sm:text-3xl">
            Bonjour {userProfile?.first_name || "locataire"}
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Suivez l&apos;état de votre dossier locatif et vos candidatures en cours.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <Button
            asChild
            variant="outline"
            className="h-9 rounded-lg border-slate-200 bg-white px-3.5 text-sm font-medium text-darkBlueDK hover:bg-slate-50"
          >
            <Link href="/appartements" className="inline-flex items-center gap-1.5">
              <Search className="h-4 w-4 text-slate-500" aria-hidden="true" />
              <span>Explorer les logements</span>
            </Link>
          </Button>
          {totalApplications > 0 ? (
            <Button
              asChild
              className="h-9 rounded-lg bg-darkBlueDK px-4 text-sm font-medium text-white hover:bg-darkBlueDK/90"
            >
              <Link href="/user/tenant/applications">Voir mes candidatures</Link>
            </Button>
          ) : null}
        </div>
      </header>

      {/* Architectural 3-column metric bar (mirrors Owner & Admin) */}
      <section
        aria-label="Indicateurs du dossier locataire"
        className="grid grid-cols-1 divide-y divide-slate-200/80 rounded-xl border border-slate-200/80 bg-white sm:grid-cols-3 sm:divide-x sm:divide-y-0"
      >
        <div className="flex flex-col justify-between gap-2 p-5">
          <p className="text-xs font-medium text-slate-500">Statut du dossier</p>
          <div>
            <p
              className={cn(
                "text-xl font-semibold tracking-tight sm:text-2xl",
                fileIsReady ? "text-emerald-700" : "text-amber-700",
              )}
            >
              {fileIsReady ? "Dossier vérifié" : "À compléter"}
            </p>
            <p className="mt-1 text-xs text-slate-500">
              {fileIsReady ? "Prêt à candidater en 1 clic" : "Ajoutez vos pièces justificatives"}
            </p>
          </div>
        </div>

        <div className="flex flex-col justify-between gap-2 p-5">
          <p className="text-xs font-medium text-slate-500">Candidatures déposées</p>
          <div>
            <p className="text-2xl font-semibold tracking-tight tabular-nums text-darkBlueDK sm:text-3xl">
              {totalApplications}
            </p>
            <Link
              href="/user/tenant/applications"
              className="mt-1 inline-block text-xs font-medium text-slate-600 underline decoration-slate-300 underline-offset-4 hover:text-darkBlueDK"
            >
              Suivre mes candidatures
            </Link>
          </div>
        </div>

        <div className="flex flex-col justify-between gap-2 p-5">
          <p className="text-xs font-medium text-slate-500">Profils vérifiés</p>
          <div>
            <p className="text-2xl font-semibold tracking-tight tabular-nums text-darkBlueDK sm:text-3xl">
              {completedProfiles} / {totalProfiles}
            </p>
            <p className="mt-1 text-xs text-slate-500">
              {tenants.length} locataire{tenants.length > 1 ? "s" : ""} · {allGuarantors.length} garant
              {allGuarantors.length > 1 ? "s" : ""}
            </p>
          </div>
        </div>
      </section>

      {totalApplications === 0 ? (
        <div className="flex flex-col items-start justify-between gap-4 rounded-xl border border-slate-200/80 bg-white p-5 sm:flex-row sm:items-center">
          <div className="flex items-start gap-3">
            <Home className="mt-0.5 h-5 w-5 shrink-0 text-slate-500" aria-hidden="true" />
            <div>
              <p className="text-sm font-semibold text-darkBlueDK">Vous n&apos;avez aucune candidature en cours.</p>
              <p className="text-xs text-slate-500">
                Parcourez nos logements vérifiés en France et déposez votre dossier en un clic.
              </p>
            </div>
          </div>
          <Button asChild size="sm" className="h-9 rounded-lg bg-darkBlueDK px-4 text-xs font-medium text-white">
            <Link href="/appartements">Découvrir les logements</Link>
          </Button>
        </div>
      ) : null}

      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-base font-semibold tracking-tight text-darkBlueDK">Votre dossier locatif</h2>
          <Link
            href="/user/tenant/applicants"
            className="text-sm font-medium text-slate-600 underline decoration-slate-300 underline-offset-4 hover:text-darkBlueDK"
          >
            Gérer mon dossier
          </Link>
        </div>

        <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
          {/* Search Criteria Card */}
          <aside className="rounded-xl border border-slate-200/80 bg-white p-5 shadow-surface lg:col-span-4">
            <h3 className="border-b border-slate-100 pb-3 text-sm font-semibold text-darkBlueDK">
              Critères de recherche
            </h3>
            <dl className="mt-4 space-y-3.5 text-sm">
              <div>
                <dt className="text-xs text-slate-500">Composition du foyer</dt>
                <dd className="mt-0.5 font-medium text-darkBlueDK">
                  {(tenantFile?.rental_composition && RENTAL_COMPOSITIONS[tenantFile.rental_composition]) ||
                    "À compléter"}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-slate-500">Emménagement souhaité</dt>
                <dd className="mt-0.5 font-medium text-darkBlueDK">
                  {(tenantFile?.prefered_move_in_timescope &&
                    MOVE_IN_SCOPES[tenantFile.prefered_move_in_timescope]) ||
                    "À compléter"}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-slate-500">Durée souhaitée</dt>
                <dd className="mt-0.5 font-medium text-darkBlueDK">
                  {(tenantFile?.prefered_rental_duration &&
                    RENTAL_DURATIONS[tenantFile.prefered_rental_duration]) ||
                    "À compléter"}
                </dd>
              </div>
            </dl>
            <Button
              asChild
              variant="outline"
              size="sm"
              className="mt-5 h-9 w-full rounded-lg border-slate-200 bg-white text-xs font-medium text-darkBlueDK hover:bg-slate-50"
            >
              <Link href="/user/tenant/informations-generales">Modifier mes critères</Link>
            </Button>
          </aside>

          {/* Applicants & Guarantors Table */}
          <div className="lg:col-span-8">
            {tenants.length === 0 ? (
              <div className="rounded-xl border border-slate-200/80 bg-white p-8 text-center shadow-surface">
                <p className="text-base font-semibold text-darkBlueDK">Aucun candidat renseigné</p>
                <p className="mt-1 text-sm text-slate-500">
                  Ajoutez votre profil et vos pièces justificatives pour pouvoir postuler en un clic.
                </p>
                <Button
                  asChild
                  className="mt-5 h-9 rounded-lg bg-darkBlueDK px-5 text-sm font-medium text-white hover:bg-darkBlueDK/90"
                >
                  <Link href="/user/tenant/applicants">Compléter mon dossier locatif</Link>
                </Button>
              </div>
            ) : (
              <div className="overflow-hidden rounded-xl border border-slate-200/80 bg-white shadow-surface">
                <div className="overflow-x-auto">
                  <table className="w-full min-w-[600px] text-left text-sm">
                    <thead className="border-b border-slate-200/80 bg-slate-50/70 text-xs font-medium text-slate-500">
                      <tr>
                        <th className="px-5 py-3">Rôle</th>
                        <th className="px-4 py-3">Nom</th>
                        <th className="px-4 py-3">Situation pro.</th>
                        <th className="px-4 py-3">Statut</th>
                        <th className="px-5 py-3 text-right">Action</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {tenants.map((tenant) => (
                        <Fragment key={tenant.tenant_id}>
                          <tr className="transition-colors hover:bg-slate-50/60">
                            <td className="whitespace-nowrap px-5 py-3.5 font-medium text-darkBlueDK">Locataire</td>
                            <td className="whitespace-nowrap px-4 py-3.5 text-slate-700">
                              {tenant.firstname && tenant.lastname ? `${tenant.firstname} ${tenant.lastname}` : "—"}
                            </td>
                            <td className="whitespace-nowrap px-4 py-3.5 text-slate-600">
                              {(tenant.professional_situation && PRO_SITUATIONS[tenant.professional_situation]) ||
                                tenant.professional_situation ||
                                "—"}
                            </td>
                            <td className="whitespace-nowrap px-4 py-3.5">
                              {tenant.file_is_complete ? (
                                <span className="inline-flex items-center rounded-md bg-emerald-50 px-2.5 py-0.5 text-xs font-medium text-emerald-700">
                                  Complet
                                </span>
                              ) : (
                                <span className="inline-flex items-center rounded-md bg-amber-50 px-2.5 py-0.5 text-xs font-medium text-amber-700">
                                  À compléter
                                </span>
                              )}
                            </td>
                            <td className="whitespace-nowrap px-5 py-3.5 text-right">
                              <Button
                                asChild
                                size="sm"
                                variant="outline"
                                className="h-8 rounded-lg border-slate-200 bg-white px-3 text-xs font-medium text-darkBlueDK hover:bg-slate-50"
                              >
                                <Link href={`/user/tenant/applicants/${tenant.tenant_id}?guarantor=false`}>
                                  {tenant.file_is_complete ? "Modifier" : "Compléter"}
                                </Link>
                              </Button>
                            </td>
                          </tr>

                          {tenant.guarantors?.map(
                            (guarantor) =>
                              guarantor.tenant_id === tenant.tenant_id && (
                                <tr
                                  key={`guarantor-${guarantor.guarantor_id}`}
                                  className="bg-slate-50/30 transition-colors hover:bg-slate-50/80"
                                >
                                  <td className="whitespace-nowrap px-5 py-3.5 font-medium text-slate-600">Garant</td>
                                  <td className="whitespace-nowrap px-4 py-3.5 text-slate-700">
                                    {guarantor.firstname && guarantor.lastname
                                      ? `${guarantor.firstname} ${guarantor.lastname}`
                                      : guarantor.thirdparty_name || "—"}
                                  </td>
                                  <td className="whitespace-nowrap px-4 py-3.5 text-slate-600">
                                    {(guarantor.professional_situation &&
                                      PRO_SITUATIONS[guarantor.professional_situation]) ||
                                      guarantor.professional_situation ||
                                      "—"}
                                  </td>
                                  <td className="whitespace-nowrap px-4 py-3.5">
                                    {guarantor.file_is_complete ? (
                                      <span className="inline-flex items-center rounded-md bg-emerald-50 px-2.5 py-0.5 text-xs font-medium text-emerald-700">
                                        Complet
                                      </span>
                                    ) : (
                                      <span className="inline-flex items-center rounded-md bg-amber-50 px-2.5 py-0.5 text-xs font-medium text-amber-700">
                                        À compléter
                                      </span>
                                    )}
                                  </td>
                                  <td className="whitespace-nowrap px-5 py-3.5 text-right">
                                    <Button
                                      asChild
                                      size="sm"
                                      variant="outline"
                                      className="h-8 rounded-lg border-slate-200 bg-white px-3 text-xs font-medium text-darkBlueDK hover:bg-slate-50"
                                    >
                                      <Link href={`/user/tenant/applicants/${guarantor.guarantor_id}?guarantor=true`}>
                                        {guarantor.file_is_complete ? "Modifier" : "Compléter"}
                                      </Link>
                                    </Button>
                                  </td>
                                </tr>
                              ),
                          )}
                        </Fragment>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};
