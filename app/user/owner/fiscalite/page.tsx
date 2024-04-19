"use client";

import globalsStyles from "@/styles/globals.module.css"
import Link from "next/link";
import Card from "@/components/ui/custom/card/card"
import Image from "next/image";
import { DiscoverPremiumModal } from "@/components/ui/custom/modals/discover-premium-modal";
import DiscussContactModal from "@/components/ui/custom/modals/discuss-contact-modal";

export default function Page() {
	return (
		<div className={ "h-screen bg-[#efeff2] relative" }>
			<div className="pt-12 mx-6 xl:mx-12 space-y-5">
				<div>
					<p className="text-xl font-normal mb-2 md:mb-5">Fiscalité</p>
					<div className="sm:flex justify-between gap-x-4 items-center">
						<h1 className="mb-2 md:mb-0 text-[1.5rem] sm:text-[2.5rem] font-semibold sm:text-5xl">Fiscalité et
							comptabilité</h1>
						<Link
							className={ globalsStyles.ButtonPrimary }
							href={ "https://www.impots.gouv.fr/accueil" }
							target={ "_blank" }
						>
							Déclarer ma fiscalité
						</Link>
					</div>
				</div>
				
				<Card title={ "Offre de gestion locative" }>
					<p className={ "text-md text-start my-3" }>
						{ "Passez à notre nouvelle offre de gestion locative premium pour bénéficier d’une aide à la déclaration d’impôts et du dossier comptable de l’année, en moins de 5 minutes." }
					</p>
					
					<div className={ "md:flex gap-x-4 space-y-2 md:space-y-0" }>
						
						<DiscussContactModal>
							<button className={ globalsStyles.ButtonSecondary }>
								{ "Découvrir l’offre premium" }
							</button>
						</DiscussContactModal>
						
						<DiscoverPremiumModal>
							<button className={ globalsStyles.ButtonPrimary }>
								<Image
									className={ "hidden sm:block" }
									src={ "/images/advise.webp" }
									alt={ "advise-img" }
									height={ 25 }
									width={ 25 }
								/>
								{ "Discuter avec un conseiller" }
							</button>
						</DiscoverPremiumModal>
					</div>
				</Card>
			</div>
		</div>
	);
}