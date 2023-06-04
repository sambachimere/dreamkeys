import { useState } from "react";
import type { NextPage } from "next";

import { AuthGuard } from "@/layouts/AuthGuard";
import {
  CalendarOne,
  CalendarTwo,
  Company,
  HebergeGratuitement,
  LocataireDeSonLogement,
  OtherCountry,
  PersonnePhysique,
  PropriétaireDeSonLogement,
  UECountry,
  VisaleGarantme,
} from "@/public/SVGIcons";
import { AddNewGuarantorForm } from "@/components/TenantFiles/AddNewGuarantorForms/AddNewGuarantorForm";
import Link from "next/link";

const AddNewGuarantorPage: NextPage = () => {
  const [formDataPhysicalPerson, setformDataPhysicalPerson] = useState({
    firstName: "",
    lastName: "",
    email: "",
    tel: "",
    placeOfBirth: "",
    dateOfBirth: "",
    situationProfessionnelle: "",
    currentJobStartingDate: "",
    netMonthlyIncome: 0,
    jobTitle: "",
    companyName: "",
    endDateOfContract: "",
    estimatedCompletionDateOfStudy: "",
    trialPeriod: false,
    moreInfos: "",
  });
  const [formDataCompany, setformDataCompany] = useState({
    companyName: "",
    RCSNumber: "",
    email: "",
    tel: "",
    dateOfCreation: "",
    moreInfos: "",
  });
  const [formDataThirdParty, setformDataThirdParty] = useState({
    thirdPartyName: "",
    contractReference: "",
    moreInfos: "",
  });
  const [flatGuarantorTypes, setflatGuarantorTypes] = useState(flatGuarantorTypesData);
  const [flatGuarantorSituations, setflatGuarantorSituations] = useState(flatGuarantorSituationsData);
  const [flatGuarantorNationalities, setflatGuarantorNationalities] = useState(flatGuarantorNationalitiesData);
  const [guarantorResidencePermitDurations, setGuarantorResidencePermitDurations] = useState(
    guarantorResidencePermitDurationsData
  );
  const [tenants, setTenants] = useState([
    {
      id: "tenant1",
      name: "Samba Diaw",
      selected: false,
    },
  ]);

  function handleChange(e, guarantorType) {
    const { name, value, id } = e.target;

    if (guarantorType === "physicalPerson") {
      if (id === "trialPeriod") {
        return setformDataPhysicalPerson((prevformDataPhysicalPerson) => ({
          ...prevformDataPhysicalPerson,
          trialPeriod: !prevformDataPhysicalPerson.trialPeriod,
        }));
      }
      setformDataPhysicalPerson((prevformDataPhysicalPerson) => ({
        ...prevformDataPhysicalPerson,
        [name]: value,
      }));
    } else if (guarantorType === "company") {
      setformDataCompany((prevformDataCompany) => ({
        ...prevformDataCompany,
        [name]: value,
      }));
    } else if (guarantorType === "thirdParty") {
      setformDataThirdParty((prevformDataThirdParty) => ({
        ...prevformDataThirdParty,
        [name]: value,
      }));
    }
  }

  function handleOnSelectableCardClick(cardType, cardId) {
    switch (cardType) {
      case (cardType = "flatGuarantorType"):
        setflatGuarantorTypes((prevState) => {
          const newState = prevState.map((flatGuarantorType) => {
            if (flatGuarantorType.id === cardId) {
              return {
                ...flatGuarantorType,
                selected: !flatGuarantorType.selected,
              };
            } else {
              return {
                ...flatGuarantorType,
                selected: false,
              };
            }
          });

          return newState;
        });
      case (cardType = "flatGuarantorSituation"):
        setflatGuarantorSituations((prevState) => {
          const newState = prevState.map((flatGuarantorSituations) => {
            if (flatGuarantorSituations.id === cardId) {
              return {
                ...flatGuarantorSituations,
                selected: !flatGuarantorSituations.selected,
              };
            } else {
              return {
                ...flatGuarantorSituations,
                selected: false,
              };
            }
          });

          return newState;
        });
      case (cardType = "flatGuarantorNationality"):
        setflatGuarantorNationalities((prevState) => {
          const newState = prevState.map((flatGuarantorNationality) => {
            if (flatGuarantorNationality.id === cardId) {
              return {
                ...flatGuarantorNationality,
                selected: !flatGuarantorNationality.selected,
              };
            } else {
              return {
                ...flatGuarantorNationality,
                selected: false,
              };
            }
          });

          return newState;
        });
      case (cardType = "guarantorResidencePermitDuration"):
        setGuarantorResidencePermitDurations((prevState) => {
          const newState = prevState.map((guarantorResidencePermitDuration) => {
            if (guarantorResidencePermitDuration.id === cardId) {
              return {
                ...guarantorResidencePermitDuration,
                selected: !guarantorResidencePermitDuration.selected,
              };
            } else {
              return {
                ...guarantorResidencePermitDuration,
                selected: false,
              };
            }
          });

          return newState;
        });
      case (cardType = "tenant"):
        setTenants((prevState) => {
          const newState = prevState.map((tenant) => {
            if (tenant.id === cardId) {
              return {
                ...tenant,
                selected: !tenant.selected,
              };
            } else {
              return {
                ...tenant,
                selected: false,
              };
            }
          });

          return newState;
        });
    }
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (flatGuarantorTypes[0].selected) {
      console.log("formDataPhysicalPerson: ", formDataPhysicalPerson);
    } else if (flatGuarantorTypes[1].selected) {
      console.log("formDataCompany: ", formDataCompany);
    } else if (flatGuarantorTypes[2].selected) {
      console.log("formDataThirdParty: ", formDataThirdParty);
    }
  }

  return (
    <AuthGuard>
      <div className="mb-36 m-5 space-y-10">
        <div className="space-y-3">
          <Link href="/user/tenant/applicants" className="text-grayDK">
            ← Revenir à mon dossier locatif
          </Link>
          <h1 className="text-5xl font-semibold">Informations</h1>
          <p className="text-2xl text-greenDK">Mes informations complémentaires</p>
        </div>

        <AddNewGuarantorForm
          formDataPhysicalPerson={formDataPhysicalPerson}
          formDataCompany={formDataCompany}
          formDataThirdParty={formDataThirdParty}
          flatGuarantorTypes={flatGuarantorTypes}
          flatGuarantorSituations={flatGuarantorSituations}
          flatGuarantorNationalities={flatGuarantorNationalities}
          guarantorResidencePermitDurations={guarantorResidencePermitDurations}
          tenants={tenants}
          handleOnSelectableCardClick={handleOnSelectableCardClick}
          handleChange={handleChange}
          handleSubmit={handleSubmit}
        />

        <div className="z-50 fixed bottom-0 lg:left-72 bg-white border-t w-full h-28 flex items-center pl-10">
          <button onClick={handleSubmit} className="px-4 py-2 bg-greenDK text-white rounded-full">
            Enregistrer mes informations
          </button>
        </div>
      </div>
    </AuthGuard>
  );
};
export default AddNewGuarantorPage;

