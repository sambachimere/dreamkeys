import { TenantTypes } from '@/types/database/tenant/tenant-types';
import { TenantNationalities } from '@/types/database/tenant/tenant-nationalities';
import { TenantResidencePermitDurations } from '@/types/database/tenant/tenant-residence-permit-durations';
import { TenantSituations } from '@/types/database/tenant/tenant-situations';

import {
  CalendarOne,
  CalendarTwo,
  Company,
  HebergeGratuitement,
  LocataireDeSonLogement,
  OtherCountry,
  PersonnePhysique,
  PropriétaireDeSonLogement,
  SVGAttestationEmploi,
  SVGAutreDocument,
  SVGAvisImpot,
  SVGBulletinPaie,
  SVGPasseport,
  SVGQuittanceLoyer,
  UECountry,
} from '@/components/ui/custom/svgs/svg-icons';
import { Tenants } from '@/services/client/tenant-service';
import { TenantDocumentsFolders } from '@/types/database/tenant/tenant-documents-folders';

export const INITIAL_TENANT_FORM: Tenants['Insert'] = {
  additional_informations: '',
  company_name: '',
  completion_date_of_study: null,
  // created_at: "",
  date_of_birth: null,
  date_of_creation: null,
  email: '',
  file_is_complete: null,
  firstname: '',
  host_identity_card_path: '',
  host_identity_card_status: false,
  identity_card_medias: null,
  identity_card_medias_missing: null,
  identity_card_path: '',
  identity_card_status: null,
  job_start_date: null,
  job_start_end: null,
  job_title: '',
  lastname: '',
  nationality: '', //TenantNationalities.
  number_of_incomplete_documents: null,
  other_document_medias: null,
  other_document_medias_missing: null,
  other_document_status: null,
  phone_number: '',
  place_of_birth: '',
  professional_situation: '', //ProfessionalSituations.INDEPENDANT,
  proof_of_income_medias: null,
  proof_of_income_medias_missing: null,
  proof_of_income_path: '',
  proof_of_income_status: null,
  proof_of_residence_medias: null,
  proof_of_residence_medias_missing: null,
  proof_of_residence_path: '',
  proof_of_residence_status: null,
  residence_permit_duration: '', //TenantResidencePermitDurations.LESS_THAN_6_MONTHS,
  rcs_number: '',
  salary: 0,
  tax_notice_medias: null,
  tax_notice_medias_missing: null,
  tax_notice_path: '',
  tax_notice_status: null,
  tenant_file_id: 0,
  // tenant_id: "",
  tenant_situation: '', //TenantSituations.RENT_FREE,
  tenant_type: '', //TenantTypes.PERSON,
  trial_period: false,
  work_certificate_medias: null,
  work_certificate_medias_missing: null,
  work_certificate_path: '',
  work_certificate_status: null,
};

export const tenantTypesData = [
  {
    id: TenantTypes.PERSON,
    name: TenantTypes.PERSON,
    selected: true,
    SVG: <PersonnePhysique color="#636373" />,
    selectedSVG: <PersonnePhysique color="#00b28e" />,
    SVGWidth: 'w-14',
  },
  {
    id: TenantTypes.COMPANY,
    name: TenantTypes.COMPANY,
    selected: false,
    SVG: <Company color="#636373" />,
    selectedSVG: <Company color="#00b28e" />,
    SVGWidth: 'w-14',
  },
];

export const tenantSituationsData = [
  {
    id: TenantSituations.TENANT,
    name: TenantSituations.TENANT,
    selected: false,
    SVG: <LocataireDeSonLogement color="#636373" />,
    selectedSVG: <LocataireDeSonLogement color="#00b28e" />,
    SVGWidth: '5rem',
    useTailwind: false,
  },
  {
    id: TenantSituations.OWNER,
    name: TenantSituations.OWNER,
    selected: false,
    SVG: <PropriétaireDeSonLogement color="#636373" />,
    selectedSVG: <PropriétaireDeSonLogement color="#00b28e" />,
    SVGWidth: 'w-20',
  },
  {
    id: TenantSituations.RENT_FREE,
    name: TenantSituations.RENT_FREE,
    selected: false,
    SVG: <HebergeGratuitement color="#636373" />,
    selectedSVG: <HebergeGratuitement color="#00b28e" />,
    SVGWidth: 'w-20',
  },
];

