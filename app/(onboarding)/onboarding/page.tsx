import { SelectableCard } from '@/components/ui/custom/selectable-card-legacy';
import { OnboardingOwner, OnboardingTenant } from '@/components/ui/custom/svgs/svg-icons';
import { userTypesData } from '@/lib/onboarding/owner/owner-onboarding-const';
import Image from 'next/image';
import Link from 'next/link';

export default function OnboardingPage() {
  return null;
  return (
    <div className="flex w-full flex-col items-center justify-center gap-10 p-5 pb-20 pt-10">
      <div>
        <div>
          <div className="flex flex-col items-center gap-1 text-4xl">
            <p className="text-pinkDK">Bienvenue chez</p>
            <Image src="/logos/logo.png" width={250} height={250} alt="Logo DreamKeys" />
          </div>
          <p className="text-center text-xl">Nous vous accompagnons dans votre projet locatif.</p>
        </div>

        <div className="flex flex-col gap-10 py-10">
          <div className="space-y-5">
            <p className="font-semibold sm:leading-none">Êtes-vous locataire ou propriétaire ?</p>
            <div className="grid gap-5 sm:grid-cols-2 sm:gap-10">
              <div className="border-gray flex flex-col items-center justify-center rounded-xl border p-4">
                <div className="aspect-square w-16">
                  <OnboardingOwner color="#FF385D" />
                </div>
              </div>
              <div className="border-gray flex flex-col items-center justify-center rounded-xl border p-4">
                <div className="aspect-square w-16">
                  <OnboardingTenant color="#FF385D" />
                </div>
              </div>
            </div>
          </div>

          <div className="text-right">
            <button className="rounded-full bg-greenDK px-5 py-2 text-xl text-white">Valider</button>
          </div>
        </div>
      </div>
    </div>
  );
}
