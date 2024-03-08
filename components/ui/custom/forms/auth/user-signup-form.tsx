'use client';

import * as React from 'react';

import { cn } from '@/lib/utils';
import { Icons } from '@/components/ui/icons';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

import { usePathname, useRouter } from 'next/navigation';
import { PasswordInput } from '@/components/ui/custom/password-input';
import { Checkbox } from '@/components/ui/checkbox';

interface UserSignUpFormProps extends React.HTMLAttributes<HTMLDivElement> {}

export function UserSignUpForm({ className, ...props }: UserSignUpFormProps) {
  const pathname = usePathname();
  const router = useRouter();
  const [isLoading, setIsLoading] = React.useState<boolean>(false);

  async function onSubmit(event: React.SyntheticEvent) {
    event.preventDefault();

    if (pathname === '/sign-up') {
      router.push('/sign-up/next');
    }

    setIsLoading(true);

    setTimeout(() => {
      setIsLoading(false);
    }, 3000);
  }

  return (
    <div className={cn('grid gap-6', className)} {...props}>
      <form onSubmit={onSubmit}>
        <div className="grid gap-6">
          <div className="grid grid-cols-2 gap-4">
            <div className="grid gap-1">
              <Label className="sr-only" htmlFor="email">
                Prénom
              </Label>
              <Input
                id="first_name"
                placeholder="Prénom"
                type="text"
                autoCapitalize="none"
                autoCorrect="off"
                disabled={isLoading}
                className="text-md rounded-[11px] border border-[#A8A8A8] py-6 placeholder:text-[#9E9E9E]"
              />
            </div>
            <div className="grid gap-1">
              <Label className="sr-only" htmlFor="email">
                Nom
              </Label>
              <Input
                id="last_name"
                placeholder="Nom"
                type="text"
                autoCapitalize="none"
                autoCorrect="off"
                disabled={isLoading}
                className="text-md rounded-[11px] border border-[#A8A8A8] py-6 placeholder:text-[#9E9E9E]"
              />
            </div>
          </div>
          <div className="grid gap-1">
            <Label className="sr-only" htmlFor="email">
              Numéro de téléphone
            </Label>
            <Input
              id="phone_number"
              placeholder="Numéro de téléphone"
              autoCapitalize="none"
              autoCorrect="off"
              disabled={isLoading}
              className="text-md rounded-[11px] border border-[#A8A8A8] py-6 placeholder:text-[#9E9E9E]"
            />
          </div>
          <div className="grid gap-1">
            <Label className="sr-only" htmlFor="email">
              Adresse email
            </Label>
            <Input
              id="email"
              placeholder="Adresse email"
              type="email"
              autoCapitalize="none"
              autoComplete="email"
              autoCorrect="off"
              disabled={isLoading}
              className="text-md rounded-[11px] border border-[#A8A8A8] py-6 placeholder:text-[#9E9E9E]"
            />
          </div>
          <div className="grid gap-1">
            <Label className="sr-only" htmlFor="email">
              Password
            </Label>
            <PasswordInput
              id="password"
              placeholder="Mot de passe"
              type="password"
              disabled={isLoading}
              className="text-md rounded-[11px] border border-[#A8A8A8] py-6 placeholder:text-[#9E9E9E]"
            />
          </div>
          <div className="flex items-center space-x-2">
            <Checkbox
              id="partners_special_offers"
              className="data-[state=checked]:bg-pinkDK data-[state=checked]:text-primary-foreground h-5 w-5 border-[#848484] md:h-6 md:w-6"
            />
            <label
              htmlFor="partners_special_offers"
              className="text-md font-light leading-none text-[#9E9E9E] peer-disabled:cursor-not-allowed peer-disabled:opacity-70 md:text-lg"
            >
              Je m'abonne aux bons plans partenaires
            </label>
          </div>
          <div className="flex items-center space-x-2">
            <Checkbox
              id="terms"
              className="data-[state=checked]:bg-pinkDK data-[state=checked]:text-primary-foreground h-5 w-5 border-[#848484] md:h-6 md:w-6"
            />
            <label
              htmlFor="terms"
              className="text-md font-light leading-none text-[#9E9E9E] peer-disabled:cursor-not-allowed peer-disabled:opacity-70 md:text-lg"
            >
              J'accepte les{' '}
              <a
                target="_blank"
                href="/conditions-generales-utilisation"
                className="text-pinkDK underline"
              >
                conditions d'utilisation
              </a>
            </label>
          </div>
          <Button
            disabled={isLoading}
            className="text-md bg-pinkDK hover:bg-pinkDK rounded-[11px] py-6"
          >
            {isLoading && (
              <Icons.spinner className="mr-2 h-4 w-4 animate-spin" />
            )}
            Créer un compte
          </Button>
        </div>
      </form>
    </div>
  );
}
