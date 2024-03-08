import { OwnerApplicationFeatures } from '@/components/views/website/owner-application-features';
import { TenantApplicationFeatures } from '@/components/views/website/tenant-application-features';
import { classNames } from '@/lib/classNames';
import { Link, ChevronRightIcon } from 'lucide-react';
import { useState } from 'react';

export type ApplicationExplainationProps = {
  ownerTabIsActive: boolean;
  setOwnerTabIsActive: (value: boolean) => void;
};
export function ApplicationExplaination({
  ownerTabIsActive,
  setOwnerTabIsActive,
}: ApplicationExplainationProps) {

  return (
    <div className="space-y-10 bg-[#F7F7F7] px-5 py-10 md:py-20">
      <div className="pb-5 md:pb-10">
        <div className="space-y-2 text-center text-2xl font-semibold text-blackDK md:text-4xl lg:text-5xl">
          <h2>Découvrez une nouvelle façon de</h2>
          <h2>louer votre appartement</h2>
        </div>
      </div>

      <div className="space-y-10">
        <div>
          <h2 className="text-center text-xl font-semibold text-blackDK xl:text-2xl">
            Je suis un
          </h2>
          <div className="flex justify-center py-4">
            <div className="inline-flex rounded-full bg-white shadow">
              <button
                onClick={() => setOwnerTabIsActive(true)}
                className={`rounded-full px-10 py-5 text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-pinkDK focus:ring-offset-2 focus:ring-offset-gray-100 md:text-xl  ${
                  ownerTabIsActive ? 'bg-pinkDK text-white' : ''
                }`}
              >
                Propriétaire
              </button>
              <button
                onClick={() => setOwnerTabIsActive(false)}
                className={`rounded-full px-10 py-5 text-sm font-semibold text-gray-700 focus:outline-none focus:ring-2 focus:ring-pinkDK focus:ring-offset-2 focus:ring-offset-gray-100 md:text-xl ${
                  ownerTabIsActive ? '' : 'bg-pinkDK text-white'
                }`}
              >
                Locataire
              </button>
            </div>
          </div>
        </div>
      </div>

      {ownerTabIsActive ? (
        <OwnerApplicationFeatures />
      ) : (
        <TenantApplicationFeatures />
      )}

      {ownerTabIsActive ? (
        <div className="flex items-center justify-center md:pt-10">
          <Link
            href="/gestion-locative"
            className={classNames(
              'text-md flex items-center gap-4 whitespace-nowrap rounded-full px-6 text-center font-normal text-pinkDK sm:text-lg md:text-2xl lg:py-7',
            )}
          >
            Mettre mon logement en ligne
            <ChevronRightIcon className="h-8 w-8 text-pinkDK" />
          </Link>
        </div>
      ) : null}
    </div>
  );
}
