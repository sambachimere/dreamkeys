import * as Dialog from '@radix-ui/react-dialog';
import { Phone, Video, Calendar, Circle } from "lucide-react";
import React, { useState } from "react";

enum IconName {
	PHONE = "PHONE",
	CAM = "CAM",
	CALENDAR = "CALENDAR",
}

type Action = {
	name: IconName,
	text: string
}

const actions: Action[] = [
	{
		name: IconName.PHONE,
		text: "Appeler un conseiller"
	},
	{
		name: IconName.CAM,
		text: "Prendre un RDV démo visio"
	},
	{
		name: IconName.CALENDAR,
		text: "Programmer un appel"
	},
]


export function DiscoverPremiumModal({ children }) {
	
	const [open, setOpen] = useState<boolean>(false);
	const [activeAction, setActiveAction] = useState<IconName>(IconName.PHONE);
	
	const handleActionClick = (name: IconName) => {
		if (activeAction !== name) {
			setActiveAction(name);
		}
	};
	
	const buildAction = (name: IconName, text: string, index: number): React.JSX.Element => {
		let Icon: JSX.Element;
		let className: string = "text-white ";
		
		
		switch (name) {
			case IconName.PHONE:
				Icon = <Phone className={ className } size={ 18 }/>
				break;
			case IconName.CAM:
				Icon = <Video className={ className } size={ 20 }/>
				break;
			case IconName.CALENDAR:
				Icon = <Calendar className={ className } size={ 20 }/>
				break;
			default:
				throw new Error("This icon name doesn't exist !")
		}
		
		
		const actionClass = activeAction === name ? "bg-gray-100" : "";
		
		return (
			<div
				key={ index }
				className={
					`hover:bg-gray-100 cursor-pointer w-10/12 flex justify-between items-center p-2.5 border-2 border-black rounded-lg my-4 ${ actionClass }`
				}
				onClick={ () => handleActionClick(name) }
			>
				<div className={ "flex gap-x-4 items-center" }>
					<div className={ "bg-black rounded-full p-2" }>
						{ Icon }
					</div>
					<p className={ "text-md font-semibold" }>{ text }</p>
				</div>
				
				
				{ activeAction === name ? <span className={"rounded-full border-black border-4 bg-white p-1"}/> : <Circle className={"text-gray-300"} size={16} /> }
			</div>
		)
	}
	
	const handleValidateClick = () => {
		let href = "";
		
		switch (activeAction) {
			case IconName.PHONE:
				href = "tel:0184600606";
				break;
			case IconName.CAM:
				href = "https://calendly.com/";
				break;
			case IconName.CALENDAR:
				href = "https://calendly.com/";
				break;
			default:
				break;
		}
		
		if (href) {
			window.open(href, '_blank');
			setOpen(false)
		}
		
	}
	
	
	return (
		<Dialog.Root open={open} onOpenChange={setOpen}>
			<Dialog.Trigger asChild>
				{ children }
			</Dialog.Trigger>
			<Dialog.Portal>
				<Dialog.Overlay className="DialogOverlay">
					<Dialog.Content className="DialogContent">
						<Dialog.Title className={ "DialogTitleH2" }>
							{ "Contactez votre conseiller Dreamkeys" }
						</Dialog.Title>
						<p className={ "text-md sm:text-md text-center my-4 max-w-md" }>
							{ "Obtenez un accompagnement téléphonique ou planifiez un RDV avec un conseiller" }
						</p>
						<div className={ "flex flex-col items-center justify-center bottom-0" }>
							
							{ actions.map((action, index) => (
								buildAction(action.name, action.text, index)
							)) }
							
							<button
								className={ "w-10/12 py-3 px-12 bg-green-600 mt-12 rounded-md text-white hover:opacity-80" }
								onClick={ () => handleValidateClick() }
							>
								Valider
							</button>
						</div>
					
					</Dialog.Content>
				</Dialog.Overlay>
			</Dialog.Portal>
		</Dialog.Root>
	);
}