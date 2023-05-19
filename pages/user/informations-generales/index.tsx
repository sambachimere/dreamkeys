import { useState } from "react";
import type { NextPage } from "next";

import { AuthGuard } from "@/layouts/AuthGuard";
import {
  SVGLocataireSeul,
  SVGCouple,
  SVGFamille,
  SVGColocation,
  DownArrow,
  DoubleRightArrow,
  HalfCircleArrow,
  HalfCircleArrowPlus,
  CalendarOne,
  CalendarTwo,
  CalendarThree,
  CalendarFour,
} from "@/public/SVGIcons";

const UserInformationsGeneralesPage: NextPage = () => {
  const [flatTenantTypes, setFlatTenantTypes] = useState(flatTenantTypesData);
  const [moveInPeriods, setMoveInPeriods] = useState(moveInPeriodsData);
  const [leaseDurations, setLeaseDurations] = useState(leaseDurationsData);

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
      case (cardType = "moveInPeriod"):
        setMoveInPeriods((prevState) => {
          const newState = prevState.map((moveInPeriod) => {
            if (moveInPeriod.id === cardId) {
              return {
                ...moveInPeriod,
                selected: !moveInPeriod.selected,
              };
            } else {
              return {
                ...moveInPeriod,
                selected: false,
              };
            }
          });

          return newState;
        });
      case (cardType = "leaseDuration"):
        setLeaseDurations((prevState) => {
          const newState = prevState.map((leaseDuration) => {
            if (leaseDuration.id === cardId) {
              return {
                ...leaseDuration,
                selected: !leaseDuration.selected,
              };
            } else {
              return {
                ...leaseDuration,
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
      <div className="m-5 space-y-10">
        <h1 className="text-5xl font-semibold">Informations générales</h1>

        <div className="space-y-5">
          <h3 className="text-xl">Qui occupera le logement ?</h3>
          <div className="grid grid-cols-4 gap-10 pb-5">
            {flatTenantTypes.map((flatTenantType) => (
              <SelectableCard
                key={flatTenantType.id}
                handleOnCardClick={() => handleOnSelectableCardClick("flatTenantType", flatTenantType.id)}
                name={flatTenantType.name}
                selected={flatTenantType.selected}
                SVGWidth={flatTenantType.SVGWidth}
              >
                {flatTenantType.selected ? flatTenantType.selectedSVG : flatTenantType.SVG}
              </SelectableCard>
            ))}
          </div>
          <hr />
          <h3 className="text-xl">Quand souhaitez-vous emménager ?</h3>
          <p>
            Merci de prévoir une une date hors week-end, afin qu’un agent Flatlooker soit disponible pour vous accueillir le jour
            de l’emménagement.
          </p>
          <div className="grid grid-cols-4 gap-10 pb-5">
            {moveInPeriods.map((moveInPeriod) => (
              <SelectableCard
                key={moveInPeriod.id}
                handleOnCardClick={() => handleOnSelectableCardClick("moveInPeriod", moveInPeriod.id)}
                name={moveInPeriod.name}
                selected={moveInPeriod.selected}
                SVGWidth={moveInPeriod.SVGWidth}
              >
                {moveInPeriod.selected ? moveInPeriod.selectedSVG : moveInPeriod.SVG}
              </SelectableCard>
            ))}
          </div>
          <hr />
          <h3 className="text-xl">Combien de temps souhaitez-vous rester dans votre nouveau logement ?</h3>
          <p>
            Votre réponse ne constitue pas un engagement : cette estimation nous permet d’en savoir plus sur votre projet de vie
            et de location.
          </p>
          <div className="grid grid-cols-4 gap-10 pb-5">
            {leaseDurations.map((leaseDuration) => (
              <SelectableCard
                key={leaseDuration.id}
                handleOnCardClick={() => handleOnSelectableCardClick("leaseDuration", leaseDuration.id)}
                name={leaseDuration.name}
                selected={leaseDuration.selected}
                SVGWidth={leaseDuration.SVGWidth}
              >
                {leaseDuration.selected ? leaseDuration.selectedSVG : leaseDuration.SVG}
              </SelectableCard>
            ))}
          </div>
        </div>
      </div>
    </AuthGuard>
  );
};

export default UserInformationsGeneralesPage;

function SelectableCard({ handleOnCardClick, children, name, selected, SVGWidth }) {
  return (
    <div
      onClick={handleOnCardClick}
      className={`border ${
        selected ? "border-greenDK text-greenDK" : "border-dashed border-grayDK "
      }  rounded-[8px] flex flex-col items-center justify-center p-10 cursor-pointer h-48`}
    >
      <div className={`${SVGWidth}`}>{children}</div>
      <p>{name}</p>
    </div>
  );
}

const flatTenantTypesData = [
  {
    id: "flatTenantType1",
    name: "Locataire seul",
    selected: true,
    SVG: <SVGLocataireSeul color="#636373" />,
    selectedSVG: <SVGLocataireSeul color="#00b28e" />,
    SVGWidth: "w-5",
  },
  {
    id: "flatTenantType2",
    name: "Couple (sans enfants)",
    selected: false,
    SVG: <SVGCouple color="#636373" />,
    selectedSVG: <SVGCouple color="#00b28e" />,
    SVGWidth: "w-9",
  },
  {
    id: "flatTenantType3",
    name: "Famille",
    selected: false,
    SVG: <SVGFamille color="#636373" />,
    selectedSVG: <SVGFamille color="#00b28e" />,
    SVGWidth: "w-16",
  },
  {
    id: "flatTenantType4",
    name: "Colocation",
    selected: false,
    SVG: <SVGColocation color="#636373" />,
    selectedSVG: <SVGColocation color="#00b28e" />,
    SVGWidth: "w-[93px]",
  },
];

const moveInPeriodsData = [
  {
    id: "moveInPeriod1",
    name: "Moins d'une semaine",
    selected: true,
    SVG: <DownArrow color="#636373" />,
    selectedSVG: <DownArrow color="#00b28e" />,
    SVGWidth: "w-10",
  },
  {
    id: "moveInPeriod2",
    name: "Une à deux semaine",
    selected: false,
    SVG: <DoubleRightArrow color="#636373" />,
    selectedSVG: <DoubleRightArrow color="#00b28e" />,
    SVGWidth: "w-14",
  },
  {
    id: "moveInPeriod3",
    name: "D'ici un mois",
    selected: false,
    SVG: <HalfCircleArrow color="#636373" />,
    selectedSVG: <HalfCircleArrow color="#00b28e" />,
    SVGWidth: "w-24",
  },
  {
    id: "moveInPeriod4",
    name: "Plus d'un mois",
    selected: false,
    SVG: <HalfCircleArrowPlus color="#636373" />,
    selectedSVG: <HalfCircleArrowPlus color="#00b28e" />,
    SVGWidth: "w-[50px]",
  },
];

const leaseDurationsData = [
  {
    id: "leaseDuration1",
    name: "Moins de 6 mois",
    selected: true,
    SVG: <CalendarOne color="#636373" />,
    selectedSVG: <CalendarOne color="#00b28e" />,
    SVGWidth: "w-12",
  },
  {
    id: "leaseDuration2",
    name: "6 à 12 mois",
    selected: false,
    SVG: <CalendarTwo color="#636373" />,
    selectedSVG: <CalendarTwo color="#00b28e" />,
    SVGWidth: "w-12",
  },
  {
    id: "leaseDuration3",
    name: "12 à 36 mois",
    selected: false,
    SVG: <CalendarThree color="#636373" />,
    selectedSVG: <CalendarThree color="#00b28e" />,
    SVGWidth: "w-14",
  },
  {
    id: "leaseDuration4",
    name: "Plus de 3 ans",
    selected: false,
    SVG: <CalendarFour color="#636373" />,
    selectedSVG: <CalendarFour color="#00b28e" />,
    SVGWidth: "w-[80px]",
  },
];