// STATIC DATA
const flatGuarantorTypesData = [
  {
    id: "flatGuarantorType1",
    name: "Personne physique",
    selected: false,
    SVG: <PersonnePhysique color="#636373" />,
    selectedSVG: <PersonnePhysique color="#00b28e" />,
    SVGWidth: "w-14",
  },
  {
    id: "flatGuarantorType2",
    name: "Société",
    selected: false,
    SVG: <Company color="#636373" />,
    selectedSVG: <Company color="#00b28e" />,
    SVGWidth: "w-14",
  },
  {
    id: "flatGuarantorType3",
    name: "Visale / Garantme",
    selected: false,
    SVG: <VisaleGarantme color="#636373" />,
    selectedSVG: <VisaleGarantme color="#00b28e" />,
    SVGWidth: "w-24",
  },
];

const flatGuarantorSituationsData = [
  {
    id: "flatGuarantorSituation1",
    name: "Locataire de son logement",
    selected: true,
    SVG: <LocataireDeSonLogement color="#636373" />,
    selectedSVG: <LocataireDeSonLogement color="#00b28e" />,
    SVGWidth: "w-24",
  },
  {
    id: "flatGuarantorSituation2",
    name: "Propriétaire de son logement",
    selected: false,
    SVG: <PropriétaireDeSonLogement color="#636373" />,
    selectedSVG: <PropriétaireDeSonLogement color="#00b28e" />,
    SVGWidth: "w-20",
  },
  {
    id: "flatGuarantorSituation3",
    name: "Hébergé.e gratuitement",
    selected: false,
    SVG: <HebergeGratuitement color="#636373" />,
    selectedSVG: <HebergeGratuitement color="#00b28e" />,
    SVGWidth: "w-20",
  },
];

const flatGuarantorNationalitiesData = [
  {
    id: "flatGuarantorNationality1",
    name: "Pays de l'UE",
    selected: true,
    SVG: <UECountry color="#636373" />,
    selectedSVG: <UECountry color="#00b28e" />,
    SVGWidth: "w-20",
  },
  {
    id: "flatGuarantorNationality2",
    name: "Autre pays",
    selected: false,
    SVG: <OtherCountry color="#636373" />,
    selectedSVG: <OtherCountry color="#00b28e" />,
    SVGWidth: "w-20",
  },
];

const guarantorResidencePermitDurationsData = [
  {
    id: "guarantorResidencePermitDuration1",
    name: "Moins de 6 mois",
    selected: true,
    SVG: <CalendarOne color="#636373" />,
    selectedSVG: <CalendarOne color="#00b28e" />,
    SVGWidth: "w-14",
  },
  {
    id: "guarantorResidencePermitDuration2",
    name: "Plus de 6 mois",
    selected: false,
    SVG: <CalendarTwo color="#636373" />,
    selectedSVG: <CalendarTwo color="#00b28e" />,
    SVGWidth: "w-14",
  },
];
