import {
  BoltIcon,
  ClipboardDocumentIcon,
  FireIcon,
  KeyIcon,
  PaintBrushIcon,
  QuestionMarkCircleIcon,
  WrenchScrewdriverIcon,
  XMarkIcon,
} from "@heroicons/react/24/outline";
import { IncidentTypes } from "@/types/database/incident-types";
import { Intervention, InterventionWithAllRelations } from "@/services/client/intervention-service";

export function getIncidentIconByType(params: { incidentType: IncidentTypes }) {
  switch (params.incidentType) {
    case IncidentTypes.ADMINISTRATION:
      return ClipboardDocumentIcon;
    case IncidentTypes.WATER_DAMAGE:
      return WrenchScrewdriverIcon;
    case IncidentTypes.ELECTRICITY_DAMAGE:
      return BoltIcon;
    case IncidentTypes.MAINTENANCE:
      return WrenchScrewdriverIcon;
    case IncidentTypes.APPLIANCE:
      return WrenchScrewdriverIcon;
    case IncidentTypes.PLUMBING_DAMAGE:
      return WrenchScrewdriverIcon;
    case IncidentTypes.HEATING_DAMAGE:
      return FireIcon;
    case IncidentTypes.PAINT:
      return PaintBrushIcon;
    case IncidentTypes.KEY:
      return KeyIcon;
    case IncidentTypes.OTHER:
      return QuestionMarkCircleIcon;
  }
}

// temp-error-type-fix?
// export function trimInterventionRelations(intervention: InterventionWithAllRelations): Intervention["Row"] {
export function trimInterventionRelations(intervention: any): Intervention["Row"] {
  const _intervention = structuredClone(intervention);

  delete _intervention.properties;
  delete _intervention.tenant_files;
  delete _intervention.payments;

  return _intervention;
}
