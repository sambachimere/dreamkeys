import Image from "next/image";

import { IncidentOtherIcon } from "@/components/ui/custom/svgs/incidents/incident-other-icon";
import { ComputedStepLabelAndIcon } from "@/components/views/interventions/intervention-card";
import ProprietyCreationInProgress from "@/public/images/propriety-creation-in-progress.png";
import { cn } from "@/lib/utils";

type InterventionCardProps = {};

export function StaticInterventionCard({}: InterventionCardProps) {
  return (
    <div>
      <div
        className={cn(
          "intervention-card group items-center gap-4 space-y-4 rounded-xl bg-[#EEF4F4] p-4 py-4 md:grid md:grid-cols-[40fr_20fr_30fr_15fr] md:space-y-0",
        )}
      >
        <div className="property-highlight flex h-full w-full items-center gap-4">
          <div className="flex aspect-square h-16 w-16 flex-col items-center gap-2 rounded-xl border bg-white p-1 text-center">
            <Image
              src={ProprietyCreationInProgress}
              alt="Image logement en cours de création"
              className="h-full w-full object-contain"
            />
          </div>
          <p className="text-sm md:text-base">Adresse de la propriété</p>
        </div>

        <div className="flex items-center gap-4 text-sm md:text-base">
          <p className="text-nowrap font-semibold md:hidden">Nature de l'incident :</p>
          <div className="incident-type flex items-center gap-2">
            <div className="w-6">
              <IncidentOtherIcon />
            </div>
            Type d'incident
          </div>
        </div>

        <div className="flex items-center gap-4 text-sm md:text-base">
          <p className="text-nowrap font-semibold md:hidden">Status :</p>
          <div className="incident-status">
            <ComputedStepLabelAndIcon />
          </div>
        </div>

        <div className="flex items-center gap-4 text-sm md:gap-0 md:text-base">
          <p className="text-nowrap font-semibold md:hidden">Date de l'incident :</p>
          <div className="incident-date rounded-xl border border-black bg-white px-4 py-1 text-center">
            <p>DD/MM/YYYY</p>
          </div>
        </div>
      </div>
    </div>
  );
}
