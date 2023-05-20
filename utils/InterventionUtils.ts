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
