'use client';

import { Input } from '@/components/ui/input';
import { cn } from '@/lib/utils';
import { useOnboardingOwnerStore } from '@/stores/onboarding/onboarding-owner-store';
import { ChangeEvent, useEffect, useState } from 'react';
// import { zodResolver } from '@hookform/resolvers/zod';
// import { set } from 'date-fns';
// import { Form, useForm } from 'react-hook-form';
// import { z } from 'zod';

// const formSchema = z.object({
//   emailOrPhone: z.string().refine(
//     (v) => {
//       return v.match(/^[0-9]{10}$/) || v.match(/^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,6}$/);
//     },
//     { message: 'Veuillez renseigner un email ou numero de telephone valide.' },
//   ),
//   firstName: z.string(),
//   lastName: z.string(),
// });

export function OwnerOnboardingYourPropertyStepFive() {
  const { currentProfile, setCurrentProfile, setIsValidForNextStep } = useOnboardingOwnerStore();
  const [isEmailValid, setIsEmailValid] = useState(true);
  const [isPhoneValid, setIsPhoneValid] = useState(true);

  useEffect(() => {
    function validateStep() {
      if (
        (currentProfile.email || currentProfile.phone_number) &&
        currentProfile.first_name &&
        currentProfile.last_name
      ) {
        setIsValidForNextStep(true);
      } else {
        setIsValidForNextStep(false);
      }
    }
    validateStep();
  }, [currentProfile.email, currentProfile.phone_number, currentProfile.first_name, currentProfile.last_name]);

  function handleEmailChange(e: ChangeEvent<HTMLInputElement>) {
    setCurrentProfile({ ...currentProfile, email: e.target.value });
  }

  function handlePhoneChange(e: ChangeEvent<HTMLInputElement>) {
    setCurrentProfile({ ...currentProfile, phone_number: e.target.value });
  }

  function checkEmailValidity(e: ChangeEvent<HTMLInputElement>) {
    const isEmail = e.target.value.match(/^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,6}$/);
    setIsEmailValid(Boolean(isEmail));
  }

  function checkPhoneValidity(e: ChangeEvent<HTMLInputElement>) {
    const isPhoneNumber = e.target.value.match(/^(\+33|0)[1-9](\d{2}){4}$/);
    setIsPhoneValid(Boolean(isPhoneNumber));
  }

  return (
    <div className="mx-auto flex max-w-7xl flex-col items-center justify-center gap-5 px-5 py-5 pb-10 text-blackDK sm:pb-0 lg:gap-10 lg:py-10 2xl:px-0">
      <h1 className="text-center text-4xl font-semibold lg:text-5xl">Maintenant, faisons connaissance</h1>

      {/* <Form> */}
      <div className="mt-5 w-full max-w-[800px] space-y-5">
        <Input
          autoFocus
          placeholder="email"
          type="email"
          className={cn(
            'text-md h-16 w-full rounded-[12px] border-[1px] border-[#A8A8A8] p-5 font-light',
            'cxl:text-2xl md:text-lg lg:text-xl',
            'focus:border-[2px] focus-visible:ring-offset-0',
            isEmailValid ? 'focus:border-[#04A357] focus-visible:ring-[#04A357]/20' : 'border-[#FF0000]',
          )}
          value={currentProfile.email}
          onChange={handleEmailChange}
          onBlur={checkEmailValidity}
        />
        <Input
          autoFocus
          placeholder="Numero de téléphone (facultatif)"
          type="email"
          className={cn(
            'text-md h-16 w-full rounded-[12px] border-[1px] border-[#A8A8A8] p-5 font-light',
            'cxl:text-2xl md:text-lg lg:text-xl',
            'focus:border-[2px] focus-visible:ring-offset-0',
            isPhoneValid ? 'focus:border-[#04A357] focus-visible:ring-[#04A357]/20' : 'border-[#FF0000]',
          )}
          value={currentProfile.phone_number}
          onChange={handlePhoneChange}
          onBlur={checkPhoneValidity}
        />
        <Input
          placeholder="Votre prénom"
          type="text"
          className="text-md cxl:text-2xl h-16 w-full rounded-[12px] border-[1px] border-[#A8A8A8] p-5 font-light focus:border-2 focus:border-[#04A357] focus-visible:ring-[#04A357]/20 focus-visible:ring-offset-0 md:text-lg lg:text-xl"
          value={currentProfile.first_name}
          onChange={(e) => setCurrentProfile({ ...currentProfile, first_name: e.target.value })}
        />
        <Input
          placeholder="Votre nom"
          type="text"
          className="text-md cxl:text-2xl h-16 w-full rounded-[12px] border-[1px] border-[#A8A8A8] p-5 font-light focus:border-2 focus:border-[#04A357] focus-visible:ring-[#04A357]/20 focus-visible:ring-offset-0 md:text-lg lg:text-xl"
          value={currentProfile.last_name}
          onChange={(e) => setCurrentProfile({ ...currentProfile, last_name: e.target.value })}
        />
      </div>
      {/* </Form> */}
    </div>
  );
}
