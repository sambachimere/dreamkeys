'use client';

import { useEffect, useState } from 'react';

import {
  ChevronRightIcon,
  ChevronDownIcon,
  PlusCircleIcon,
  MinusCircleIcon,
} from '@heroicons/react/24/outline';
import { SelectableCard } from '@/components/ui/custom/selectable-card-legacy';
import { PreviousLandlordForm } from '@/components/views/tenant/forms/previous-landlord-form';
import { RentalCompositions } from '@/types/database/tenant-file/rental-compositions';
import {
  INITIAL_TENANT_FILE_GENERAL_INFO_FORM,
  landlordTypesData,
  leaseDurationsData,
  moveInPeriodsData,
  rentalCompositionsData,
  trimTenantFile,
} from '@/lib/TenantFileUtils';
import {
  TenantFiles,
  getTenantFilesByUserId,
  updateTenantFile,
} from '@/services/client/tenant-files-service';
import { useUser } from '@supabase/auth-helpers-react';
// import toast from "react-hot-toast";

import { useToast } from '@/components/ui/use-toast';
import { useRouter } from 'next/navigation';

export const UserInformationsGeneralesPage = ({ session, tenantFile }) => {
  const router = useRouter();

  const { toast } = useToast();

  // const [currentTenantFile, setCurrentTenantFile] = useState<TenantFiles["Update"]>({
  //   ...INITIAL_TENANT_FILE_GENERAL_INFO_FORM,
  // });
  const [currentTenantFile, setCurrentTenantFile] =
    useState<TenantFiles['Update']>(tenantFile);
  const [rentalCompositions, setRentalCompositions] = useState(
    rentalCompositionsData,
  );
  const [moveInPeriods, setMoveInPeriods] = useState(moveInPeriodsData);
  const [leaseDurations, setLeaseDurations] = useState(leaseDurationsData);
  const [landlordTypes, setLandlordTypes] = useState(landlordTypesData);
  const [lastLandlord, setLastLandlord] = useState(false);

  // useEffect(() => {
  //   if (!session?.user?.id) {
  //     // // console.log("No active user");
  //     return;
  //   }

  //   getTenantFile();
  // }, [session]);

  useEffect(() => {
    setRentalCompositions((prevState) =>
      prevState.map((rentalComposition) => ({
        ...rentalComposition,
        selected:
          rentalComposition.name === currentTenantFile.rental_composition,
      })),
    );
    setMoveInPeriods((prevState) =>
      prevState.map((moveInPeriod) => ({
        ...moveInPeriod,
        selected:
          moveInPeriod.name === currentTenantFile.prefered_move_in_timescope,
      })),
    );
    setLeaseDurations((prevState) =>
      prevState.map((leaseDuration) => ({
        ...leaseDuration,
        selected:
          leaseDuration.name === currentTenantFile.prefered_rental_duration,
      })),
    );
    setLandlordTypes((prevState) =>
      prevState.map((landlordType) => ({
        ...landlordType,
        selected: landlordType.name === currentTenantFile.previous_lessor_type,
      })),
    );
  }, [currentTenantFile]);

  async function getTenantFile() {
    const tenantFiles = await getTenantFilesByUserId({
      userId: session?.user?.id,
    });

    if (tenantFiles) {
      setCurrentTenantFile(tenantFiles[0]);
    }
  }

  function handleOnSelectableCardClick(cardType, cardId) {
    switch (cardType) {
      case (cardType = 'rentalComposition'):
        setRentalCompositions((prevState) => {
          const newState = prevState.map((rentalComposition) => {
            if (rentalComposition.id === cardId) {
              setCurrentTenantFile((prevForm) => ({
                ...prevForm,
                rental_composition: rentalComposition.name,
              }));
            }
            return {
              ...rentalComposition,
              selected:
                rentalComposition.id === cardId
                  ? !rentalComposition.selected
                  : false,
            };
          });

          return newState;
        });
      case (cardType = 'moveInPeriod'):
        setMoveInPeriods((prevState) => {
          const newState = prevState.map((moveInPeriod) => {
            if (moveInPeriod.id === cardId) {
              setCurrentTenantFile((prevForm) => ({
                ...prevForm,
                prefered_move_in_timescope: moveInPeriod.name,
              }));
            }
            return {
              ...moveInPeriod,
              selected:
                moveInPeriod.id === cardId ? !moveInPeriod.selected : false,
            };
          });

          return newState;
        });
      case (cardType = 'leaseDuration'):
        setLeaseDurations((prevState) => {
          const newState = prevState.map((leaseDuration) => {
            if (leaseDuration.id === cardId) {
              setCurrentTenantFile((prevForm) => ({
                ...prevForm,
                prefered_rental_duration: leaseDuration.name,
              }));
            }
            return {
              ...leaseDuration,
              selected:
                leaseDuration.id === cardId ? !leaseDuration.selected : false,
            };
          });

          return newState;
        });
      case (cardType = 'landlord'):
        setLandlordTypes((prevState) => {
          const newState = prevState.map((landlordType) => {
            if (landlordType.id === cardId) {
              setCurrentTenantFile((prevForm) => ({
                ...prevForm,
                previous_lessor_type: landlordType.name,
              }));
            }
            return {
              ...landlordType,
              selected:
                landlordType.id === cardId ? !landlordType.selected : false,
            };
          });

          return newState;
        });
    }
  }

  function handleMathematicalOperation(number, operationType) {
    switch (operationType) {
      case (operationType = 'plus'):
        return Math.min(Math.max(parseInt(number), 1), 100) + 1;
      case (operationType = 'minus'):
        return Math.min(Math.max(parseInt(number), 1), 100) - 1;
    }
  }
  function handleFlatTenantsNumber(adult, mathematicalOperation) {
    setCurrentTenantFile((prevState) => {
      if (
        currentTenantFile.rental_composition === RentalCompositions.FAMILY &&
        adult === true
      ) {
        return {
          ...prevState,
          number_of_adults: handleMathematicalOperation(
            currentTenantFile.number_of_adults,
            mathematicalOperation,
          ),
        };
      } else if (
        currentTenantFile.rental_composition === RentalCompositions.FAMILY &&
        adult === false
      ) {
        return {
          ...currentTenantFile,
          number_of_children: handleMathematicalOperation(
            currentTenantFile.number_of_children,
            mathematicalOperation,
          ),
        };
      } else if (
        currentTenantFile.rental_composition ===
        RentalCompositions.APARTMENT_SHARING
      ) {
        return {
          ...currentTenantFile,
          number_of_roommates: handleMathematicalOperation(
            currentTenantFile.number_of_roommates,
            mathematicalOperation,
          ),
        };
      } else {
        return currentTenantFile;
      }
    });
  }

  function handleChange(e) {
    const { name, value, id } = e.target;

    setCurrentTenantFile((prevform) => ({
      ...prevform,
      [name]: value,
    }));
  }

  async function handleSubmit(e) {
    e.preventDefault();

    try {
      const _trimmedCurrentTenantFile = {
        ...trimTenantFile(currentTenantFile),
      };

      await updateTenantFile({
        tenantFile: _trimmedCurrentTenantFile,
      });
      // getTenantFile();

      router.refresh();

      toast({
        title: 'Vos informations ont bien été mises à jour.',
      });
    } catch (error) {
      console.log('handleSubmit error: ', error);
      toast({
        title:
          'Une erreur est survenue lors de la sauvegarde de vos informations.',
        variant: 'orange',
      });
    }
  }

  return (
    <>
      <div className="space-y-10 pb-36 sm:m-5">
        <h1 className="text-3xl font-semibold sm:text-5xl">
          Informations générales
        </h1>

        <div className="space-y-5">
          <h3 className="text-xl">Qui occupera le logement ?</h3>
          <div className="grid gap-5 pb-5 sm:grid-cols-4 sm:gap-10">
            {rentalCompositions.map((rentalComposition) => (
              <div className="" key={rentalComposition?.id}>
                <SelectableCard
                  key={rentalComposition.id}
                  handleOnCardClick={() =>
                    handleOnSelectableCardClick(
                      'rentalComposition',
                      rentalComposition.id,
                    )
                  }
                  name={rentalComposition.name}
                  selected={rentalComposition.selected}
                  SVGWidth={rentalComposition.SVGWidth}
                  useTailwind={rentalComposition.useTailwind}
                >
                  {rentalComposition.selected
                    ? rentalComposition.selectedSVG
                    : rentalComposition.SVG}
                </SelectableCard>
                {rentalComposition.name === RentalCompositions.FAMILY &&
                  rentalComposition.selected && (
                    <FamilyNumberOfTenants
                      tenantType={currentTenantFile}
                      handleChange={(e) => handleChange(e)}
                      handleOnSubtractNumOfAdultsClick={() =>
                        handleFlatTenantsNumber(true, 'minus')
                      }
                      handleOnAddNumOfAdultsClick={() =>
                        handleFlatTenantsNumber(true, 'plus')
                      }
                      handleOnSubtractNumOfChildrenClick={() =>
                        handleFlatTenantsNumber(false, 'minus')
                      }
                      handleOnAddNumOfChildrenClick={() =>
                        handleFlatTenantsNumber(false, 'plus')
                      }
                    />
                  )}
                {rentalComposition.name ===
                  RentalCompositions.APARTMENT_SHARING &&
                  rentalComposition.selected && (
                    <NumberOfFlatmates
                      tenantType={currentTenantFile}
                      handleChange={(e) => handleChange(e)}
                      handleOnSubtractClick={() =>
                        handleFlatTenantsNumber(true, 'minus')
                      }
                      handleOnAddClick={() =>
                        handleFlatTenantsNumber(true, 'plus')
                      }
                    />
                  )}
              </div>
            ))}
          </div>
          <hr />
          <h3 className="text-xl">Quand souhaitez-vous emménager ?</h3>
          <p>
            Merci de prévoir une date hors week-end, afin qu’un agent DreamKeys
            soit disponible pour vous accueillir le jour de l’emménagement.
          </p>
          <div className="grid grid-cols-2 gap-5 pb-5 sm:grid-cols-4 sm:gap-10">
            {moveInPeriods.map((moveInPeriod) => (
              <SelectableCard
                key={moveInPeriod.id}
                handleOnCardClick={() =>
                  handleOnSelectableCardClick('moveInPeriod', moveInPeriod.id)
                }
                name={moveInPeriod.name}
                selected={moveInPeriod.selected}
                SVGWidth={moveInPeriod.SVGWidth}
                useTailwind={moveInPeriod.useTailwind}
              >
                {moveInPeriod.selected
                  ? moveInPeriod.selectedSVG
                  : moveInPeriod.SVG}
              </SelectableCard>
            ))}
          </div>
          {moveInPeriods[3].selected && (
            <div className="pb-5">
              <div className="border-grayDK w-full border p-5">
                <p>
                  Si vous souhaitez emménager dans plus d’un mois, votre
                  candidature ne sera pas traitée en priorité.
                </p>
              </div>
            </div>
          )}
          <hr />
          <h3 className="text-xl">
            Combien de temps souhaitez-vous rester dans votre nouveau logement ?
          </h3>
          <p>
            Votre réponse ne constitue pas un engagement : cette estimation nous
            permet d’en savoir plus sur votre projet de vie et de location.
          </p>
          <div className="grid grid-cols-2 gap-5 pb-5 sm:grid-cols-4 sm:gap-10">
            {leaseDurations.map((leaseDuration) => (
              <SelectableCard
                key={leaseDuration.id}
                handleOnCardClick={() =>
                  handleOnSelectableCardClick('leaseDuration', leaseDuration.id)
                }
                name={leaseDuration.name}
                selected={leaseDuration.selected}
                SVGWidth={leaseDuration.SVGWidth}
                useTailwind={leaseDuration.useTailwind}
              >
                {leaseDuration.selected
                  ? leaseDuration.selectedSVG
                  : leaseDuration.SVG}
              </SelectableCard>
            ))}
          </div>
          <hr />
          <h3 className="text-xl">
            Quelle est la ville de votre précédent logement ?
          </h3>
          <div className="pb-5">
            <input
              type="text"
              name="previous_city"
              value={
                currentTenantFile.previous_city
                  ? currentTenantFile.previous_city
                  : ''
              }
              onChange={(e) => handleChange(e)}
              className="border-greenDK w-full rounded-full border"
            />
          </div>
          <hr />
          <h3 className="text-xl">Qui était votre précédent bailleur ?</h3>
          <p>
            Les informations sur votre précédent bailleur (en charge de la
            gestion et du loyer du logement) seront utiles pour appuyer votre
            candidature à la location d’un logement. Nous pourrons
            éventuellement entrer en contact avec ce bailleur pour vérifier la
            solidité de votre profil.
          </p>
          <div
            onClick={() => setLastLandlord(!lastLandlord)}
            className="text-orangeDK flex cursor-pointer items-center space-x-1"
          >
            {lastLandlord ? (
              <ChevronDownIcon className="h-6 w-6" aria-hidden="true" />
            ) : (
              <ChevronRightIcon className="h-6 w-6" aria-hidden="true" />
            )}
            <p className="underline">
              Renseigner les coordonnées de mon bailleur
            </p>
          </div>
          {lastLandlord ? (
            <>
              <div className="grid grid-cols-4 gap-10 pb-5">
                {landlordTypes.map((landlordType) => (
                  <SelectableCard
                    key={landlordType.id}
                    handleOnCardClick={() =>
                      handleOnSelectableCardClick('landlord', landlordType.id)
                    }
                    name={landlordType.name}
                    selected={landlordType.selected}
                    SVGWidth={landlordType.SVGWidth}
                  >
                    {landlordType.selected
                      ? landlordType.selectedSVG
                      : landlordType.SVG}
                  </SelectableCard>
                ))}
              </div>
              <PreviousLandlordForm
                previousLandlordformData={currentTenantFile}
                handlePreviousLandlordFormChange={(e) => handleChange(e)}
              />
            </>
          ) : null}
        </div>
      </div>
      <div className="fixed bottom-0 left-0 z-50 flex h-20 w-full items-center border-t bg-white pl-5 sm:h-28 sm:pl-10 lg:left-60">
        <button
          onClick={handleSubmit}
          className="bg-greenDK rounded-full px-4 py-2 text-white"
        >
          Enregistrer mes informations
        </button>
      </div>
    </>
  );
};

