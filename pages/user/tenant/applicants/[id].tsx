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
} from "@/public/SVGIcons";
import { TenantInfosForm } from "@/components/TenantFiles/TenantForms/TenantInfosForm";
import Link from "next/link";

const TenantInfosDetailsPage: NextPage = () => {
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
    trialPeriod: false,
    endDateOfContract: "",
    estimatedCompletionDateOfStudy: "",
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
  const [flatTenantTypes, setFlatTenantTypes] = useState(flatTenantTypesData);
  const [flatTenantSituations, setFlatTenantSituations] = useState(flatTenantSituationsData);
  const [flatTenantNationalities, setFlatTenantNationalities] = useState(flatTenantNationalitiesData);
  const [tenantResidencePermitDurations, setTenantResidencePermitDurations] = useState(tenantResidencePermitDurationsData);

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
    }
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (flatTenantTypes[0].selected) {
      console.log("formDataPhysicalPerson: ", formDataPhysicalPerson);
    } else if (flatTenantTypes[1].selected) {
      console.log("formDataCompany: ", formDataCompany);
    }
  }

  function handleOnSelectableCardClick(cardType, cardId) {
    switch (cardType) {
      case (cardType = "flatTenantType"):
        setFlatTenantTypes((prevState) => {
          const newState = prevState.map((flatTenantType) => {
            if (flatTenantType.id === cardId) {
              return {
                ...flatTenantType,
                selected: !flatTenantType.selected,
              };
            } else {
              return {
                ...flatTenantType,
                selected: false,
              };
            }
          });

          return newState;
        });
      case (cardType = "flatTenantSituation"):
        setFlatTenantSituations((prevState) => {
          const newState = prevState.map((flatTenantSituations) => {
            if (flatTenantSituations.id === cardId) {
              return {
                ...flatTenantSituations,
                selected: !flatTenantSituations.selected,
              };
            } else {
              return {
                ...flatTenantSituations,
                selected: false,
              };
            }
          });

          return newState;
        });
      case (cardType = "flatTenantNationality"):
        setFlatTenantNationalities((prevState) => {
          const newState = prevState.map((flatTenantNationality) => {
            if (flatTenantNationality.id === cardId) {
              return {
                ...flatTenantNationality,
                selected: !flatTenantNationality.selected,
              };
            } else {
              return {
                ...flatTenantNationality,
                selected: false,
              };
            }
          });

          return newState;
        });
      case (cardType = "tenantResidencePermitDuration"):
        setTenantResidencePermitDurations((prevState) => {
          const newState = prevState.map((tenantResidencePermitDuration) => {
            if (tenantResidencePermitDuration.id === cardId) {
              return {
                ...tenantResidencePermitDuration,
                selected: !tenantResidencePermitDuration.selected,
              };
            } else {
              return {
                ...tenantResidencePermitDuration,
                selected: false,
              };
            }
          });

          return newState;
        });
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

        <TenantInfosForm
          formDataPhysicalPerson={formDataPhysicalPerson}
          formDataCompany={formDataCompany}
          flatTenantTypes={flatTenantTypes}
          flatTenantSituations={flatTenantSituations}
          flatTenantNationalities={flatTenantNationalities}
          tenantResidencePermitDurations={tenantResidencePermitDurations}
          handleChange={handleChange}
          handleOnSelectableCardClick={handleOnSelectableCardClick}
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

export default TenantInfosDetailsPage;

const flatTenantTypesData = [
  {
    id: "flatTenantType1",
    name: "Personne physique",
    selected: true,
    SVG: <PersonnePhysique color="#636373" />,
    selectedSVG: <PersonnePhysique color="#00b28e" />,
    SVGWidth: "w-14",
  },
  {
    id: "flatTenantType2",
    name: "Société",
    selected: false,
    SVG: <Company color="#636373" />,
    selectedSVG: <Company color="#00b28e" />,
    SVGWidth: "w-14",
  },
];

const flatTenantSituationsData = [
  {
    id: "flatTenantSituation1",
    name: "Locataire de son logement",
    selected: true,
    SVG: <LocataireDeSonLogement color="#636373" />,
    selectedSVG: <LocataireDeSonLogement color="#00b28e" />,
    SVGWidth: "w-24",
  },
  {
    id: "flatTenantSituation2",
    name: "Propriétaire de son logement",
    selected: false,
    SVG: <PropriétaireDeSonLogement color="#636373" />,
    selectedSVG: <PropriétaireDeSonLogement color="#00b28e" />,
    SVGWidth: "w-20",
  },
  {
    id: "flatTenantSituation3",
    name: "Hébergé.e gratuitement",
    selected: false,
    SVG: <HebergeGratuitement color="#636373" />,
    selectedSVG: <HebergeGratuitement color="#00b28e" />,
    SVGWidth: "w-20",
  },
];

const flatTenantNationalitiesData = [
  {
    id: "flatTenantNationality1",
    name: "Pays de l'UE",
    selected: true,
    SVG: <UECountry color="#636373" />,
    selectedSVG: <UECountry color="#00b28e" />,
    SVGWidth: "w-20",
  },
  {
    id: "flatTenantNationality2",
    name: "Autre pays",
    selected: false,
    SVG: <OtherCountry color="#636373" />,
    selectedSVG: <OtherCountry color="#00b28e" />,
    SVGWidth: "w-20",
  },
];

const tenantResidencePermitDurationsData = [
  {
    id: "tenantResidencePermitDuration1",
    name: "Moins de 6 mois",
    selected: true,
    SVG: <CalendarOne color="#636373" />,
    selectedSVG: <CalendarOne color="#00b28e" />,
    SVGWidth: "w-14",
  },
  {
    id: "tenantResidencePermitDuration2",
    name: "Plus de 6 mois",
    selected: false,
    SVG: <CalendarTwo color="#636373" />,
    selectedSVG: <CalendarTwo color="#00b28e" />,
    SVGWidth: "w-14",
  },
];
