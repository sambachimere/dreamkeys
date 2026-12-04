"use client";

import { Fragment } from "react";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  ClipboardList,
  Clock,
  FileText,
  Home,
  Search,
  UserCheck,
  AlertCircle,
} from "lucide-react";
import { useTranslation } from "react-i18next";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { TenantFiles } from "@/services/client/tenant-files-service";
import { Tenants } from "@/services/client/tenant-service";
import { Profiles } from "@/services/client/profile-service";
import { Applications } from "@/services/client/application-service";
import { Guarantors } from "@/services/client/guarantor-service";
import { cn } from "@/lib/utils";

export type TenantHomePageProps = {
  tenantFile: TenantFiles["Row"];
  tenants: (Tenants["Row"] & { guarantors: Guarantors["Row"][] })[];
  userProfile: Profiles["Row"];
  applications: Applications["Row"][];
};

export const TenantHomePage = ({ tenantFile, tenants, userProfile, applications }: TenantHomePageProps) => {
  const { t } = useTranslation();

  const totalApplicants = tenants?.length ?? 0;
  const completedApplicants = tenants?.filter((item) => item.file_is_complete).length ?? 0;
  const totalApplications = applications?.length ?? 0;
  const fileIsReady = Boolean(tenantFile?.file_is_complete);

  return (
    <div className="mx-auto flex w-full max-w-7xl flex-col gap-8 px-4 py-8 sm:px-6 lg:px-8">
      {/* Header */}
      <header className="flex flex-col justify-between gap-4 border-b border-slate-200/80 pb-6 sm:flex-row sm:items-end">
        <div className="space-y-1">
          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-pinkDK">Espace locataire</p>
          <h1 className="text-2xl font-bold tracking-tight text-darkBlueDK sm:text-3xl">
            Bonjour <span className="text-pinkDK">{userProfile?.first_name || "locataire"}</span>
          </h1>
          <p className="text-sm text-slate-600">
            Suivez l&apos;état de votre dossier locatif et vos candidatures en cours.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <Button
            asChild
            variant="outline"
            className="rounded-full border-slate-200 bg-white font-semibold text-darkBlueDK shadow-surface hover:bg-slate-50"
          >
            <Link href="/appartements" className="inline-flex items-center gap-2">
              <Search className="h-4 w-4" aria-hidden="true" />
              <span>Explorer les logements</span>
            </Link>
          </Button>
          {totalApplications > 0 ? (
            <Button
              asChild
              className="rounded-full bg-pinkDK font-semibold text-white shadow-sm hover:bg-pinkDK/90"
            >
              <Link href="/user/tenant/applications" className="inline-flex items-center gap-2">
                <span>Voir mes candidatures</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </Button>
          ) : null}
        </div>
      </header>

      {/* KPI Strip */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <Card className="rounded-2xl border-slate-200/90 bg-white shadow-surface">
          <CardContent className="flex items-center justify-between p-5">
            <div>
              <p className="text-xs font-medium text-slate-500">Statut du dossier</p>
              <p className="mt-1 text-lg font-bold tracking-tight text-darkBlueDK">
                {fileIsReady ? "Dossier complet" : "À compléter"}
              </p>
            </div>
            <span
              className={cn(
                "inline-flex h-10 w-10 items-center justify-center rounded-xl",
                fileIsReady ? "bg-emerald-50 text-emerald-700" : "bg-amber-50 text-amber-700",
              )}
            >
              {fileIsReady ? (
                <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Clock className="h-5 w-5" aria-hidden="true" />
              )}
            </span>
          </CardContent>
        </Card>

        <Card className="rounded-2xl border-slate-200/90 bg-white shadow-surface">
          <CardContent className="flex items-center justify-between p-5">
            <div>
              <p className="text-xs font-medium text-slate-500">Candidatures déposées</p>
              <p className="mt-1 text-2xl font-bold tracking-tight tabular-nums text-darkBlueDK">
                {totalApplications}
              </p>
            </div>
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-slate-100 text-darkBlueDK">
              <ClipboardList className="h-5 w-5" aria-hidden="true" />
            </span>
          </CardContent>
        </Card>

        <Card className="rounded-2xl border-slate-200/90 bg-white shadow-surface">
          <CardContent className="flex items-center justify-between p-5">
            <div>
              <p className="text-xs font-medium text-slate-500">Candidats vérifiés</p>
              <p className="mt-1 text-2xl font-bold tracking-tight tabular-nums text-darkBlueDK">
                {completedApplicants} / {totalApplicants}
              </p>
            </div>
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-pinkDK/10 text-pinkDK">
              <UserCheck className="h-5 w-5" aria-hidden="true" />
            </span>
          </CardContent>
        </Card>
      </div>

      {/* Empty Applications Banner */}
      {totalApplications === 0 ? (
        <Card className="rounded-2xl border-emerald-200 bg-emerald-50/50 shadow-surface">
          <CardContent className="flex flex-col items-start justify-between gap-4 p-5 sm:flex-row sm:items-center">
            <div className="flex items-start gap-3">
              <Home className="mt-0.5 h-5 w-5 shrink-0 text-emerald-700" aria-hidden="true" />
              <div>
                <p className="text-sm font-semibold text-darkBlueDK">Vous n&apos;avez aucune candidature en cours.</p>
                <p className="text-xs text-slate-600">
                  Parcourez nos logements vérifiés en France et déposez votre dossier en un clic.
                </p>
              </div>
            </div>
            <Button
              asChild
              className="rounded-full bg-darkBlueDK text-xs font-semibold text-white hover:bg-darkBlueDK/90"
            >
              <Link href="/appartements">Découvrir les logements</Link>
            </Button>
          </CardContent>
        </Card>
      ) : null}

      {/* Rental File Section */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-darkBlueDK text-white">
              <FileText className="h-4 w-4" aria-hidden="true" />
            </span>
            <h2 className="text-xl font-bold tracking-tight text-darkBlueDK">Votre dossier locatif</h2>
          </div>
          <Button
            asChild
            variant="outline"
            size="sm"
            className="rounded-full border-slate-200 text-xs font-semibold text-darkBlueDK hover:bg-slate-50"
          >
            <Link href="/user/tenant/applicants">Gérer mon dossier</Link>
          </Button>
        </div>

        <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
          {/* Summary Sidebar */}
          <Card className="rounded-2xl border-slate-200/90 bg-white shadow-surface lg:col-span-4">
            <CardHeader className="border-b border-slate-100 pb-4">
              <CardTitle className="text-base font-bold text-darkBlueDK">Critères de recherche</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 pt-5 text-sm">
              <div>
                <p className="text-xs font-medium text-slate-500">Composition de la location</p>
                <p className="mt-0.5 font-semibold text-darkBlueDK">
                  {tenantFile?.rental_composition
                    ? t("_RentalCompositions_" + tenantFile.rental_composition)
                    : "À compléter"}
                </p>
              </div>
              <div>
                <p className="text-xs font-medium text-slate-500">Emménagement souhaité</p>
                <p className="mt-0.5 font-semibold text-darkBlueDK">
                  {tenantFile?.prefered_move_in_timescope
                    ? t("_PreferedMoveInTimescopes_" + tenantFile.prefered_move_in_timescope)
                    : "À compléter"}
                </p>
              </div>
              <div>
                <p className="text-xs font-medium text-slate-500">Durée souhaitée</p>
                <p className="mt-0.5 font-semibold text-darkBlueDK">
                  {tenantFile?.prefered_rental_duration
                    ? t("_PreferedRentalDurations_" + tenantFile.prefered_rental_duration)
                    : "À compléter"}
                </p>
              </div>
              <Button
                asChild
                variant="outline"
                className="mt-2 w-full rounded-xl border-slate-200 font-semibold text-darkBlueDK hover:bg-slate-50"
              >
                <Link href="/user/tenant/applicants" className="inline-flex items-center justify-center gap-2">
                  <span>Modifier mes critères</span>
                  <ArrowRight className="h-4 w-4 text-pinkDK" aria-hidden="true" />
                </Link>
              </Button>
            </CardContent>
          </Card>

          {/* Applicants & Guarantors Table */}
          <div className="lg:col-span-8">
            {totalApplicants === 0 ? (
              <Card className="rounded-2xl border-slate-200/90 bg-white p-8 text-center shadow-surface">
                <p className="text-base font-semibold text-darkBlueDK">Aucun candidat renseigné</p>
                <p className="mt-1 text-sm text-slate-500">
                  Ajoutez votre profil et vos pièces justificatives pour pouvoir postuler en un clic.
                </p>
                <Button
                  asChild
                  className="mt-5 rounded-full bg-emerald-600 px-6 font-semibold text-white hover:bg-emerald-700"
                >
                  <Link href="/user/tenant/applicants">Compléter mon dossier locatif</Link>
                </Button>
              </Card>
            ) : (
              <Card className="overflow-hidden rounded-2xl border-slate-200/90 bg-white shadow-surface">
                <div className="overflow-x-auto">
                  <table className="w-full min-w-[540px] text-left text-sm">
                    <thead className="border-b border-slate-200/80 bg-slate-50/80 text-xs font-semibold uppercase tracking-wide text-slate-500">
                      <tr>
                        <th className="px-5 py-3.5">Rôle</th>
                        <th className="px-5 py-3.5">Nom</th>
                        <th className="px-5 py-3.5">Situation pro.</th>
                        <th className="px-5 py-3.5">Statut</th>
                        <th className="px-5 py-3.5 text-right">Action</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {tenants.map((tenant) => (
                        <Fragment key={tenant.tenant_id}>
                          <tr className="transition-colors hover:bg-slate-50/60">
                            <td className="px-5 py-4 font-medium text-darkBlueDK">
                              <span className="inline-flex items-center gap-1.5">
                                <span className="font-semibold">Locataire</span>
                                <span className="text-xs text-slate-400">
                                  · {tenant.tenant_type ? t("_TenantTypes_" + tenant.tenant_type) : "Titulaire"}
                                </span>
                              </span>
                            </td>
                            <td className="px-5 py-4 text-slate-700">
                              {tenant.firstname && tenant.lastname ? `${tenant.firstname} ${tenant.lastname}` : "—"}
                            </td>
                            <td className="px-5 py-4 text-slate-600">
                              {tenant.professional_situation
                                ? t("_ProfessionalSituations_" + tenant.professional_situation)
                                : "—"}
                            </td>
                            <td className="px-5 py-4">
                              {tenant.file_is_complete ? (
                                <Badge className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-semibold text-emerald-700 hover:bg-emerald-50">
                                  <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                                  Dossier complet
                                </Badge>
                              ) : (
                                <Badge className="inline-flex items-center gap-1 rounded-full bg-amber-50 px-2.5 py-0.5 text-xs font-semibold text-amber-800 hover:bg-amber-50">
                                  <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
                                  Pièces à compléter
                                </Badge>
                              )}
                            </td>
                            <td className="px-5 py-4 text-right">
                              <Button
                                asChild
                                size="sm"
                                variant={tenant.file_is_complete ? "outline" : "default"}
                                className={cn(
                                  "rounded-full text-xs font-semibold",
                                  tenant.file_is_complete
                                    ? "border-slate-200 text-darkBlueDK hover:bg-slate-100"
                                    : "bg-pinkDK text-white hover:bg-pinkDK/90",
                                )}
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
                                  <td className="px-5 py-4 font-medium text-slate-700">
                                    <span className="inline-flex items-center gap-1.5">
                                      <span className="font-semibold text-darkBlueDK">Garant</span>
                                      <span className="text-xs text-slate-400">
                                        ·{" "}
                                        {guarantor.guarantor_type
                                          ? t("_GuarantorTypes_" + guarantor.guarantor_type)
                                          : "Caution"}
                                      </span>
                                    </span>
                                  </td>
                                  <td className="px-5 py-4 text-slate-700">
                                    {guarantor.firstname && guarantor.lastname
                                      ? `${guarantor.firstname} ${guarantor.lastname}`
                                      : "—"}
                                  </td>
                                  <td className="px-5 py-4 text-slate-600">
                                    {guarantor.professional_situation
                                      ? t("_ProfessionalSituations_" + guarantor.professional_situation, {
                                          defaultValue: guarantor.professional_situation,
                                        })
                                      : "—"}
                                  </td>
                                  <td className="px-5 py-4">
                                    {guarantor.file_is_complete ? (
                                      <Badge className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-semibold text-emerald-700 hover:bg-emerald-50">
                                        <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                                        Dossier complet
                                      </Badge>
                                    ) : (
                                      <Badge className="inline-flex items-center gap-1 rounded-full bg-amber-50 px-2.5 py-0.5 text-xs font-semibold text-amber-800 hover:bg-amber-50">
                                        <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
                                        Pièces à compléter
                                      </Badge>
                                    )}
                                  </td>
                                  <td className="px-5 py-4 text-right">
                                    <Button
                                      asChild
                                      size="sm"
                                      variant={guarantor.file_is_complete ? "outline" : "default"}
                                      className={cn(
                                        "rounded-full text-xs font-semibold",
                                        guarantor.file_is_complete
                                          ? "border-slate-200 text-darkBlueDK hover:bg-slate-100"
                                          : "bg-pinkDK text-white hover:bg-pinkDK/90",
                                      )}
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
              </Card>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};

export function ConditionnalApplicationTextLegacy({ tenantFileIsComplete }: { tenantFileIsComplete: boolean }) {
  return (
    <div
      className={cn(
        "mb-8 rounded-xl border bg-white p-4 shadow-surface",
        tenantFileIsComplete ? "border-l-4 border-l-emerald-600" : "border-l-4 border-l-pinkDK",
      )}
    >
      {tenantFileIsComplete ? (
        <p className="text-sm text-darkBlueDK">
          Vous n&apos;avez pas de candidatures en cours. Pour débuter votre recherche,{" "}
          <Link href="/appartements" className="font-semibold text-emerald-700 underline underline-offset-2">
            découvrez nos logements disponibles
          </Link>
          .
        </p>
      ) : (
        <p className="text-sm text-darkBlueDK">
          Vous pourrez candidater après la validation de votre{" "}
          <Link href="/user/tenant/applicants" className="font-semibold text-pinkDK underline underline-offset-2">
            dossier locatif
          </Link>
          .
        </p>
      )}
    </div>
  );
}
