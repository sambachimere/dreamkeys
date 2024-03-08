import {
  Company,
  DownArrow,
  EndOfContract,
  Envelope,
  Hourglass,
  PersonneCalling,
  PersonnePhysique,
  RightLeftArrows,
  SVGAutreDocument,
  SVGPasseport,
} from '@/components/ui/custom/svgs/svg-icons';

export type PropertyManagementTransferForm = {
  property_manager_type: PropertyManagerTypes | null;
  agency_name: string;
  agency_address: string;
  agent_fullname: string;
  agent_phone_number: string;
  agent_email: string;
  agency_mandate_cancellation_step: AgencyMandateCancellationSteps | null;
  when_to_contact_previous_agency: WhenToContactPreviousAgency | null;
  when_to_terminate_current_mandate: WhenToTerminateCurrentMandate | null;
  mandate_signature_date: string;
  forget_mandate_signature_date: boolean;
};

export const INTIAL_PROPERTY_MANAGEMENT_TRANSFER_FORM_DATA: PropertyManagementTransferForm =
  {
    property_manager_type: null,
    agency_name: '',
    agency_address: '',
    agent_fullname: '',
    agent_phone_number: '',
    agent_email: '',
    agency_mandate_cancellation_step: null,
    when_to_contact_previous_agency: null,
    when_to_terminate_current_mandate: null,
    mandate_signature_date: '',
    forget_mandate_signature_date: false,
  };

export enum PropertyManagerTypes {
  PERSON = 'PERSON',
  AGENCY = 'AGENCY',
}
export enum AgencyMandateCancellationSteps {
  // TODO = "Je n’ai pas encore commencé les démarches",
  TODO = 'TODO',
  INPROGRESS = 'INPROGRESS',
  DONE = 'DONE',
}
export enum WhenToContactPreviousAgency {
  NOW = 'NOW',
  LATER = 'LATER',
}
export enum WhenToTerminateCurrentMandate {
  ASAP = 'ASAP',
  LATER = 'LATER',
}

export type SelectableCardData<T> = {
  id: T;
  name: T;
  selected: boolean;
  /** <SVGComponent color="${color}" /> */
  SVG: JSX.Element;
  /** <SVGComponent color="${color}" /> */
  selectedSVG: JSX.Element;
  /* tailwindcss classes */
  SVGWidth: string;
};

export const propertyManagerTypesData: SelectableCardData<PropertyManagerTypes>[] =
  [
    {
      id: PropertyManagerTypes.PERSON,
      name: PropertyManagerTypes.PERSON,
      selected: true,
      SVG: <PersonnePhysique color="#636373" />,
      selectedSVG: <PersonnePhysique color="#00b28e" />,
      SVGWidth: 'w-14',
    },
    {
      id: PropertyManagerTypes.AGENCY,
      name: PropertyManagerTypes.AGENCY,
      selected: false,
      SVG: <Company color="#636373" />,
      selectedSVG: <Company color="#00b28e" />,
      SVGWidth: 'w-14',
    },
  ];

export const agencyMandateCancellationStepsData: SelectableCardData<AgencyMandateCancellationSteps>[] =
  [
    {
      id: AgencyMandateCancellationSteps.TODO,
      name: AgencyMandateCancellationSteps.TODO,
      selected: true,
      SVG: <Hourglass color="#636373" />,
      selectedSVG: <Hourglass color="#00b28e" />,
      SVGWidth: 'w-14',
    },
    {
      id: AgencyMandateCancellationSteps.INPROGRESS,
      name: AgencyMandateCancellationSteps.INPROGRESS,
      selected: false,
      SVG: <Envelope color="#636373" />,
      selectedSVG: <Envelope color="#00b28e" />,
      SVGWidth: 'w-14',
    },
    {
      id: AgencyMandateCancellationSteps.DONE,
      name: AgencyMandateCancellationSteps.DONE,
      selected: false,
      SVG: <PersonnePhysique color="#636373" />,
      selectedSVG: <PersonnePhysique color="#00b28e" />,
      SVGWidth: 'w-14',
    },
  ];
export const whenToContactPreviousAgencyData: SelectableCardData<WhenToContactPreviousAgency>[] =
  [
    {
      id: WhenToContactPreviousAgency.NOW,
      name: WhenToContactPreviousAgency.NOW,
      selected: true,
      SVG: <RightLeftArrows color="#636373" />,
      selectedSVG: <RightLeftArrows color="#00b28e" />,
      SVGWidth: 'w-14',
    },
    {
      id: WhenToContactPreviousAgency.LATER,
      name: WhenToContactPreviousAgency.LATER,
      selected: false,
      SVG: <PersonneCalling color="#636373" />,
      selectedSVG: <PersonneCalling color="#00b28e" />,
      SVGWidth: 'w-14',
    },
  ];
export const whenToTerminateCurrentMandateData: SelectableCardData<WhenToTerminateCurrentMandate>[] =
  [
    {
      id: WhenToTerminateCurrentMandate.ASAP,
      name: WhenToTerminateCurrentMandate.ASAP,
      selected: true,
      SVG: <DownArrow color="#636373" />,
      selectedSVG: <DownArrow color="#00b28e" />,
      SVGWidth: 'w-14',
    },
    {
      id: WhenToTerminateCurrentMandate.LATER,
      name: WhenToTerminateCurrentMandate.LATER,
      selected: false,
      SVG: <EndOfContract color="#636373" />,
      selectedSVG: <EndOfContract color="#00b28e" />,
      SVGWidth: 'w-14',
    },
  ];

export const DOCUMENTS_MEDIAS_STATIC_DATA = {
  legal_representatives: {
    SVGIcon: <SVGPasseport />,
    documentName: "Pièce(s) d'identité : Recto et Verso",
    documentFoldeName: '',
  },
  title_deeds: {
    SVGIcon: <SVGAutreDocument />,
    documentName: 'Titre de propriété',
    documentFoldeName: '',
  },
  other_document: {
    SVGIcon: <SVGAutreDocument />,
    documentName: 'Nouveau document',
    documentFoldeName: '',
  },
};

export const fakeProperties = [
  {
    id: 11,
    address: '66 Avenue Des Champs-Élysées, 75008 PARIS',
    surface: 87,
    rent: 1300,
    selfManaged: true,
  },
  {
    id: 2,
    address: 'Champ de Mars, 5 Av. Anatole France, 75007 Paris',
    surface: 87,
    rent: 1300,
    selfManaged: false,
  },
];
