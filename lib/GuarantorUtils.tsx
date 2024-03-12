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
  VisaleGarantme,
} from '@/components/ui/custom/svgs/svg-icons';
import { Guarantors } from '@/services/client/guarantor-service';
import { GuarantorDocumentsFolders } from '@/types/database/guarantor/guarantor-documents-folders';
import { GuarantorNationalities } from '@/types/database/guarantor/guarantor-nationalities';
import { GuarantorResidencePermitDurations } from '@/types/database/guarantor/guarantor-residence-permit-durations';
import { GuarantorSituations } from '@/types/database/guarantor/guarantor-situations';
import { GuarantorTypes } from '@/types/database/guarantor/guarantor-types';

export const INITIAL_GUARANTOR_FORM: Guarantors['Insert'] = {
  additional_informations: '',
  company_name: '',
  completion_date_of_study: null,
  contract_ref: '',
  // created_at: "",
  date_of_birth: null,
  date_of_creation: null,
  email: '',
  file_is_complete: null,
  firstname: '',
  job_start_date: null,
  job_start_end: null,
  job_title: '',
  // guarantor_id: "",
  guarantor_situation: '',
  guarantor_type: '',
  identity_card_medias: null,
  identity_card_medias_missing: null,
  identity_card_status: null,
  lastname: '',
  nationality: '',
  number_of_incomplete_documents: null,
  other_document_medias: null,
  other_document_medias_missing: null,
  other_document_status: null,
  phone_number: '',
  place_of_birth: '',
  professional_situation: '',
  proof_of_income_medias: null,
  proof_of_income_medias_missing: null,
  proof_of_income_status: null,
  proof_of_residence_medias: null,
  proof_of_residence_medias_missing: null,
  proof_of_residence_status: null,
  rcs_number: '',
  residence_permit_duration: '',
  salary: 0,
  tax_notice_medias: null,
  tax_notice_medias_missing: null,
  tax_notice_status: null,
  tenant_id: '',
  thirdparty_name: '',
  trial_period: false,
  warranty_certificate_medias: null,
  warranty_certificate_medias_missing: null,
  warranty_certificate_status: null,
  work_certificate_medias: null,
  work_certificate_medias_missing: null,
  work_certificate_status: null,
};

export const guarantorTypesData = [
  {
    id: GuarantorTypes.PERSON,
    name: GuarantorTypes.PERSON,
    selected: false,
    SVG: <PersonnePhysique color="#636373" />,
    selectedSVG: <PersonnePhysique color="#00b28e" />,
    SVGWidth: 'w-14',
  },
  {
    id: GuarantorTypes.COMPANY,
    name: GuarantorTypes.COMPANY,
    selected: false,
    SVG: <Company color="#636373" />,
    selectedSVG: <Company color="#00b28e" />,
    SVGWidth: 'w-14',
  },
  {
    id: GuarantorTypes.THIRDPARTY,
    name: GuarantorTypes.THIRDPARTY,
    selected: false,
    SVG: <VisaleGarantme color="#636373" />,
    selectedSVG: <VisaleGarantme color="#00b28e" />,
    SVGWidth: '5rem',
    useTailwind: false,
  },
];

export const guarantorSituationsData = [
  {
    id: GuarantorSituations.TENANT,
    name: GuarantorSituations.TENANT,
    selected: true,
    SVG: <LocataireDeSonLogement color="#636373" />,
    selectedSVG: <LocataireDeSonLogement color="#00b28e" />,
    SVGWidth: '5rem',
    useTailwind: false,
  },
  {
    id: GuarantorSituations.OWNER,
    name: GuarantorSituations.OWNER,
    selected: false,
    SVG: <PropriétaireDeSonLogement color="#636373" />,
    selectedSVG: <PropriétaireDeSonLogement color="#00b28e" />,
    SVGWidth: 'w-20',
  },
  {
    id: GuarantorSituations.RENT_FREE,
    name: GuarantorSituations.RENT_FREE,
    selected: false,
    SVG: <HebergeGratuitement color="#636373" />,
    selectedSVG: <HebergeGratuitement color="#00b28e" />,
    SVGWidth: 'w-20',
  },
];

export const guarantorNationalitiesData = [
  {
    id: GuarantorNationalities.EU,
    name: GuarantorNationalities.EU,
    selected: true,
    SVG: <UECountry color="#636373" />,
    selectedSVG: <UECountry color="#00b28e" />,
    SVGWidth: 'w-20',
  },
  {
    id: GuarantorNationalities.OTHER,
    name: GuarantorNationalities.OTHER,
    selected: false,
    SVG: <OtherCountry color="#636373" />,
    selectedSVG: <OtherCountry color="#00b28e" />,
    SVGWidth: 'w-20',
  },
];

export const guarantorResidencePermitDurationsData = [
  {
    id: GuarantorResidencePermitDurations.LESS_THAN_SIX_MONTHS,
    name: GuarantorResidencePermitDurations.LESS_THAN_SIX_MONTHS,
    selected: true,
    SVG: <CalendarOne color="#636373" />,
    selectedSVG: <CalendarOne color="#00b28e" />,
    SVGWidth: 'w-14',
  },
  {
    id: GuarantorResidencePermitDurations.MORE_THAN_SIX_MONTHS,
    name: GuarantorResidencePermitDurations.MORE_THAN_SIX_MONTHS,
    selected: false,
    SVG: <CalendarTwo color="#636373" />,
    selectedSVG: <CalendarTwo color="#00b28e" />,
    SVGWidth: 'w-14',
  },
];

export const GUARANTOR_DOCUMENTS_MEDIAS_STATIC_DATA = {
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
    documentFoldeName: GuarantorDocumentsFolders.IDENTITY_CARD,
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
    documentFoldeName: GuarantorDocumentsFolders.PROOF_OF_RESIDENCE,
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
    documentFoldeName: GuarantorDocumentsFolders.WORK_CERTIFICATE,
  },
  proof_of_income: {
    SVGIcon: <SVGBulletinPaie />,
    documentName: 'Justificatif de revenus',
    documentDescription: <p>3 derniers bulletins de paie</p>,
    documentFoldeName: GuarantorDocumentsFolders.PROOF_OF_INCOME,
  },
  tax_notice: {
    SVGIcon: <SVGAvisImpot />,
    documentName: "Avis d'impôt",
    documentDescription: (
      <p>
        Avis d'imposition <span className="text-greenDK">(recto-verso)</span>
      </p>
    ),
    documentFoldeName: GuarantorDocumentsFolders.TAX_NOTICE,
  },
  other_document: {
    SVGIcon: <SVGAutreDocument />,
    documentName: 'Autre document',
    documentDescription: <p>Autre document</p>,
    documentFoldeName: GuarantorDocumentsFolders.OTHER_DOCUMENT,
  },
  warranty_certificate: {
    SVGIcon: <SVGAutreDocument />,
    documentName: 'Certificat de garantie',
    documentDescription: <p>Certificat de garantie</p>,
    documentFoldeName: GuarantorDocumentsFolders.WARRANTY_CERTIFICATE,
  },
};
