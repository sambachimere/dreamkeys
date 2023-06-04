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
import { ChevronRightIcon, ChevronDownIcon, PlusCircleIcon, MinusCircleIcon } from "@heroicons/react/24/outline";
import { SelectableCard } from "@/components/UI/SelectableCard";
import { PreviousLandlordForm } from "@/components/UI/PreviousLandlordForm";

const UserInformationsGeneralesPage: NextPage = () => {
  const [flatTenantTypes, setFlatTenantTypes] = useState(flatTenantTypesData);
  const [moveInPeriods, setMoveInPeriods] = useState(moveInPeriodsData);
  const [leaseDurations, setLeaseDurations] = useState(leaseDurationsData);
  const [landlordTypes, setLandlordTypes] = useState(landlordTypesData);
  const [lastHousingAddress, setLastHousingAddress] = useState("");
  const [lastLandlord, setLastLandlord] = useState(false);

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
      case (cardType = "landlord"):
        setLandlordTypes((prevState) => {
          const newState = prevState.map((landlordType) => {
            if (landlordType.id === cardId) {
              return {
                ...landlordType,
                selected: !landlordType.selected,
              };
            } else {
              return {
                ...landlordType,
                selected: false,
              };
            }
          });

          return newState;
        });
    }
  }

  function handleMathematicalOperation(number, operationType) {
    switch (operationType) {
      case (operationType = "plus"):
        return Math.min(Math.max(parseInt(number), 2), 100) + 1;
      case (operationType = "minus"):
        return Math.min(Math.max(parseInt(number), 2), 100) - 1;
    }
  }
  function handleFlatTenantsNumber(adult, mathematicalOperation) {
    setFlatTenantTypes((prevState: any) => {
      const newState = prevState.map((flatTenantType) => {
        if (flatTenantType.name === "Famille" && adult === true) {
          return {
            ...flatTenantType,
            numberOfAdults: handleMathematicalOperation(flatTenantType.numberOfAdults, mathematicalOperation),
          };
        } else if (flatTenantType.name === "Famille" && adult === false) {
          return {
            ...flatTenantType,
            numberOfChildren: handleMathematicalOperation(flatTenantType.numberOfChildren, mathematicalOperation),
          };
        } else if (flatTenantType.name === "Colocation") {
          return {
            ...flatTenantType,
            numberOfFlatmates: handleMathematicalOperation(flatTenantType.numberOfFlatmates, mathematicalOperation),
          };
        } else {
          return flatTenantType;
        }
      });

      return newState;
    });
  }

  function handleChange(e, dataType) {
    const { name, value, id } = e.target;

    if (dataType === "flatTenantType") {
    } else if (dataType === "moveInPeriod") {
    } else if (dataType === "leaseDuration") {
    } else if (dataType === "landlord") {
    } else if (dataType === "lastHousingAddress") {
      setLastHousingAddress(value);
    } else if (dataType === "previousLandlord") {
      setLandlordTypes((prevFormData) => ({
        ...prevFormData,
        [name]: value,
      }));
    }
  }

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(lastHousingAddress);
  };

  return (
    <AuthGuard>
      <div className="m-5 space-y-10 mb-36">
        <h1 className="text-5xl font-semibold">Informations générales</h1>

        <div className="space-y-5">
          <h3 className="text-xl">Qui occupera le logement ?</h3>
          <div className="grid grid-cols-4 gap-10 pb-5">
            {flatTenantTypes.map((flatTenantType) => (
              <div className="">
                <SelectableCard
                  key={flatTenantType.id}
                  handleOnCardClick={() => handleOnSelectableCardClick("flatTenantType", flatTenantType.id)}
                  name={flatTenantType.name}
                  selected={flatTenantType.selected}
                  SVGWidth={flatTenantType.SVGWidth}
                >
                  {flatTenantType.selected ? flatTenantType.selectedSVG : flatTenantType.SVG}
                </SelectableCard>
                {flatTenantType.name === "Famille" && flatTenantType.selected && (
                  <FamilyNumberOfTenants
                    flatTenantType={flatTenantType}
                    handleOnSubtractNumOfAdultsClick={() => handleFlatTenantsNumber(true, "minus")}
                    handleOnAddNumOfAdultsClick={() => handleFlatTenantsNumber(true, "plus")}
                    handleOnSubtractNumOfChildrenClick={() => handleFlatTenantsNumber(false, "minus")}
                    handleOnAddNumOfChildrenClick={() => handleFlatTenantsNumber(false, "plus")}
                  />
                )}
                {flatTenantType.name === "Colocation" && flatTenantType.selected && (
                  <NumberOfFlatmates
                    flatTenantType={flatTenantType}
                    handleOnSubtractClick={() => handleFlatTenantsNumber(true, "minus")}
                    handleOnAddClick={() => handleFlatTenantsNumber(true, "plus")}
                  />
                )}
              </div>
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
          {moveInPeriods[3].selected && (
            <div className="pb-5">
              <div className="border border-grayDK p-5 w-full">
                <p>Si vous souhaitez emménager dans plus d’un mois, votre candidature ne sera pas traitée en priorité.</p>
              </div>
            </div>
          )}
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
          <hr />
          <h3 className="text-xl">Quelle est la ville de votre précédent logement ?</h3>
          <div className="pb-5">
            <input
              type="text"
              name="firstName"
              value={lastHousingAddress}
              onChange={(e) => handleChange(e, "lastHousingAddress")}
              className="rounded-full w-full border border-greenDK"
            />
          </div>
          <hr />
          <h3 className="text-xl">Qui était votre précédent bailleur ?</h3>
          <p>
            Les informations sur votre précédent bailleur (en charge de la gestion et du loyer du logement) seront utiles pour
            appuyer votre candidature à la location d’un logement. Nous pourrons éventuellement entrer en contact avec ce bailleur
            pour vérifier la solidité de votre profil.
          </p>
          <div
            onClick={() => setLastLandlord(!lastLandlord)}
            className="flex items-center space-x-1 text-orangeDK cursor-pointer"
          >
            {lastLandlord ? (
              <ChevronDownIcon className="h-6 w-6" aria-hidden="true" />
            ) : (
              <ChevronRightIcon className="h-6 w-6" aria-hidden="true" />
            )}
            <p className="underline">Renseigner les coordonnées de mon bailleur</p>
          </div>
          {lastLandlord ? (
            <>
              <div className="grid grid-cols-4 gap-10 pb-5">
                {landlordTypes.map((landlordType) => (
                  <SelectableCard
                    key={landlordType.id}
                    handleOnCardClick={() => handleOnSelectableCardClick("landlord", landlordType.id)}
                    name={landlordType.name}
                    selected={landlordType.selected}
                    SVGWidth={landlordType.SVGWidth}
                  >
                    {landlordType.selected ? landlordType.selectedSVG : landlordType.SVG}
                  </SelectableCard>
                ))}
              </div>
              <PreviousLandlordForm
                previousLandlordformData={landlordTypes}
                handlePreviousLandlordFormChange={(e) => handleChange(e, "previousLandlordformData")}
              />
            </>
          ) : null}
        </div>
      </div>
      <div className="z-50 fixed bottom-0 lg:left-72 bg-white border-t w-full h-28 flex items-center pl-10">
        <button onClick={handleSubmit} className="px-4 py-2 bg-greenDK text-white rounded-full">
          Enregistrer mes informations
        </button>
      </div>
    </AuthGuard>
  );
};

export default UserInformationsGeneralesPage;

function FamilyNumberOfTenants({
  flatTenantType,
  handleOnSubtractNumOfAdultsClick,
  handleOnAddNumOfAdultsClick,
  handleOnSubtractNumOfChildrenClick,
  handleOnAddNumOfChildrenClick,
}) {
  return (
    <div className="shadow-shadowDK rounded-[8px] text-center mt-5 p-10 space-y-5">
      <div className="space-y-2">
        <p className="text-lg">Nombre d'adultes</p>
        <div className="flex items-center justify-center space-x-2">
          <MinusCircleIcon
            onClick={handleOnSubtractNumOfAdultsClick}
            className="text-greenDK h-10 w-10 cursor-pointer"
            aria-hidden="true"
          />
          <div className="w-[120px] relative flex items-center">
            <input
              className="w-full rounded-full border-grayDK px-5 font-bold"
              min="0"
              max="100"
              type="number"
              name="numberOfAdults"
              value={flatTenantType.numberOfAdults}
            />
            <p className="absolute left-[40px]">adulte(s)</p>
          </div>
          <PlusCircleIcon
            onClick={handleOnAddNumOfAdultsClick}
            className="text-greenDK h-10 w-10 cursor-pointer"
            aria-hidden="true"
          />
        </div>
      </div>
      <div className="space-y-2">
        <p className="text-lg">Nombre d'enfants</p>
        <div className="flex items-center justify-center space-x-2">
          <MinusCircleIcon
            onClick={handleOnSubtractNumOfChildrenClick}
            className="text-greenDK h-10 w-10 cursor-pointer"
            aria-hidden="true"
          />
          <div className="w-[120px] relative flex items-center">
            <input
              className="w-full rounded-full border-grayDK px-5 font-bold"
              min="0"
              max="100"
              type="number"
              name="numberOfChildren"
              value={flatTenantType.numberOfChildren}
            />
            <p className="absolute left-[40px]">enfant(s)</p>
          </div>
          <PlusCircleIcon
            onClick={handleOnAddNumOfChildrenClick}
            className="text-greenDK h-10 w-10 cursor-pointer"
            aria-hidden="true"
          />
        </div>
      </div>
    </div>
  );
}

function NumberOfFlatmates({ flatTenantType, handleOnSubtractClick, handleOnAddClick }) {
  return (
    <div className="shadow-shadowDK rounded-[8px] text-center mt-5 p-10 space-y-5">
      <div className="space-y-2">
        <p className="text-lg">Nombre de colocataires</p>
        <div className="flex items-center justify-center space-x-2">
          <MinusCircleIcon onClick={handleOnSubtractClick} className="text-greenDK h-10 w-10 cursor-pointer" aria-hidden="true" />
          <div className="w-[120px] relative flex items-center">
            <input
              className="w-full rounded-full border-grayDK px-5 font-bold"
              min="0"
              max="100"
              type="number"
              name="numberOfFlatmates"
              value={flatTenantType.numberOfFlatmates}
            />
            <p className="absolute left-[40px]">coloc.</p>
          </div>
          <PlusCircleIcon onClick={handleOnAddClick} className="text-greenDK h-10 w-10 cursor-pointer" aria-hidden="true" />
        </div>
      </div>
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
    numberOfAdults: 2,
    numberOfChildren: 3,
  },
  {
    id: "flatTenantType4",
    name: "Colocation",
    selected: false,
    SVG: <SVGColocation color="#636373" />,
    selectedSVG: <SVGColocation color="#00b28e" />,
    SVGWidth: "w-[93px]",
    numberOfFlatmates: 2,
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
    SVGWidth: "w-[110px]",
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

const landlordTypesData = [
  {
    id: "landlordType1",
    name: "Un proche",
    selected: true,
    SVG: <CalendarOne color="#636373" />,
    selectedSVG: <CalendarOne color="#00b28e" />,
    SVGWidth: "w-12",
  },
  {
    id: "landlordType2",
    name: "Une agence",
    selected: false,
    SVG: <CalendarTwo color="#636373" />,
    selectedSVG: <CalendarTwo color="#00b28e" />,
    SVGWidth: "w-12",
  },
  {
    id: "landlordType3",
    name: "Une propriétaire particulier",
    selected: false,
    SVG: <CalendarThree color="#636373" />,
    selectedSVG: <CalendarThree color="#00b28e" />,
    SVGWidth: "w-14",
  },
];
