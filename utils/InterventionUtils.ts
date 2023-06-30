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
import { IncidentTypes } from "@/types/database/IncidentTypes";
import { Intervention, InterventionWithAllRelations } from "@/services/InterventionService";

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

export function trimInterventionRelations(intervention: InterventionWithAllRelations): Intervention["Row"] {
  const _intervention = structuredClone(intervention);

  delete _intervention.properties;
  delete _intervention.tenant_files;
  delete _intervention.payments;

  return _intervention;
}
