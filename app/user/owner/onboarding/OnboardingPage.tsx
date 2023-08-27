"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

import { SelectableCard } from "@/components/UI/SelectableCard";
import {
  userTypesData,
  propertyStatesData,
  tenantSearchData,
  housingOrRoomRentingData,
  homesManagersData,
} from "@/utils/OwnerOnboardingUtils";
import { TenantSearch } from "@/types/database/OwnerOnboarding/TenantSearch";
import { HousingOrRoomRenting } from "@/types/database/OwnerOnboarding/HousingOrRoomRenting";
import { UserTypes } from "@/types/database/UserTypes";
import { NumOfProperties } from "@/types/database/OwnerOnboarding/NumOfProperties";
import { Toggler } from "@/components/UI/Toggler";
import { PropertyStates } from "@/types/database/OwnerOnboarding/PropertyStates";
import { SaveFormButton } from "@/components/UI/SaveFormButton";
import { MinusCircleIcon, PlusCircleIcon } from "@heroicons/react/24/outline";

export function OnboardingPage({ session }) {
  const router = useRouter();

  const [multipleProperties, setMultipleProperties] = useState(false);
  const [numOfProperties, setNumOfProperties] = useState(0);
  const [pinelProperty, setPinelProperty] = useState(false);

  // Applicant selectable cards data
  const [numberOfRooms, setNumberOfRooms] = useState(1);
  const [userTypes, setUserTypes] = useState(userTypesData);
  const [propertyStates, setPropertyStates] = useState(propertyStatesData);
  const [housingOrRoomRenting, setHousingOrRoomRenting] = useState(housingOrRoomRentingData);
  const [tenantSearch, setTenantSearch] = useState(tenantSearchData);
  const [homesManagers, setHomesManagers] = useState(homesManagersData);
  const [onboardingStep, setOnboardingStep] = useState({ step: 1, maxSteps: 3 });

  function handleOnSelectableCardClick(cardType, cardId) {
    switch (cardType) {
      case (cardType = "userType"):
        setUserTypes((prevState) => {
          const newState = prevState.map((userType) => {
            // if (rentalComposition.id === cardId) {
            //   setCurrentTenantFile((prevForm) => ({
            //     ...prevForm,
            //     rental_composition: rentalComposition.name,
            //   }));
            // }
            return {
              ...userType,
              selected: userType.id === cardId ? !userType.selected : false,
            };
          });

          return newState;
        });
      case (cardType = "propertyStates"):
        setPropertyStates((prevState) => {
          const newState = prevState.map((propertyState) => {
            // if (moveInPeriod.id === cardId) {
            //   setCurrentTenantFile((prevForm) => ({
            //     ...prevForm,
            //     prefered_move_in_timescope: moveInPeriod.name,
            //   }));
            // }
            return {
              ...propertyState,
              selected: propertyState.id === cardId ? !propertyState.selected : false,
            };
          });

          return newState;
        });
      case (cardType = "housingOrRoomRenting"):
        setHousingOrRoomRenting((prevState) => {
          const newState = prevState.map((housingOrRoomRenting) => {
            // if (moveInPeriod.id === cardId) {
            //   setCurrentTenantFile((prevForm) => ({
            //     ...prevForm,
            //     prefered_move_in_timescope: moveInPeriod.name,
            //   }));
            // }
            return {
              ...housingOrRoomRenting,
              selected: housingOrRoomRenting.id === cardId ? !housingOrRoomRenting.selected : false,
            };
          });

          return newState;
        });
      case (cardType = "tenantSearch"):
        setTenantSearch((prevState) => {
          const newState = prevState.map((tenantSearch) => {
            // if (moveInPeriod.id === cardId) {
            //   setCurrentTenantFile((prevForm) => ({
            //     ...prevForm,
            //     prefered_move_in_timescope: moveInPeriod.name,
            //   }));
            // }
            return {
              ...tenantSearch,
              selected: tenantSearch.id === cardId ? !tenantSearch.selected : false,
            };
          });

          return newState;
        });
      case (cardType = "homesManagers"):
        setHomesManagers((prevState) => {
          const newState = prevState.map((homeManager) => {
            // if (moveInPeriod.id === cardId) {
            //   setCurrentTenantFile((prevForm) => ({
            //     ...prevForm,
            //     prefered_move_in_timescope: moveInPeriod.name,
            //   }));
            // }
            return {
              ...homeManager,
              selected: homeManager.id === cardId ? !homeManager.selected : homeManager.selected,
            };
          });

          return newState;
        });
    }
  }

  // Display elements
  // Display elements -> Step 1
  const hideTenantSearch = housingOrRoomRenting.find((item) => item.name === HousingOrRoomRenting.ROOM && item.selected);
  const displayPinelProperty = propertyStates.find((item) => item.name === PropertyStates.NOT_FURNISHED && item.selected);
  const displayFlatSurfaceInput = tenantSearch.find((item) => item.name === TenantSearch.RESEARCHED && item.selected);
  const displayFlatRentAmountInput = tenantSearch.find((item) => item.name === TenantSearch.NOT_RESEARCHED && item.selected);

  return (
    <div className="flex gap-10">
      <div className="h-screen flex flex-col pt-10 fixed w-[200px]">
        <div className="flex flex-col gap-5 items-center justify-center">
          <div
            className="flex items-center gap-4 w-52 cursor-pointer"
            onClick={() => setOnboardingStep((prevState) => ({ ...prevState, step: 1 }))}
          >
            <div
              className={`px-4 py-2 ${
                onboardingStep.step === 1 || onboardingStep.step === 2 ? "bg-greenDK" : "bg-grayDK"
              } text-white rounded-full text-xl`}
            >
              1
            </div>
            <p className={`text-xl ${onboardingStep.step === 1 || onboardingStep.step === 2 ? "text-greenDK" : "text-grayDK"}`}>
              Logement
            </p>
          </div>
          <div
            className="flex items-center gap-4 w-52 cursor-pointer"
            onClick={() => setOnboardingStep((prevState) => ({ ...prevState, step: 2 }))}
          >
            <div
              className={`px-4 py-2 ${onboardingStep.step === 3 ? "bg-greenDK" : "bg-grayDK"} text-white rounded-full text-xl`}
            >
              2
            </div>
            <p className={`text-xl ${onboardingStep.step === 3 ? "text-greenDK" : "text-grayDK"}`}>Contact</p>
          </div>
          <div
            className="flex items-center gap-4 w-52 cursor-pointer"
            onClick={() => setOnboardingStep((prevState) => ({ ...prevState, step: 3 }))}
          >
            <div
              className={`px-4 py-2 ${onboardingStep.step === 4 ? "bg-greenDK" : "bg-grayDK"} text-white rounded-full text-xl`}
            >
              3
            </div>
            <p className={`text-xl ${onboardingStep.step === 4 ? "text-greenDK" : "text-grayDK"}`}>Projet</p>
          </div>
          <div
            className="flex items-center gap-4 w-52 cursor-pointer"
            onClick={() => setOnboardingStep((prevState) => ({ ...prevState, step: 4 }))}
          >
            <div
              className={`px-4 py-2 ${onboardingStep.step === 5 ? "bg-greenDK" : "bg-grayDK"} text-white rounded-full text-xl`}
            >
              4
            </div>
            <p className={`text-xl ${onboardingStep.step === 5 ? "text-greenDK" : "text-grayDK"}`}>Devis</p>
          </div>
          <div
            className="flex items-center gap-4 w-52 cursor-pointer"
            onClick={() => setOnboardingStep((prevState) => ({ ...prevState, step: 5 }))}
          >
            <div
              className={`px-4 py-2 ${onboardingStep.step === 6 ? "bg-greenDK" : "bg-grayDK"} text-white rounded-full text-xl`}
            >
              5
            </div>
            <p className={`text-xl ${onboardingStep.step === 6 ? "text-greenDK" : "text-grayDK"}`}>Mandat</p>
          </div>
        </div>
      </div>

      <div className="pb-32 border-l ml-[200px]">
        <div className="flex flex-col gap-10 p-10 h-screen">
          {onboardingStep.step === 1 && (
            <>
              <p className="text-4xl text-greenDK">Votre logement</p>

              {multipleProperties ? (
                <div className="flex flex-col gap-10">
                  <div className="space-y-5">
                    <p className="font-semibold sm:leading-none">Combien de logements souhaitez-vous nous confier ?</p>

                    <div className="space-y-2">
                      <div className="flex items-center space-x-2">
                        <MinusCircleIcon
                          onClick={() => setNumOfProperties(Math.min(Math.max(numOfProperties, 1), 100) - 1)}
                          className="text-greenDK h-10 w-10 cursor-pointer"
                          aria-hidden="true"
                        />
                        <div className="w-[150px] relative flex items-center">
                          <input
                            className="w-full rounded-full border-grayDK px-5 font-bold"
                            min="0"
                            max="100"
                            type="number"
                            name="number_of_roommates"
                            onChange={(e) => setNumOfProperties(parseInt(e.target.value))}
                            value={numOfProperties}
                          />
                          <p className="absolute left-[50px]">logement(s)</p>
                        </div>
                        <PlusCircleIcon
                          onClick={() => setNumOfProperties(numOfProperties + 1)}
                          className="text-greenDK h-10 w-10 cursor-pointer"
                          aria-hidden="true"
                        />
                      </div>
                      <button className="underline text-greenDK" onClick={() => setMultipleProperties(false)}>
                        J'ai un logement à confier à DreamKeys
                      </button>
                    </div>
                  </div>
                  <div className="space-y-5">
                    <p className="font-semibold sm:leading-none">
                      Qui gère vos logements actuellement ? <span className="text-grayDK">(plusieurs choix possibles)</span>
                    </p>
                    <div className="grid sm:grid-cols-3 gap-5 sm:gap-10">
                      {homesManagers.map((homeManager) => (
                        <SelectableCard
                          key={homeManager.id}
                          handleOnCardClick={() => handleOnSelectableCardClick("homesManagers", homeManager.id)}
                          name={homeManager.name}
                          selected={homeManager.selected}
                          SVGWidth={homeManager.SVGWidth}
                          useTailwind={homeManager.useTailwind}
                        >
                          {homeManager.selected ? homeManager.selectedSVG : homeManager.SVG}
                        </SelectableCard>
                      ))}
                    </div>
                  </div>
                  <div className="space-y-5">
                    <p className="font-semibold sm:leading-none">Possédez-vous des logements avec location à la chambre ?</p>
                    <div className="grid sm:grid-cols-3 gap-5 sm:gap-10">
                      {housingOrRoomRenting.map((item) => (
                        <SelectableCard
                          key={item.id}
                          handleOnCardClick={() => handleOnSelectableCardClick("housingOrRoomRenting", item.id)}
                          name={
                            item.name === HousingOrRoomRenting.HOUSING
                              ? "Tous mes logements sont loués entiers"
                              : "Je loue certains logements à la chambre"
                          }
                          selected={item.selected}
                          SVGWidth={item.SVGWidth}
                          useTailwind={item.useTailwind}
                        >
                          {item.selected ? item.selectedSVG : item.SVG}
                        </SelectableCard>
                      ))}
                    </div>
                  </div>
                </div>
              ) : (
                <div className="flex flex-col gap-10">
                  <div className="space-y-5">
                    <p className="font-semibold sm:leading-none">Où se situe votre logement ?</p>

                    <div className="space-y-2">
                      <input className="border w-full border-grayDK px-4 py-2 rounded-full" placeholder="Adresse du logement" />
                      <button className="underline text-greenDK" onClick={() => setMultipleProperties(true)}>
                        J'ai plusieurs logements à confier à DreamKeys
                      </button>
                    </div>
                  </div>
                  <div className="space-y-5">
                    <p className="font-semibold sm:leading-none">Combien de pièces possède-t-il ?</p>

                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => setNumberOfRooms(1)}
                        className={`flex items-center py-2 px-4 border border-dashed border-grayDK rounded-full hover:bg-[#f0faf8] hover:text-greenDK hover:border-greenDK transition duration-300 ease-in-out ${
                          numberOfRooms === 1 ? "bg-[#f0faf8] text-greenDK border-greenDK" : ""
                        }`}
                      >
                        Studio
                      </button>
                      <button
                        onClick={() => setNumberOfRooms(2)}
                        className={`flex items-center py-2 px-4 border border-dashed border-grayDK rounded-full hover:bg-[#f0faf8] hover:text-greenDK hover:border-greenDK transition duration-300 ease-in-out ${
                          numberOfRooms === 2 ? "bg-[#f0faf8] text-greenDK border-greenDK" : ""
                        }`}
                      >
                        2
                      </button>
                      <button
                        onClick={() => setNumberOfRooms(3)}
                        className={`flex items-center py-2 px-4 border border-dashed border-grayDK rounded-full hover:bg-[#f0faf8] hover:text-greenDK hover:border-greenDK transition duration-300 ease-in-out ${
                          numberOfRooms === 3 ? "bg-[#f0faf8] text-greenDK border-greenDK" : ""
                        }`}
                      >
                        3
                      </button>
                      <button
                        onClick={() => setNumberOfRooms(4)}
                        className={`flex items-center py-2 px-4 border border-dashed border-grayDK rounded-full hover:bg-[#f0faf8] hover:text-greenDK hover:border-greenDK transition duration-300 ease-in-out ${
                          numberOfRooms === 4 ? "bg-[#f0faf8] text-greenDK border-greenDK" : ""
                        }`}
                      >
                        4
                      </button>
                      <button
                        onClick={() => setNumberOfRooms(5)}
                        className={`flex items-center py-2 px-4 border border-dashed border-grayDK rounded-full hover:bg-[#f0faf8] hover:text-greenDK hover:border-greenDK transition duration-300 ease-in-out ${
                          numberOfRooms === 5 ? "bg-[#f0faf8] text-greenDK border-greenDK" : ""
                        }`}
                      >
                        5+
                      </button>
                    </div>
                  </div>
                  {numberOfRooms > 2 && (
                    <div className="space-y-5">
                      <p className="font-semibold sm:leading-none">Souhaitez-vous louer les chambres indi­vi­duellement ?</p>
                      <div className="grid sm:grid-cols-3 gap-5 sm:gap-10">
                        {housingOrRoomRenting.map((item) => (
                          <SelectableCard
                            key={item.id}
                            handleOnCardClick={() => handleOnSelectableCardClick("housingOrRoomRenting", item.id)}
                            name={item.name}
                            selected={item.selected}
                            SVGWidth={item.SVGWidth}
                            useTailwind={item.useTailwind}
                          >
                            {item.selected ? item.selectedSVG : item.SVG}
                          </SelectableCard>
                        ))}
                      </div>
                    </div>
                  )}
                  <div className="space-y-5">
                    <p className="font-semibold sm:leading-none">Le logement sera-t-il loué meublé ?</p>
                    <div className="grid sm:grid-cols-3 gap-5 sm:gap-10">
                      {propertyStates.map((propertyState) => (
                        <SelectableCard
                          key={propertyState.id}
                          handleOnCardClick={() => handleOnSelectableCardClick("propertyStates", propertyState.id)}
                          name={propertyState.name}
                          selected={propertyState.selected}
                          SVGWidth={propertyState.SVGWidth}
                          useTailwind={propertyState.useTailwind}
                        >
                          {propertyState.selected ? propertyState.selectedSVG : propertyState.SVG}
                        </SelectableCard>
                      ))}
                    </div>
                  </div>
                  {displayPinelProperty && (
                    <div className="space-y-5">
                      <p className="font-semibold sm:leading-none">Est-ce un logement Pinel ?</p>
                      <Toggler enabled={pinelProperty} setEnabled={setPinelProperty} />
                    </div>
                  )}
                  {hideTenantSearch ? null : (
                    <div className="space-y-5">
                      <p className="font-semibold sm:leading-none">Recherchez-vous un nouveau locataire ?</p>
                      <div className="grid sm:grid-cols-2 gap-5 sm:gap-10">
                        {tenantSearch.map((tenantSearch) => (
                          <SelectableCard
                            key={tenantSearch.id}
                            handleOnCardClick={() => handleOnSelectableCardClick("tenantSearch", tenantSearch.id)}
                            name={tenantSearch.name}
                            selected={tenantSearch.selected}
                            SVGWidth={tenantSearch.SVGWidth}
                            useTailwind={tenantSearch.useTailwind}
                          >
                            {tenantSearch.selected ? tenantSearch.selectedSVG : tenantSearch.SVG}
                          </SelectableCard>
                        ))}
                      </div>
                    </div>
                  )}
                  {displayFlatSurfaceInput && (
                    <div className="space-y-5">
                      <p className="font-semibold sm:leading-none">Quelle est la surface totale du logement ?</p>
                      <div className="flex">
                        <input
                          id="flat-surface"
                          type="number"
                          placeholder="34"
                          step="1"
                          min="5"
                          max="5000"
                          value={34}
                          className={`border-l border-grayDK rounded-l-full w-52`}
                        />

                        <p className="border border-l-0 border-grayDK rounded-r-full flex items-center pl-3 pr-4">m²</p>
                      </div>
                    </div>
                  )}
                  {displayFlatRentAmountInput && (
                    <div className="space-y-5">
                      <p className="font-semibold sm:leading-none">À quel prix (charges comprises), louez-vous votre bien ?</p>
                      <div className="flex">
                        <input
                          id="flat-rent"
                          type="number"
                          placeholder="820"
                          step="50"
                          min="100"
                          value={850}
                          className="border-l border-grayDK rounded-l-full w-52"
                        />

                        <p className="border border-l-0 border-grayDK rounded-r-full flex items-center pl-3 pr-4"> € </p>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </>
          )}
          {onboardingStep.step === 2 && (
            <>
              <p className="text-4xl text-greenDK">Votre loyer</p>
              <div className="flex flex-col gap-10">
                <div className="space-y-5">
                  <p className="font-semibold sm:leading-none">Quel loyer charges comprises souhaitez-vous appliquer ?</p>

                  <div className="space-y-2">
                    <div className="flex items-center space-x-2">
                      <MinusCircleIcon
                        onClick={() => setNumOfProperties(Math.min(Math.max(numOfProperties, 1), 100) - 1)}
                        className="text-greenDK h-10 w-10 cursor-pointer"
                        aria-hidden="true"
                      />
                      <div className="w-[150px] relative flex items-center">
                        <input
                          className="w-full rounded-full border-grayDK px-5 font-bold"
                          min="0"
                          max="100"
                          type="number"
                          name="number_of_roommates"
                          onChange={(e) => setNumOfProperties(parseInt(e.target.value))}
                          value={numOfProperties}
                        />
                        <p className="absolute left-[50px]">logement(s)</p>
                      </div>
                      <PlusCircleIcon
                        onClick={() => setNumOfProperties(numOfProperties + 1)}
                        className="text-greenDK h-10 w-10 cursor-pointer"
                        aria-hidden="true"
                      />
                    </div>
                    <button className="underline text-greenDK" onClick={() => setMultipleProperties(false)}>
                      J'ai un logement à confier à DreamKeys
                    </button>
                  </div>
                </div>
              </div>
            </>
          )}
          <div className="z-50 fixed bottom-0 left-0 lg:left-[521px] bg-white border-t w-full h-20  flex items-center pl-5 sm:pl-10 gap-5">
            {onboardingStep.step > 1 && (
              <button
                onClick={() => setOnboardingStep((prevState) => ({ ...prevState, step: prevState.step - 1 }))}
                className="px-4 py-2 border border-greenDK text-greenDK rounded-full"
              >
                Retour
              </button>
            )}
            <button
              onClick={() => setOnboardingStep((prevState) => ({ ...prevState, step: prevState.step + 1 }))}
              className="px-4 py-2 bg-greenDK text-white rounded-full"
            >
              Valider les informations
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
