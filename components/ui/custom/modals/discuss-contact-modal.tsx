import * as Dialog from '@radix-ui/react-dialog';
import Image from "next/image";
import PremiumOptions, { IconName } from "@/components/ui/custom/premium-options/premium-options";
import globalsStyles from "@/styles/globals.module.css";

export default function DiscussContactModal({ children }) {
	return (
		<Dialog.Root>
			<Dialog.Trigger asChild>
				{ children }
			</Dialog.Trigger>
			<Dialog.Portal>
				<Dialog.Overlay className="DialogOverlay">
					<Dialog.Content className="DialogContent">
						<div className={ "w-full" }>
							<div className={ "flex justify-center items-center" }>
								<Image
									className={ "items-center" }
									src={ "/logos/dreamkeys-map-pin.svg" }
									alt={ "Map" }
									width={ 50 }
									height={ 50 }
								/>
							</div>
							<h2 className={ "text-3xl text-center font-semibold mb-8" }>Gestion Locative</h2>
							
							<PremiumOptions
								options={ [
									{
										title: "Gestion administrative et comptable",
										icon: {
											name: IconName.CALC,
											height: 20,
											width: 20
										},
										optionDetails: [
											{
												title: "Gestion et paiement des charges de copropriété.",
												text: "Indication des fonds travaux pris, modifications et réception des décomptes annuels de charges."
											},
											{
												title: "Prise en compte de votre régime fiscal.",
												text: "Nous vous fournissons un document d’aide à la déclaration d’impôts. Pour les régimes le nécessitant, mise en relation avec un expert comptable à un tarif préferentiel."
											}
										],
										divider: true
									},
									{
										title: "Maintenance et assistance technique",
										icon: {
											name: IconName.SALES,
											height: 25,
											width: 25
										},
										optionDetails: [
											{
												title: "Suivi et reception de chantiers supérieurs à 2000€ TTC, sans frais additionnels.",
												text: ""
											}
										],
										divider: true
									},
									{
										title: "En cas d’impayé de loyer",
										icon: {
											name: IconName.HOME_LOVE
										},
										optionDetails: [
											{
												title: "Gestion intégrale des contentieux de loyer :",
												text: "huissiers, commandement de payer, assignation et présence au tribunal."
											},
										],
										divider: true
									},
									{
										title: "Membre du club Dreamkeys",
										subTitle: "Bénéficiez de réductions dans notre réseau partenaire",
										icon: {
											name: IconName.MAP,
										},
										optionDetails: [
											{
												title: "Assurance propriétaire non occupant :",
												text: "Béneficiez d’une réduction de -10%"
											},
											{
												title: "Liasse fiscale :",
												text: "300€ ( accompagnement par un exemple comptable pour votre fiscalité immobilière )"
											},
											{
												title: "Chasse immobilière :",
												text: "Bénéficiez de -10% (Accompagnement par un chasseur immobilier dans votre projet d’investissement)"
											},
											{
												title: "Ameublement",
												text: "Profitez de -10% chez nos partenaires qualifiés ( qui vous seront présentés par votre conseiller )"
											},
										],
										divider: true
									}
								] }
							/>
							
							<div className={ "flex justify-center items-center mt-6" }>
								<button className={ globalsStyles.ButtonGradientPink }>
									{ "Profiter de l’offre" }
								</button>
							</div>
						</div>
					</Dialog.Content>
				</Dialog.Overlay>
			</Dialog.Portal>
		</Dialog.Root>
	)
}