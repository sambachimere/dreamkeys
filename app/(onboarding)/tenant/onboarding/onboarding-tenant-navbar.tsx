'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Disclosure } from '@headlessui/react';
import Link from 'next/link';
import Image from 'next/image';

import { AuthModal } from '@/components/ui/custom/modals/auth-modal';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { AvatarImage, AvatarFallback, Avatar } from '@/components/ui/avatar';
import { useToast } from '@/components/ui/use-toast';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';

import Logo from '@/public/logos/logo.png';
import MapPinIcon from '@/public/logos/dreamkeys-map-pin.svg';

import { getPropertyByReference } from '@/services/client/properties-service';
import { AvatarComp } from '@/components/ui/custom/avatar-comp';
import { cn } from '@/lib/utils';

const navigation = [
  { name: 'Vous êtes propriétaire ?', href: '#', current: false },
  { name: 'Nous contacter', href: '#', current: false },
];

function classNames(...classes) {
  return classes.filter(Boolean).join(' ');
}

export function OnboardingTenantNavbar({ fullWidth = false, display = true }) {
  const router = useRouter();
  const { toast } = useToast();

  const [showModalSignInAccess, setShowModalSignInAcces] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const handleSearchSubmit = async (e) => {
    e.preventDefault();

    const referenceNumber = searchQuery.match(/\d+/)?.[0];
    // console.log("handleSearchSubmit -> referenceNumber", referenceNumber);

    const result = await getPropertyByReference(referenceNumber);

    if (result.length > 0) {
      router.push(`/appartements/${result[0].webpage_slug}`);
    } else {
      console.log('Property not found');
      toast({
        title: 'Aucune propriété trouvée',
        variant: 'pink',
      });
    }
  };

  return (
    <>
      <Disclosure
        as="nav"
        className={cn(
          'h-onboarding-header fixed top-0 z-50 w-full bg-white',
          !display && 'hidden',
        )}
      >
        {({ open }) => (
          <>
            <div
              className={`mx-auto px-2 ${fullWidth ? 'w-full px-10 sm:px-5 ' : 'max-w-[1500px] px-5 2xl:px-0'}`}
            >
              <div className="h-onboarding-header relative flex items-center justify-between">
                <div className="flex flex-1 items-stretch justify-start">
                  <div className="flex flex-shrink-0 items-center">
                    <Link href="/" className="flex h-8 shrink-0 items-center">
                      <Image
                        src={MapPinIcon}
                        alt="Map Pin Logo DreamKeys"
                        className="w-14 sm:w-16"
                      />
                    </Link>
                  </div>
                </div>
                <div className="absolute inset-y-0 right-0 flex items-center gap-4 pr-0 sm:static sm:inset-auto sm:ml-6">
                  <div className="flex items-center space-x-4">
                    <Button
                      className={classNames(
                        'text-md hidden items-center gap-4 rounded-full border border-[#A8A8A8] bg-white px-4 py-6 font-semibold text-[#5B5B5B] hover:bg-[white] hover:text-[#5B5B5B] sm:flex sm:text-lg',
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
                  <div className="flex items-center space-x-4">
                    <Button
                      className={classNames(
                        'text-md flex items-center gap-4 rounded-full border border-[#A8A8A8] bg-white px-4 py-6 font-semibold text-[#5B5B5B] hover:bg-[white] hover:text-[#5B5B5B] sm:text-lg',
                      )}
                    >
                      Enregistrer et quitter
                    </Button>
                  </div>
                </div>
              </div>
            </div>

            <Disclosure.Panel className="sm:hidden">
              <div className="space-y-1 border-t px-2 pb-3 pt-2">
                {navigation.map((item) => (
                  <Disclosure.Button
                    key={item.name}
                    as="a"
                    href={item.href}
                    className={classNames(
                      item.current
                        ? 'bg-greenDK text-white'
                        : 'hover:bg-greenDK hover:text-white',
                      'block rounded-md px-3 py-2 text-base font-medium',
                    )}
                    aria-current={item.current ? 'page' : undefined}
                  >
                    {item.name}
                  </Disclosure.Button>
                ))}
              </div>
            </Disclosure.Panel>
          </>
        )}
      </Disclosure>
      {showModalSignInAccess && (
        <AuthModal
          openModal={showModalSignInAccess}
          setOpenModal={setShowModalSignInAcces}
        />
      )}
    </>
  );
}