function FamilyNumberOfTenants({
  tenantType,
  handleChange,
  handleOnSubtractNumOfAdultsClick,
  handleOnAddNumOfAdultsClick,
  handleOnSubtractNumOfChildrenClick,
  handleOnAddNumOfChildrenClick,
}) {
  return (
    <div className="shadow-shadowDK mt-5 space-y-5 rounded-[8px] p-10 text-center">
      <div className="space-y-2">
        <p className="text-lg">Nombre d'adultes</p>
        <div className="flex items-center justify-center space-x-2">
          <MinusCircleIcon
            onClick={handleOnSubtractNumOfAdultsClick}
            className="text-greenDK h-10 w-10 cursor-pointer"
            aria-hidden="true"
          />
          <div className="relative flex w-[120px] items-center">
            <input
              className="border-grayDK w-full rounded-full px-5 font-bold"
              min="0"
              max="100"
              type="number"
              name="number_of_adults"
              onChange={handleChange}
              value={tenantType?.number_of_adults}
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
          <div className="relative flex w-[120px] items-center">
            <input
              className="border-grayDK w-full rounded-full px-5 font-bold"
              min="0"
              max="100"
              type="number"
              name="number_of_children"
              onChange={handleChange}
              value={tenantType?.number_of_children}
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

function NumberOfFlatmates({
  tenantType,
  handleChange,
  handleOnSubtractClick,
  handleOnAddClick,
}) {
  return (
    <div className="shadow-shadowDK mt-5 space-y-5 rounded-[8px] p-10 text-center">
      <div className="space-y-2">
        <p className="text-lg">Nombre de colocataires</p>
        <div className="flex items-center justify-center space-x-2">
          <MinusCircleIcon
            onClick={handleOnSubtractClick}
            className="text-greenDK h-10 w-10 cursor-pointer"
            aria-hidden="true"
          />
          <div className="relative flex w-[120px] items-center">
            <input
              className="border-grayDK w-full rounded-full px-5 font-bold"
              min="0"
              max="100"
              type="number"
              name="number_of_roommates"
              onChange={handleChange}
              value={tenantType?.number_of_roommates}
            />
            <p className="absolute left-[40px]">coloc.</p>
          </div>
          <PlusCircleIcon
            onClick={handleOnAddClick}
            className="text-greenDK h-10 w-10 cursor-pointer"
            aria-hidden="true"
          />
        </div>
      </div>
    </div>
  );
}
