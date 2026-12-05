"use client";

import Link from "next/link";
import Image from "next/image";
import { useMemo } from "react";
import { Home, Maximize2, Wallet } from "lucide-react";

import { PropertiesWithAllRelations } from "@/services/client/properties-service";
import { PropertyDocumentStatus } from "./property-document-status";
import { Profiles } from "@/services/client/profile-service";
import { MandateMetadata } from "@/types/database/profiles/mandata-metadata";
import { ApplicationStatuses } from "@/types/database/application-statuses";
import { formatDate } from "@/lib/utils";
import {
  formatCurrency,
  formatFurnished,
  formatRoomShort,
  formatSurface,
  getFirstPropertyPhotoUrl,
} from "@/lib/formatters";
import { Button } from "@/components/ui/button";
import ProprietyCreationInProgress from "@/public/images/propriety-creation-in-progress.png";

export type PropertyCardProps = {
  property: PropertiesWithAllRelations;
  profile: Profiles["Row"];
};

export function PropertyCard({ property, profile }: PropertyCardProps) {
  const mandateHasBeenSigned = (property.mandates?.[0]?.mandate_metadata as MandateMetadata)?.is_document_signed;
  const coverUrl = useMemo(() => getFirstPropertyPhotoUrl(property.property_photos), [property.property_photos]);

  const confirmedApplication = useMemo(() => {
    return (property.applications || []).find((app) => app.status === ApplicationStatuses.CONFIRMED) || null;
  }, [property.applications]);

  const detailHref = mandateHasBeenSigned
    ? `/user/owner/properties/${property.property_id}`
    : profile?.current_create_property_page || `/user/owner/properties/${property.property_id}`;

  return (
    <article className="overflow-hidden rounded-xl border border-slate-200/80 bg-white shadow-surface">
      <div className="grid grid-cols-1 lg:grid-cols-12">
        {/* Left: Photo + Specs */}
        <div className="flex flex-col gap-5 p-5 sm:flex-row lg:col-span-8">
          <Link
            href={detailHref}
            className="relative block aspect-[16/10] w-full shrink-0 overflow-hidden rounded-lg bg-slate-100 sm:aspect-auto sm:h-44 sm:w-60"
          >
            {property.property_photos?.length ? (
              <img
                src={coverUrl}
                alt={property.webpage_title || property.address}
                className="h-full w-full object-cover transition-transform duration-300 hover:scale-[1.03]"
              />
            ) : (
              <Image
                src={ProprietyCreationInProgress}
                alt="Logement en cours de création"
                className="h-full w-full object-contain p-4"
              />
            )}
          </Link>

          <div className="flex min-w-0 flex-1 flex-col justify-between gap-4">
            <div className="space-y-2.5">
              <div className="flex flex-wrap items-start justify-between gap-2">
                <Link
                  href={`/user/owner/properties/${property.property_id}`}
                  className="text-base font-semibold text-darkBlueDK transition-colors hover:text-pinkDK"
                >
                  {property.address}
                </Link>
              </div>

              <div className="space-y-1.5 text-sm text-slate-600">
                <p className="flex items-center gap-2">
                  <Home className="h-4 w-4 shrink-0 text-slate-400" aria-hidden="true" />
                  <span>
                    {formatRoomShort(property.number_of_rooms)} · {formatFurnished(property.furnished)}
                  </span>
                </p>
                <p className="flex items-center gap-2 tabular-nums">
                  <Wallet className="h-4 w-4 shrink-0 text-slate-400" aria-hidden="true" />
                  <span>
                    <span className="font-semibold text-darkBlueDK">{formatCurrency(property.rent)}</span> / mois HC
                    {property.charges ? (
                      <span className="text-xs text-slate-500">
                        {" "}
                        (dont {formatCurrency(property.charges)} de charges)
                      </span>
                    ) : null}
                  </span>
                </p>
                <p className="flex items-center gap-2 tabular-nums">
                  <Maximize2 className="h-4 w-4 shrink-0 text-slate-400" aria-hidden="true" />
                  <span>{formatSurface(property.surface)}</span>
                </p>
              </div>
            </div>

            <div>
              <Button
                asChild
                size="sm"
                className="h-9 rounded-lg bg-darkBlueDK px-4 text-xs font-medium text-white hover:bg-darkBlueDK/90"
              >
                <Link href={`/user/owner/properties/${property.property_id}`}>Gérer le logement</Link>
              </Button>
            </div>
          </div>
        </div>

        {/* Right: Status & Actions */}
        <div className="flex flex-col justify-between gap-4 border-t border-slate-200/80 bg-slate-50/50 p-5 lg:col-span-4 lg:border-l lg:border-t-0">
          {property.is_rented ? (
            <>
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-medium text-slate-500">Statut locatif</span>
                  <span className="inline-flex items-center rounded-md bg-emerald-50 px-2 py-0.5 text-xs font-medium text-emerald-700">
                    Loué
                  </span>
                </div>
                <p className="text-sm font-medium text-darkBlueDK">
                  {confirmedApplication?.rental_start_date
                    ? `En location depuis le ${formatDate(confirmedApplication.rental_start_date)}`
                    : "Ce logement est actuellement loué"}
                </p>
              </div>

              <Button
                asChild
                size="sm"
                variant="outline"
                className="h-9 w-full rounded-lg border-slate-200 bg-white text-xs font-medium text-darkBlueDK hover:bg-slate-50"
              >
                <Link href={`/user/owner/properties/${property.property_id}/finances`}>Voir les revenus générés</Link>
              </Button>
            </>
          ) : mandateHasBeenSigned === true ? (
            <PropertyDocumentStatus property={property} />
          ) : (
            <>
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-medium text-slate-500">Statut du dossier</span>
                  <span className="inline-flex items-center rounded-md bg-amber-50 px-2 py-0.5 text-xs font-medium text-amber-700">
                    En création
                  </span>
                </div>
                <p className="text-sm text-slate-600">Finalisez le mandat pour mettre votre logement en ligne.</p>
              </div>

              <Button
                asChild
                size="sm"
                className="h-9 w-full rounded-lg bg-darkBlueDK text-xs font-medium text-white hover:bg-darkBlueDK/90"
              >
                <Link href="/user/owner/properties/create/your-property/step-1">Terminer la création</Link>
              </Button>
            </>
          )}
        </div>
      </div>
    </article>
  );
}
