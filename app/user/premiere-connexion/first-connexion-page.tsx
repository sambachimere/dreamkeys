'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Session } from '@supabase/supabase-js';
import Image from 'next/image';

import { SelectableCard } from '@/components/ui/custom/selectable-card-legacy';
import { userTypesData, numOfPropertiesData } from '@/lib/onboarding/owner/owner-onboarding-const';
import { UserTypes } from '@/types/database/UserTypes';
import { NumOfProperties } from '@/types/database/owner-onboarding/num-of-properties';
import { createProperties } from '@/services/client/properties-service';
import { INITIAL_CREATE_PROPERTY_FORM_VALUE } from '@/components/views/properties/create-property-form';
import { Properties } from '@/services/client/properties-service';
import { updateUserProfileByUserId } from '@/services/client/profile-service';
import { useToast } from '@/components/ui/use-toast';
import { GeoSearch } from '@/components/ui/custom/geo-search/geo-search';
import { Lookup } from '@/types/lib/HERE/lookup';

// TODO dismiss legacy code

type FirstConnexionPageProps = {
  session: Session;
  profile: any;
  lastProfileMandate: any;
};

export function FirstConnexionPage({
  session,
  profile,
  lastProfileMandate,
}: FirstConnexionPageProps) {
  const router = useRouter();
  const { toast } = useToast();

  const [userProfile, setUserProfile] = useState(profile);
  const [mandate, setMandate] = useState(lastProfileMandate);

  const [property, setProperty] = useState<Properties['Insert']>({
    ...INITIAL_CREATE_PROPERTY_FORM_VALUE,
  });

  // Applicant selectable cards data
  const [userTypes, setUserTypes] = useState(userTypesData);
  const [numOfProperties, setNumOfProperties] = useState(numOfPropertiesData);

  useEffect(() => {
    // console.log("first connexion session: ", session);
    console.log('first connection userProfile: ', userProfile);

    setUserTypes((prevState) => {
      const newState = prevState.map((userType) => {
        return {
          ...userType,
          selected: userType.id === userProfile?.type,
        };
      });

      return newState;
    });
  }, [userProfile]);

  useEffect(() => {
    console.log('first connection mandate: ', mandate);
  }, [mandate]);

  useEffect(() => {
    console.log('first connection property: ', property);
  }, [property]);

  function handleOnSelectableCardClick(cardType, cardId) {
    switch (cardType) {
      case (cardType = 'userType'):
        setUserTypes((prevState) => {
          const newState = prevState.map((userType) => {
            if (userType.id === cardId) {
              if (userProfile) {
                setUserProfile({
                  ...userProfile,
                  type: userType.id,
                });
              }
            }
            return {
              ...userType,
              selected: userType.id === cardId ? !userType.selected : false,
            };
          });

          return newState;
        });
      case (cardType = 'numOfProperties'):
        setNumOfProperties((prevState) => {
          const newState = prevState.map((item) => {
            if (item.id === cardId) {
              if (mandate) {
                setMandate({
                  ...mandate,
                  multiple_housings:
                    item.name === NumOfProperties.ONE ? false : true,
                });
              }
            }
            return {
              ...item,
              selected: item.id === cardId ? !item.selected : false,
            };
          });

          return newState;
        });
    }
  }

  async function handleOnConfirmClick() {
    try {
      if (userProfile?.type === UserTypes.OWNER) {
        if (!mandate.multiple_housings) {
          await createProperties({
            userId: session?.user?.id,
            properties: [{ ...property, mandate_id: mandate.id }],
          });
        }

        await updateUserProfileByUserId({
          userId: session?.user?.id,
          updateParams: {
            ...userProfile,
            last_active_dashboard: UserTypes.OWNER,
            first_connection: false,
          },
        });

        router.push('/user/owner/onboarding/your-property');
      } else {
        await updateUserProfileByUserId({
          userId: session?.user?.id,
          updateParams: {
            ...userProfile,
            last_active_dashboard: UserTypes.TENANT,
            first_connection: false,
          },
        });

        router.push('/user/tenant');
      }

      toast({
        title: 'Profil mis à jour avec succès',
        description: 'Vous allez être redirigé vers votre dashboard.',
      });
    } catch (error) {
      console.error('error updating the data: ', error);
      toast({
        title: 'Une erreur est survenue',
        description:
          'Veuillez réessayer ou nous contacter si le problème persiste.',
      });
    }
  }

  function handleLookupResult(lookupResult: Lookup) {
    if (!lookupResult?.position) return;

    console.log('handleLookupResult', { lookupResult });

    setProperty((curr) => ({
      ...curr,
      address: lookupResult.address.label,
      geo_coords: { ...lookupResult.position },
    }));
  }

  const displayNumberOfProperties = userTypes.find(
    (item) => item.id === UserTypes.OWNER && item.selected,
  );
  function displayPropertyLocationInput() {
    const owner = userTypes.find(
      (item) => item.id === UserTypes.OWNER && item.selected,
    );
    const oneProperty = numOfProperties.find(
      (item) => item.name === NumOfProperties.ONE && item.selected,
    );

    return owner && oneProperty;
  }
  function displayMoreInfosInputs() {
    const owner = userTypes.find(
      (item) => item.id === UserTypes.OWNER && item.selected,
    );
    const multipleProperties = numOfProperties.find(
      (item) => item.name === NumOfProperties.MULTIPLE && item.selected,
    );

    return owner && multipleProperties;
  }

  return (
    <div className="flex w-full flex-col items-center justify-center gap-10 p-5 pb-20 pt-10">
      <div>
        <div>
          <div className="flex flex-col items-center gap-1 text-4xl">
            <p className="text-greenDK">Bienvenue chez</p>
            <Image
              src="/logos/logo.png"
              width={250}
              height={250}
              alt="Logo DreamKeys"
            />
          </div>
          <p className="text-center text-xl">
            Nous vous accompagnons dans votre projet locatif.
          </p>
        </div>

        <div className="flex flex-col gap-10 py-10">
          <div className="space-y-5">
            <p className="font-semibold sm:leading-none">
              Êtes-vous locataire ou propriétaire ?
            </p>
            <div className="grid gap-5 sm:grid-cols-2 sm:gap-10">
              {userTypes.map((userType) => (
                <SelectableCard
                  key={userType.id}
                  handleOnCardClick={() =>
                    handleOnSelectableCardClick('userType', userType.id)
                  }
                  name={userType.name}
                  selected={userType.selected}
                  SVGWidth={userType.SVGWidth}
                  markup={true}
                >
                  {userType.selected ? userType.selectedSVG : userType.SVG}
                </SelectableCard>
              ))}
            </div>
          </div>
          {displayNumberOfProperties && (
            <div className="space-y-5">
              <p className="font-semibold sm:leading-none">
                Possédez-vous plusieurs logements ?
              </p>
              <div className="grid gap-5 sm:grid-cols-2 sm:gap-10">
                {numOfProperties.map((num) => (
                  <SelectableCard
                    key={num.id}
                    handleOnCardClick={() =>
                      handleOnSelectableCardClick('numOfProperties', num.id)
                    }
                    name={num.name}
                    selected={num.selected}
                    SVGWidth={num.SVGWidth}
                    useTailwind={num.useTailwind}
                  >
                    {num.selected ? num.selectedSVG : num.SVG}
                  </SelectableCard>
                ))}
              </div>
            </div>
          )}
          {displayPropertyLocationInput() && (
            <div className="space-y-5">
              <p className="font-semibold sm:leading-none">
                Où se situe votre logement ?
              </p>
              <GeoSearch
                onLookupResult={handleLookupResult}
                propertyAddres={property?.address}
              />
              {/* <input
                className="border w-full border-grayDK px-4 py-2 rounded-full"
                placeholder="Adresse du logement"
                // onChange={(e) => setUserProfile({ ...userProfile, housing_address: e.target.value })}
                onChange={(e) => setProperty({ ...property, address: e.target.value })}
                // value={userProfile.housing_address}
                value={property.address}
              /> */}
            </div>
          )}
          {displayMoreInfosInputs() && (
            <>
              <div className="space-y-5">
                <p className="font-semibold sm:leading-none">
                  Que devons nous savoir sur vos logements à louer ?
                </p>
                <textarea
                  className="border-grayDK w-full rounded-[8px] border px-4 py-2"
                  placeholder="Parlez-nous de votre projet immobilier"
                  rows={3}
                  // onChange={(e) => setUserProfile({ ...userProfile, housings_infos: e.target.value })}
                  onChange={(e) => {
                    if (mandate) {
                      setMandate({
                        ...mandate,
                        housings_infos: e.target.value,
                      });
                    }
                  }}
                  // value={userProfile.housings_infos}
                  value={mandate?.housings_infos}
                />
              </div>
              <div className="space-y-5">
                <p className="font-semibold sm:leading-none">
                  Quand serez-vous joignable ?
                </p>
                <textarea
                  className="border-grayDK w-full rounded-[8px] border px-4 py-2"
                  placeholder="Indiquez-nous vos disponibilités"
                  rows={3}
                  // onChange={(e) => setUserProfile({ ...userProfile, availability: e.target.value })}
                  onChange={(e) => {
                    if (mandate) {
                      setMandate({
                        ...mandate,
                        availability_to_discuss: e.target.value,
                      });
                    }
                  }}
                  // value={userProfile.availability}
                  value={mandate?.availability_to_discuss}
                />
              </div>
            </>
          )}

          <div className="text-right">
            <button
              onClick={handleOnConfirmClick}
              className="bg-greenDK rounded-full px-5 py-2 text-xl text-white"
            >
              Valider
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
