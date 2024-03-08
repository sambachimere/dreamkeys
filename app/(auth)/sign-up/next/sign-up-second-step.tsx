'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';

import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { UserSignUpForm } from '@/components/ui/custom/forms/auth/user-signup-form';
import { AvatarComp } from '@/components/ui/custom/avatar-comp';

import DreamKeysMapPinLogo from '@/public/logos/dreamkeys-map-pin.svg';
import OpenHouse from '@/public/images/open-house.png';

export function SignUpSecondStep() {
  const [isTenant, setIsTenant] = useState(true);

  return (
    <>
      <div className="text-blackDK container relative grid h-screen flex-col items-center bg-[#FAFAF9] md:justify-center lg:max-w-none lg:grid-cols-2 lg:px-0">
        <Link
          href="/"
          className="absolute left-2 top-5 flex h-8 shrink-0 items-center sm:left-5 sm:top-10"
        >
          <Image
            src={DreamKeysMapPinLogo}
            alt="Map Pin Logo DreamKeys"
            className="w-14 sm:w-16"
          />
        </Link>
        <div className="py-20 md:py-10 lg:p-8">
          <div className="mx-auto flex w-full flex-col justify-center space-y-6 lg:w-[350px] xl:w-[570px]">
            <div className="flex flex-col space-y-2 text-center">
              <h1 className="text-2xl font-semibold tracking-tight ">
                Je suis un
              </h1>
            </div>
            {/* <div className="flex items-center gap-2"> */}
            <div className="grid grid-cols-2 gap-4">
              <div
                onClick={() => setIsTenant(true)}
                className={cn(
                  'cursor-pointer rounded-[11px] border-[2px] bg-white p-3 text-center',
                  isTenant
                    ? 'border-blackDK text-blackDK font-semibold'
                    : 'border-[#A8A8A8] text-[#A8A8A8]',
                )}
              >
                Locataire
              </div>
              <div
                onClick={() => setIsTenant(false)}
                className={cn(
                  'cursor-pointer rounded-[11px] border-[2px] bg-white p-3 text-center',
                  isTenant
                    ? 'border-[#A8A8A8] text-[#A8A8A8]'
                    : 'border-blackDK text-blackDK font-semibold',
                )}
              >
                Propriétaire
              </div>
            </div>

            <div className="h-[1px] w-full bg-[#848484]" />

            <UserSignUpForm />
            <Link href="/sign-in" className="text-md text-center underline">
              J'ai déjà un compte
            </Link>
          </div>
        </div>
        <div className="text-blackDK relative hidden h-full flex-col bg-white p-10 lg:flex dark:border-r">
          <div className="flex items-center justify-end gap-4">
            <div className="flex items-center space-x-4">
              <Button
                className={cn(
                  'text-md hidden items-center gap-4 rounded-full border border-[#A8A8A8] bg-white px-4 py-6 font-semibold text-[#5B5B5B] hover:bg-[white] hover:text-[#5B5B5B] sm:flex xl:text-lg',
                )}
              >
                <AvatarComp
                  classnames="h-9 w-9 text-white text-sm"
                  avatarImage="/images/stephanie.webp"
                  avatarFallbackClassnames="bg-pinkDK"
                  initials="S"
                />
                <p>Des questions ?</p>
              </Button>
            </div>
          </div>
          <Image
            src={OpenHouse}
            alt="Open house"
            className="mx-auto my-auto w-full xl:p-24"
          />
        </div>
      </div>
    </>
  );
}
