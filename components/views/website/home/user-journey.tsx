import Image from 'next/image';
import { Link } from 'lucide-react';
import { classNames } from '@/lib/classNames';
import { StyledLink } from '@/components/ui/custom/styled-link';
import { GuidedTourVideo } from '@/components/ui/custom/website/guided-tour-video';
import { VerticalOwnerBenefitsList } from '@/components/views/website/vertical-owner-benefits-list';
import { VerticalTenantBenefitsList } from '@/components/views/website/vertical-tenant-benefits-list';
import MagnifyingGlass from '@/public/icons/magnifying-glass.png';

export type UserJourneyProps = {
  ownerTabIsActive: boolean;
  setOwnerTabIsActive: (value: boolean) => void;
};
export function UserJourney({
  ownerTabIsActive,
  setOwnerTabIsActive,
}: UserJourneyProps) {
  return (
    <div className="space-y-10 bg-[#F7F7F7] px-5 pb-10 md:pb-20">
      <div className="space-y-2 py-5 text-2xl md:py-10 md:text-4xl lg:text-5xl">
        <h2 className="text-center font-semibold text-pinkDK">
          Plus besoin de se déplacer.
        </h2>
        <h2 className="text-center font-semibold text-blackDK">
          Visitez et louez depuis votre canapé.
        </h2>
      </div>

      <div className="space-y-10">
        <div>
          <div className="flex justify-center pb-5 md:py-10">
            <div className="inline-flex rounded-full bg-white shadow">
              <button
                onClick={() => setOwnerTabIsActive(true)}
                className={`rounded-full px-10 py-5 text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-blackDK focus:ring-offset-2 focus:ring-offset-gray-100 md:text-xl ${
                  ownerTabIsActive ? 'bg-blackDK text-white' : ''
                }`}
              >
                Propriétaire
              </button>
              <button
                onClick={() => setOwnerTabIsActive(false)}
                className={`rounded-full px-10 py-5 text-sm font-semibold text-gray-700 focus:outline-none focus:ring-2 focus:ring-blackDK focus:ring-offset-2 focus:ring-offset-gray-100 md:text-xl ${
                  ownerTabIsActive ? '' : 'bg-blackDK text-white'
                }`}
              >
                Locataire
              </button>
            </div>
          </div>
        </div>

        {ownerTabIsActive ? (
          <div className="flex flex-col items-center justify-center gap-10 sm:flex-row md:gap-20">
            <div className="flex flex-col items-center space-y-2 text-center">
              <div className="w-44 md:w-56 lg:w-80">
                <GuidedTourVideo />
              </div>
            </div>
            <VerticalOwnerBenefitsList />
          </div>
        ) : (
          <>
            <div className="flex flex-col items-center justify-center gap-10 sm:flex-row md:gap-20">
              <div className="flex flex-col items-center space-y-2 text-center">
                <div className="w-44 md:w-56 lg:w-80">
                  <GuidedTourVideo />
                </div>

                <div>
                  <Link
                    href="/appartements/location-rue-de-la-paix-75002-paris-meuble-29"
                    className="text-center text-sm font-semibold text-darkBlueDK underline md:text-lg "
                  >
                    Voir l'exemple d'une visite guidée
                  </Link>
                </div>
              </div>
              <VerticalTenantBenefitsList />
            </div>
            <div className="flex items-center justify-center md:pt-10">
              <StyledLink
                href="/appartements"
                className={classNames(
                  'flex items-center gap-4 whitespace-nowrap rounded-full bg-pinkDK px-6 py-3 text-center text-lg font-medium text-white hover:bg-pinkDK hover:text-white lg:text-xl',
                )}
                name="Trouver le logement parfait"
              >
                <Image
                  src={MagnifyingGlass}
                  alt="Magnifying glass icon"
                  className="h-5 w-5 md:h-6 md:w-6 "
                />
              </StyledLink>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
