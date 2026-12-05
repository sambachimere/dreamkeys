"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Home, Maximize2, MessageSquare, Wallet } from "lucide-react";

import { ContactModal } from "@/components/ui/custom/modals/contact-modal";
import { DeleteModal } from "@/components/ui/custom/modals/delete-modal";
import { ApprovedApplicationModal } from "@/components/views/tenant/applications/approved-application-modal";
import { Button } from "@/components/ui/button";
import { toast } from "@/components/ui/use-toast";

import { ApplicationStatuses } from "@/types/database/application-statuses";
import { ApplicationWithAllRelations, deleteApplication } from "@/services/client/application-service";
import { formatDate } from "@/lib/utils";
import {
  formatCurrency,
  formatFurnished,
  formatRoomShort,
  formatSurface,
  getFirstPropertyPhotoUrl,
} from "@/lib/formatters";

export type TenantApplicationCardProps = {
  application: ApplicationWithAllRelations;
};

export function TenantApplicationCard({ application }: TenantApplicationCardProps) {
  const router = useRouter();
  const [openContactModal, setOpenContactModal] = useState(false);
  const [showDeleteApplicationModal, setShowDeleteApplicationModal] = useState(false);
  const [showApprovedApplicationModal, setShowApprovedApplicationModal] = useState(false);

  const property = application.properties;
  const coverUrl = useMemo(() => getFirstPropertyPhotoUrl(property?.property_photos), [property?.property_photos]);

  const startDate = application.rental_start_date ? new Date(application.rental_start_date) : null;
  const isPastStartDate = startDate ? startDate <= new Date() : false;

  async function handleDeleteApplication(applicationId: ApplicationWithAllRelations["application_id"]) {
    try {
      await deleteApplication({ applicationId });
      setShowDeleteApplicationModal(false);
      toast({
        title: "Candidature supprimée",
        description: "Votre candidature a bien été supprimée.",
      });
      router.refresh();
    } catch {
      toast({
        title: "Erreur",
        description: "Une erreur est survenue, veuillez réessayer.",
        variant: "destructive",
      });
    }
  }

  const statusBadge = (() => {
    switch (application?.status) {
      case ApplicationStatuses.CONFIRMED:
        return { label: "Bail confirmé", cls: "bg-emerald-50 text-emerald-700" };
      case ApplicationStatuses.VALIDATED:
        return { label: "Approuvée", cls: "bg-emerald-50 text-emerald-700" };
      case ApplicationStatuses.REFUSED:
        return { label: "Refusée", cls: "bg-red-50 text-red-700" };
      case ApplicationStatuses.CANCELED:
        return { label: "Annulée", cls: "bg-slate-100 text-slate-600" };
      case ApplicationStatuses.PENDING:
      default:
        return { label: "En attente", cls: "bg-amber-50 text-amber-700" };
    }
  })();

  return (
    <article className="overflow-hidden rounded-xl border border-slate-200/80 bg-white shadow-surface">
      <div className="grid grid-cols-1 lg:grid-cols-12">
        {/* Left: Property photo & details */}
        <div className="flex flex-col gap-5 p-5 sm:flex-row lg:col-span-8">
          <Link
            href={`/appartements/${property?.webpage_slug}`}
            className="relative block aspect-[16/10] w-full shrink-0 overflow-hidden rounded-lg bg-slate-100 sm:aspect-auto sm:h-44 sm:w-60"
          >
            <img
              src={coverUrl}
              className="h-full w-full object-cover transition-transform duration-300 hover:scale-[1.03]"
              alt={property?.address || "Logement"}
            />
          </Link>

          <div className="flex min-w-0 flex-1 flex-col justify-between gap-4">
            <div className="space-y-2">
              <Link
                href={`/appartements/${property?.webpage_slug}`}
                className="text-base font-semibold text-darkBlueDK transition-colors hover:text-pinkDK"
              >
                {property?.webpage_title || property?.address}
              </Link>
              {property?.webpage_title ? <p className="text-xs text-slate-500">{property.address}</p> : null}

              <div className="space-y-1.5 pt-1 text-sm text-slate-600">
                <p className="flex items-center gap-2">
                  <Home className="h-4 w-4 shrink-0 text-slate-400" aria-hidden="true" />
                  <span>
                    {formatRoomShort(property?.number_of_rooms)} · {formatFurnished(property?.furnished)}
                  </span>
                </p>
                <p className="flex items-center gap-2 tabular-nums">
                  <Wallet className="h-4 w-4 shrink-0 text-slate-400" aria-hidden="true" />
                  <span>
                    <span className="font-semibold text-darkBlueDK">{formatCurrency(property?.rent)}</span> / mois HC
                    {property?.charges ? (
                      <span className="text-xs text-slate-500">
                        {" "}
                        (dont {formatCurrency(property.charges)} de charges)
                      </span>
                    ) : null}
                  </span>
                </p>
                <p className="flex items-center gap-2 tabular-nums">
                  <Maximize2 className="h-4 w-4 shrink-0 text-slate-400" aria-hidden="true" />
                  <span>{formatSurface(property?.surface)}</span>
                </p>
              </div>
            </div>

            <div>
              <Button
                type="button"
                size="sm"
                variant="outline"
                onClick={() => setOpenContactModal(true)}
                className="h-9 rounded-lg border-slate-200 bg-white px-3.5 text-xs font-medium text-darkBlueDK hover:bg-slate-50"
              >
                <MessageSquare className="mr-1.5 h-3.5 w-3.5 text-slate-500" aria-hidden="true" />
                Contacter un conseiller
              </Button>
            </div>
          </div>
        </div>

        {/* Right: Application status & actions */}
        <div className="flex flex-col justify-between gap-4 border-t border-slate-200/80 bg-slate-50/50 p-5 lg:col-span-4 lg:border-l lg:border-t-0">
          <div className="space-y-3">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-medium text-slate-500">Statut</span>
              <span className={`inline-flex items-center rounded-md px-2 py-0.5 text-xs font-medium ${statusBadge.cls}`}>
                {statusBadge.label}
              </span>
            </div>

            {application.status === ApplicationStatuses.CONFIRMED ? (
              <div className="space-y-1">
                <p className="text-sm font-medium text-darkBlueDK">
                  {application.rental_start_date
                    ? isPastStartDate
                      ? `Bail actif depuis le ${formatDate(application.rental_start_date)}`
                      : `Entrée prévue le ${formatDate(application.rental_start_date)}`
                    : "Bail confirmé"}
                </p>
                <p className="text-xs text-slate-500">
                  {isPastStartDate
                    ? "Votre logement est géré par DreamKeys. Déclarez un incident ou téléchargez vos quittances à tout moment."
                    : "Votre conseiller DreamKeys coordonne la remise des clés et l'état des lieux d'entrée."}
                </p>
              </div>
            ) : null}

            {application.status === ApplicationStatuses.VALIDATED ? (
              <div className="space-y-1">
                <p className="text-sm font-medium text-darkBlueDK">
                  Candidature retenue
                  {application.rental_start_date ? ` pour le ${formatDate(application.rental_start_date)}` : ""}
                </p>
                <p className="text-xs text-slate-500">
                  Confirmez votre souhait pour lancer la signature électronique du bail.
                </p>
              </div>
            ) : null}

            {application.status === ApplicationStatuses.PENDING ? (
              <p className="text-sm text-slate-600">
                Votre dossier a été transmis au propriétaire et est en cours d&apos;examen.
              </p>
            ) : null}

            {application.status === ApplicationStatuses.CANCELED ? (
              <p className="text-sm text-slate-600">
                Candidature annulée ou logement déjà attribué à un autre candidat.
              </p>
            ) : null}
          </div>

          <div className="flex flex-wrap gap-2">
            {application.status === ApplicationStatuses.CONFIRMED ? (
              <Button
                asChild
                size="sm"
                variant="outline"
                className="h-9 w-full rounded-lg border-slate-200 bg-white text-xs font-medium text-darkBlueDK hover:bg-slate-50"
              >
                <Link href="/user/tenant/interventions">Suivre mes incidents</Link>
              </Button>
            ) : null}

            {application.status === ApplicationStatuses.VALIDATED ? (
              <>
                <Button
                  type="button"
                  size="sm"
                  onClick={() => setShowApprovedApplicationModal(true)}
                  className="h-9 flex-1 rounded-lg bg-darkBlueDK text-xs font-medium text-white hover:bg-darkBlueDK/90"
                >
                  Confirmer le bail
                </Button>
                <Button
                  type="button"
                  size="sm"
                  variant="outline"
                  onClick={() => setShowDeleteApplicationModal(true)}
                  className="h-9 rounded-lg border-slate-200 bg-white px-3 text-xs font-medium text-red-600 hover:bg-red-50"
                >
                  Retirer
                </Button>
              </>
            ) : null}

            {application.status === ApplicationStatuses.PENDING ||
            application.status === ApplicationStatuses.CANCELED ? (
              <Button
                type="button"
                size="sm"
                variant="outline"
                onClick={() => setShowDeleteApplicationModal(true)}
                className="h-9 w-full rounded-lg border-slate-200 bg-white text-xs font-medium text-red-600 hover:bg-red-50"
              >
                Supprimer la candidature
              </Button>
            ) : null}
          </div>
        </div>
      </div>

      <DeleteModal
        openModal={showDeleteApplicationModal}
        setOpenModal={setShowDeleteApplicationModal}
        text="cette candidature"
        handleDelete={() => handleDeleteApplication(application.application_id)}
      />
      <ContactModal
        openContactModal={openContactModal}
        setOpenContactModal={() => setOpenContactModal(!openContactModal)}
      />
      <ApprovedApplicationModal
        application={application}
        showModal={showApprovedApplicationModal}
        setShowModal={setShowApprovedApplicationModal}
      />
    </article>
  );
}