export const tenantNationalitiesData = [
  {
    id: TenantNationalities.EU,
    name: TenantNationalities.EU,
    selected: false,
    SVG: <UECountry color="#636373" />,
    selectedSVG: <UECountry color="#00b28e" />,
    SVGWidth: 'w-20',
  },
  {
    id: TenantNationalities.OTHER,
    name: TenantNationalities.OTHER,
    selected: false,
    SVG: <OtherCountry color="#636373" />,
    selectedSVG: <OtherCountry color="#00b28e" />,
    SVGWidth: 'w-20',
  },
];

export const tenantResidencePermitDurationsData = [
  {
    id: TenantResidencePermitDurations.LESS_THAN_6_MONTHS,
    name: TenantResidencePermitDurations.LESS_THAN_6_MONTHS,
    selected: false,
    SVG: <CalendarOne color="#636373" />,
    selectedSVG: <CalendarOne color="#00b28e" />,
    SVGWidth: 'w-14',
  },
  {
    id: TenantResidencePermitDurations.MORE_THAN_6_MONTHS,
    name: TenantResidencePermitDurations.MORE_THAN_6_MONTHS,
    selected: false,
    SVG: <CalendarTwo color="#636373" />,
    selectedSVG: <CalendarTwo color="#00b28e" />,
    SVGWidth: 'w-14',
  },
];

export const TENANT_DOCUMENTS_MEDIAS_STATIC_DATA = {
  identity_card: {
    SVGIcon: <SVGPasseport />,
    documentName: "Pièce d'identité",
    documentDescription: (
      <p>
        Carte d'identité <span className="text-greenDK">(recto-verso)</span> OU
        passeport <span className="text-greenDK">(double page)</span> OU permis
        de conduire <span className="text-greenDK">(recto-verso)</span>
      </p>
    ),
    documentFoldeName: TenantDocumentsFolders.IDENTITY_CARD,
  },
  proof_of_residence: {
    SVGIcon: <SVGQuittanceLoyer />,
    documentName: 'Justificatif de domicile',
    documentDescription: (
      <p>
        Quittance de loyer{' '}
        <span className="text-greenDK">(3 dernières quittances de loyer) </span>{' '}
        OU justificatif de domicile
        <span className="text-greenDK">
          (facture d'eau, gaz, électricité, internet ou téléphone de moins de 3
          mois)
        </span>
      </p>
    ),
    documentFoldeName: TenantDocumentsFolders.PROOF_OF_RESIDENCE,
  },
  work_certificate: {
    SVGIcon: <SVGAttestationEmploi />,
    documentName: 'Justificatif de travail',
    documentDescription: (
      <p>
        Contrat de travail{' '}
        <span className="text-greenDK">(toutes les pages)</span> OU justificatif
        employeur
        <span className="text-greenDK">
          {' '}
          (tamponné et datant de moins d'1 mois)
        </span>
      </p>
    ),
    documentFoldeName: TenantDocumentsFolders.WORK_CERTIFICATE,
  },
  proof_of_income: {
    SVGIcon: <SVGBulletinPaie />,
    documentName: 'Justificatif de revenus',
    documentDescription: <p>3 derniers bulletins de paie</p>,
    documentFoldeName: TenantDocumentsFolders.PROOF_OF_INCOME,
  },
  tax_notice: {
    SVGIcon: <SVGAvisImpot />,
    documentName: "Avis d'impôt",
    documentDescription: (
      <p>
        Avis d'imposition <span className="text-greenDK">(recto-verso)</span>
      </p>
    ),
    documentFoldeName: TenantDocumentsFolders.TAX_NOTICE,
  },
  other_document: {
    SVGIcon: <SVGAutreDocument />,
    documentName: 'Autre document',
    documentDescription: <p>Autre document</p>,
    documentFoldeName: TenantDocumentsFolders.OTHER_DOCUMENT,
  },
};

export function trimTenant(tenant): Tenants['Row'] {
  const _tenant = structuredClone(tenant);

  delete _tenant.tenants;
  delete _tenant.created_at;
  // delete _tenant.tenant_id;

  return _tenant;
}
