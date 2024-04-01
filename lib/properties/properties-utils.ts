import { Properties, PropertiesWithAllRelations } from '@/services/client/properties-service';

export interface InfosStatus {
  documents: boolean;
  medias: boolean;
}

export const MANDATORY_PROPERTY_FIELDS = [
  'address',
  'construction_year',
  'floor',
  'floor_count',
  'floor_nb',
  'has_cellar',
  'has_elevator',
  'has_garage',
  'has_terrace',
  'rent',
  'surface',
];

// temp-error-type-fix?
// export function getPropertyInfosStatus(property: PropertiesWithAllRelations) {
export function getPropertyInfosStatus(property: any) {
  if (!property) {
    return {
      documents: false,
      medias: false,
    };
  }

  const infosStatus: InfosStatus = {
    documents: false,
    medias: false,
  };

  infosStatus.documents = MANDATORY_PROPERTY_FIELDS.every((field) => {
    return property[field] !== null;
  });
  infosStatus.medias = (property.property_medias ?? []).length > 0;

  return infosStatus;
}

export function trimPropertiesRelations(properties: PropertiesWithAllRelations): Properties['Row'] {
  const _properties = structuredClone(properties);

  delete _properties.properties_documents;
  delete _properties.applications;

  return _properties;
}

export function getPropertyTAnnotation(roomCount: number) {
  if (roomCount === 1) {
    return 'Studio';
  } else if (roomCount > 1 && roomCount < 15) {
    return `T${roomCount}`;
  } else {
    return 'T14+';
  }
}
