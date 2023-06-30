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
} from "@/public/SVGIcons";

export const INTIAL_PROPERTY_MANAGEMENT_TRANSFER_FORM_DATA = {
  property_manager_type: null,
  agency_name: "",
  agency_address: "",
  agent_fullname: "",
  agent_phone_number: "",
  agent_email: "",
  agency_mandate_cancellation_step: "",
  when_to_contact_previous_agency: "",
  when_to_terminate_current_mandate: "",
  mandate_signature_date: "",
};

export enum PropertyManagerTypes {
  PERSON = "Je gère ce bien moi-même",
  AGENCY = "Je passe par une agence pour ce bien",
}
export enum AgencyMandateCancellationSteps {
  TODO = "Je n’ai pas encore commencé les démarches",
  INPROGRESS = "La résiliation est en cours : j’ai déjà envoyé une lettre recommandée avec AR",
  DONE = "La résiliation est effective : j’ai récupéré tous les documents et ne suis plus lié à cette agence",
}
export enum WhenToContactPreviousAgency {
  NOW = "J’autorise DreamKeys à commencer les démarches de transfert de mon contrat",
  LATER = "Je souhaite prévenir mon agence avant que DreamKeys débute la procédure",
}
export enum WhenToTerminateCurrentMandate {
  ASAP = "Dès que possible",
  LATER = "À la fin de mon mandat actuel",
}

export const propertyManagerTypesData = [
  {
    id: PropertyManagerTypes.PERSON,
    name: PropertyManagerTypes.PERSON,
    selected: true,
    SVG: <PersonnePhysique color="#636373" />,
    selectedSVG: <PersonnePhysique color="#00b28e" />,
    SVGWidth: "w-14",
  },
  {
    id: PropertyManagerTypes.AGENCY,
    name: PropertyManagerTypes.AGENCY,
    selected: false,
    SVG: <Company color="#636373" />,
    selectedSVG: <Company color="#00b28e" />,
    SVGWidth: "w-14",
  },
];
export const agencyMandateCancellationStepsData = [
  {
    id: AgencyMandateCancellationSteps.TODO,
    name: AgencyMandateCancellationSteps.TODO,
    selected: true,
    SVG: <Hourglass color="#636373" />,
    selectedSVG: <Hourglass color="#00b28e" />,
    SVGWidth: "w-14",
  },
  {
    id: AgencyMandateCancellationSteps.INPROGRESS,
    name: AgencyMandateCancellationSteps.INPROGRESS,
    selected: false,
    SVG: <Envelope color="#636373" />,
    selectedSVG: <Envelope color="#00b28e" />,
    SVGWidth: "w-14",
  },
  {
    id: AgencyMandateCancellationSteps.DONE,
    name: AgencyMandateCancellationSteps.DONE,
    selected: false,
    SVG: <PersonnePhysique color="#636373" />,
    selectedSVG: <PersonnePhysique color="#00b28e" />,
    SVGWidth: "w-14",
  },
];
export const whenToContactPreviousAgencyData = [
  {
    id: WhenToContactPreviousAgency.NOW,
    name: WhenToContactPreviousAgency.NOW,
    selected: true,
    SVG: <RightLeftArrows color="#636373" />,
    selectedSVG: <RightLeftArrows color="#00b28e" />,
    SVGWidth: "w-14",
  },
  {
    id: WhenToContactPreviousAgency.LATER,
    name: WhenToContactPreviousAgency.LATER,
    selected: false,
    SVG: <PersonneCalling color="#636373" />,
    selectedSVG: <PersonneCalling color="#00b28e" />,
    SVGWidth: "w-14",
  },
];
export const whenToTerminateCurrentMandateData = [
  {
    id: WhenToTerminateCurrentMandate.ASAP,
    name: WhenToTerminateCurrentMandate.ASAP,
    selected: true,
    SVG: <DownArrow color="#636373" />,
    selectedSVG: <DownArrow color="#00b28e" />,
    SVGWidth: "w-14",
  },
  {
    id: WhenToTerminateCurrentMandate.LATER,
    name: WhenToTerminateCurrentMandate.LATER,
    selected: false,
    SVG: <EndOfContract color="#636373" />,
    selectedSVG: <EndOfContract color="#00b28e" />,
    SVGWidth: "w-14",
  },
];

export const DOCUMENTS_MEDIAS_STATIC_DATA = {
  legal_representatives: {
    SVGIcon: <SVGPasseport />,
    documentName: "Pièce(s) d'identité : Recto et Verso",
    documentFoldeName: "",
  },
  title_deeds: {
    SVGIcon: <SVGAutreDocument />,
    documentName: "Titre de propriété",
    documentFoldeName: "",
  },
  other_document: {
    SVGIcon: <SVGAutreDocument />,
    documentName: "Nouveau document",
    documentFoldeName: "",
  },
};

export const fakeProperties = [
  {
    id: 11,
    address: "66 Avenue Des Champs-Élysées, 75008 PARIS",
    surface: 87,
    rent: 1300,
    selfManaged: true,
  },
  {
    id: 2,
    address: "Champ de Mars, 5 Av. Anatole France, 75007 Paris",
    surface: 87,
    rent: 1300,
    selfManaged: false,
  },
];
