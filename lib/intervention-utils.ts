import { IncidentTypes } from "@/types/database/incident-types";
import { Intervention, InterventionWithAllRelations } from "@/services/client/intervention-service";

import { IncidentAdministratifIcon } from "@/components/ui/custom/svgs/incidents/incident-administratif-icon";
import { IncidentWaterDamageIcon } from "@/components/ui/custom/svgs/incidents/incident-water-damage-icon";
import { IncidentElectricityIcon } from "@/components/ui/custom/svgs/incidents/incident-electricity-icon";
import { IncidentCleaningIcon } from "@/components/ui/custom/svgs/incidents/incident-cleaning-icon";
import { IncidentDomesticAppliancesIcon } from "@/components/ui/custom/svgs/incidents/incident-domestic-appliances-icon";
import { IncidentPlumbingIcon } from "@/components/ui/custom/svgs/incidents/incident-plumbing-icon";
import { IncidentHeatingIcon } from "@/components/ui/custom/svgs/incidents/incident-heating-icon";
import { IncidentPaintIcon } from "@/components/ui/custom/svgs/incidents/incident-paint-icon";
import { IncidentKeyIcon } from "@/components/ui/custom/svgs/incidents/incident-key-icon";
import { IncidentOtherIcon } from "@/components/ui/custom/svgs/incidents/incident-other-icon";

export function getIncidentIconByType(params: { incidentType: IncidentTypes }) {
  switch (params.incidentType) {
    case IncidentTypes.ADMINISTRATION:
      return IncidentAdministratifIcon;
    case IncidentTypes.WATER_DAMAGE:
      return IncidentWaterDamageIcon;
    case IncidentTypes.ELECTRICITY_DAMAGE:
      return IncidentElectricityIcon;
    case IncidentTypes.MAINTENANCE:
      return IncidentCleaningIcon;
    case IncidentTypes.APPLIANCE:
      return IncidentDomesticAppliancesIcon;
    case IncidentTypes.PLUMBING_DAMAGE:
      return IncidentPlumbingIcon;
    case IncidentTypes.HEATING_DAMAGE:
      return IncidentHeatingIcon;
    case IncidentTypes.PAINT:
      return IncidentPaintIcon;
    case IncidentTypes.KEY:
      return IncidentKeyIcon;
    case IncidentTypes.OTHER:
      return IncidentOtherIcon;
  }
}

// export function trimInterventionRelations(intervention: InterventionWithAllRelations): Intervention["Row"] {
export function trimInterventionRelations(intervention: any): Intervention["Row"] {
  const _intervention = structuredClone(intervention);

  delete _intervention.properties;
  delete _intervention.tenant_files;
  delete _intervention.payments;

  return _intervention;
}
