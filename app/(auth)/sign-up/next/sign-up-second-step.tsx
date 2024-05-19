'use client';

import Image from 'next/image';
import Link from 'next/link';

import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { UserSignUpForm } from '@/components/ui/custom/forms/auth/user-signup-form';
import { AvatarComp } from '@/components/ui/custom/avatar-comp';

import DreamKeysMapPinLogo from '@/public/logos/dreamkeys-map-pin.svg';
import OpenHouse from '@/public/images/open-house.png';
import React, { useState } from "react";
import { Profiles } from "@/services/client/profile-service";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

export function SignUpSecondStep({referralCode}: {referralCode: string}) {
	
	const [isReferralSuccess, setIsReferralSuccess] = useState<boolean>(false);
	const [isSponsor, setIsSponsor] = useState<Profiles["Row"] | null>(null)
	let storedEmail: string;
	
	if(typeof window !== "undefined"){
		storedEmail = localStorage.getItem('currentEmail')
	}
	
	return (
		<>
			{ (isSponsor && isReferralSuccess) &&
				<div className={ "absolute top-10 left-0 right-0 flex justify-center items-center z-50" }>
					<Alert className={ "border-pinkDK z-auto max-w-md" }>
						<AlertTitle>Félicitations </AlertTitle>
						<AlertDescription>
							{ "Vous avez été parrainé par " }
							{ `${ isSponsor.first_name } ${ isSponsor.last_name }` }
							{ ", et serez bientôt contacté par un membre de notre équipe pour bénéficier de votre récompense." }
						</AlertDescription>
					</Alert>
				</div>
			}
			
			<div
				className="container relative grid h-screen flex-col items-center bg-[#FAFAF9] text-blackDK md:justify-center lg:max-w-none lg:grid-cols-2 lg:px-0">
				<Link href="/" className="absolute left-2 top-5 flex h-8 shrink-0 items-center sm:left-5 sm:top-10">
					<Image src={ DreamKeysMapPinLogo } alt="Map Pin Logo DreamKeys" className="w-14 sm:w-16"/>
				</Link>
				<div className="py-20 md:py-10 lg:p-8">
					<div className="mx-auto flex w-full flex-col justify-center space-y-6 lg:w-[350px] xl:w-[570px]">
						<UserSignUpForm
							referralParam={referralCode}
							setIsReferralSuccess={ setIsReferralSuccess }
							setIsSponsor={ setIsSponsor }
							storedEmail={storedEmail}
						/>
						
						<Link href="/sign-in" className="text-md text-center underline">
							J'ai déjà un compte
						</Link>
					</div>
				</div>
				<div className="relative hidden h-full flex-col bg-white p-10 text-blackDK dark:border-r lg:flex">
					<div className="flex items-center justify-end gap-4">
						<div className="flex items-center space-x-4">
							<Button
								className={ cn(
									'text-md hidden items-center gap-4 rounded-full border border-[#A8A8A8] bg-white px-4 py-6 font-semibold text-[#5B5B5B] hover:bg-[white] hover:text-[#5B5B5B] sm:flex xl:text-lg',
								) }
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
					<Image src={ OpenHouse } alt="Open house" className="mx-auto my-auto w-full xl:p-24"/>
				</div>
			</div>
		</>
	);
}
