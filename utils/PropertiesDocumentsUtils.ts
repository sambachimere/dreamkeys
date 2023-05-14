import { PropertiesDocuments } from "@/services/PropertiesDocumentsService";

export enum DocumentStatus {
  MISSING = "missing",
  PENDING = "pending",
  APPROVED = "approved",
  REJECTED = "rejected",
}

export interface MandatoryPropertyDocumentMap {
  [documentBaseFieldName: string]: {
    /** contains supabase storage path */
    path: string;
    /** is boolean, if true = validated, false = rejected, null = pending, null + path is null = missing */
    status: string;
  };
}

export type DocumentStatusMap = {
  [key: string]: DocumentStatus;
};

export type DocumentStatusCounts = {
  [key in DocumentStatus]: number;
};

export const DOCUMENT_STATUS_CRITICITY_MAP = {
  [DocumentStatus.APPROVED]: 0,
  [DocumentStatus.PENDING]: 1,
  [DocumentStatus.MISSING]: 2,
  [DocumentStatus.REJECTED]: 3,
};

export const DOCUMENT_FIELD_LABEL_MAP: {
  [key in keyof MandatoryPropertyDocumentMap]: {
    short: string;
    long: string;
  };
} = {
  energy_diagnostic: {
    short: "Diagnostics",
    long: "Diagnostics de performamance énergétique",
  },
  housing_insurance: {
    short: "Attestation d'assurance habitation",
    long: "Attestation d'assurance habitation",
  },
  kbis: {
    short: "Extrait K-bis",
    long: "Extrait K-bis",
  },
  last_call_for_funds: {
    short: "Dernier appel de fonds",
    long: "Dernier appel de fonds",
  },
  last_property_tax: {
    short: "Dernier avis de taxe foncière",
    long: "Dernier avis de taxe foncière",
  },
  last_statement_of_charges: {
    short: "Dernier relevé de charges",
    long: "Dernier relevé de charges",
  },
  owner_identity_card: {
    short: "Carte d'identité",
    long: "Carte d'identité du propriétaire",
  },
  owner_rib: {
    short: "RIB",
    long: "RIB du propriétaire",
  },
  rules_of_co_ownership: {
    short: "Règlement de copropriété",
    long: "Règlement de copropriété",
  },
  sci: {
    short: "SCI",
    long: "SCI",
  },
  title_deed: {
    short: "Titre de propriété",
    long: "Titre de propriété",
  },
};

export const MANDATORY_PROPERTIES_DOCUMENT_MAP: MandatoryPropertyDocumentMap = {
  energy_diagnostic: {
    path: "energy_diagnostic_path",
    status: "energy_diagnostic_status",
  },
  housing_insurance: {
    path: "housing_insurance_path",
    status: "housing_insurance_status",
  },
  kbis: {
    path: "kbis_path",
    status: "kbis_status",
  },
  last_call_for_funds: {
    path: "last_call_for_funds_path",
    status: "last_call_for_funds_status",
  },
  last_property_tax: {
    path: "last_property_tax_path",
    status: "last_property_tax_status",
  },
  last_statement_of_charges: {
    path: "last_statement_of_charges_path",
    status: "last_statement_of_charges_status",
  },
  owner_identity_card: {
    path: "owner_identity_card_path",
    status: "owner_identity_card_status",
  },
  owner_rib: {
    path: "owner_rib_path",
    status: "owner_rib_status",
  },
  rules_of_co_ownership: {
    path: "rules_of_co_ownership_path",
    status: "rules_of_co_ownership_status",
  },
  sci: {
    path: "sci_path",
    status: "sci_status",
  },
  title_deed: {
    path: "title_deed_path",
    status: "title_deed_status",
  },
};

export function getPropertyDocumentsStatusMap(propertyDocuments: PropertiesDocuments["Row"]) {
  const documentStatusMap: DocumentStatusMap = {};

  for (const documentKey in MANDATORY_PROPERTIES_DOCUMENT_MAP) {
    const document = MANDATORY_PROPERTIES_DOCUMENT_MAP[documentKey];
    let status = DocumentStatus.MISSING;

    if (!propertyDocuments[document.path]) {
      // Document is missing
      documentStatusMap[documentKey] = status;
      continue;
    }

    // Document is present, check status
    if (propertyDocuments[document.status] === null) {
      status = DocumentStatus.PENDING;
    } else if (propertyDocuments[document.status] === true) {
      status = DocumentStatus.APPROVED;
    } else if (propertyDocuments[document.status] === false) {
      status = DocumentStatus.REJECTED;
    }

    documentStatusMap[documentKey] = status;
  }

  return documentStatusMap;
}

export function getDocumentStatusCount(propertyDocumentsStatusMap: DocumentStatusMap) {
  return Object.values(propertyDocumentsStatusMap).reduce((prev, documentStatus) => {
    return {
      ...prev,
      [documentStatus]: (prev[documentStatus] || 0) + 1,
    };
  }, {} as DocumentStatusCounts);
}

/**
 * Returns the most critical status of the property documents
 * @param propertyDocuments
 */
export function getPropertyDocumentsHighestStatus(propertyDocumentsStatusMap: DocumentStatusMap) {
  const documentStatusCount: DocumentStatusCounts = getDocumentStatusCount(propertyDocumentsStatusMap);
  let _highestStatus: DocumentStatus = DocumentStatus.APPROVED;

  for (const documentStatus in documentStatusCount) {
    if (DOCUMENT_STATUS_CRITICITY_MAP[documentStatus] > DOCUMENT_STATUS_CRITICITY_MAP[_highestStatus]) {
      _highestStatus = documentStatus as DocumentStatus;
    }
  }

  return _highestStatus;
}
