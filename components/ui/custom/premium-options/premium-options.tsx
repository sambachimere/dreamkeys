import styles from "./premium.module.css"
import Image from "next/image";
import { Badge } from "@/components/ui/badge";
import React from "react";

export enum IconName {
	CALC = 'CALC',
	SALES = 'SALES',
	HOME_LOVE = 'HOME_LOVE',
	MAP = 'MAP',
}

type PremiumOptions = {
	options: {
		title: string;
		subTitle?: string;
		icon: { name: IconName, height?: number, width?: number },
		optionDetails: {
			title: string;
			text: string;
		}[],
		divider: boolean
	}[]
}

const buildIcon = (name: IconName, height: number = 30, width: number = 30): React.JSX.Element => {
	let iconPath: string;
	
	switch (name) {
		case IconName.CALC:
			iconPath = "/icons/calc.webp"
			break
		case IconName.SALES:
			iconPath = "/icons/sales.webp"
			break
		case IconName.HOME_LOVE:
			iconPath = "/icons/home-love.webp"
			break
		case IconName.MAP:
			iconPath = "/logos/dreamkeys-map-pin.svg"
			break
		default:
			throw new Error("This icon name doesn't exist !")
	}
	
	return <Image
		src={ iconPath }
		alt={ "icon" + "-" + name }
		height={ height }
		width={ width }
	/>
}

export default function PremiumOptions(props: PremiumOptions) {
	const { options } = props
	return (
		<div className={styles.container}>
			{ options.map((option, index) => (
				<div key={ index }>
					{ option.divider && <hr className={ styles.divider }/> }
					<div className={ "flex flex-col w-full items-center gap-x-16" }>
						
						<div className={ "flex w-full justify-between sm:pr-6 items-center gap-x-4" }>
							<div className={ "flex gap-x-2 sm:gap-x-4 items-center" }>
								{ buildIcon(option.icon.name, option.icon.height, option.icon.width) }
								<div>
									<h2 className={ "text-sm sm:text-xl text-start font-semibold" }>
										{ option.title }
									</h2>
									{ option.subTitle && <p className={ "font-normal text-sm" }>{ option.subTitle }</p> }
								</div>
							</div>
							<Badge className={ styles.badge }>Premium</Badge>
						</div>
						
						<ul className={ styles.list }>
							{ option.optionDetails.map((details, index) => (
								<li className={ styles.itemList } key={ index }>
									{ details.title }
									<p className={ "font-normal text-sm" }>
										{ details.text }
									</p>
								</li>
							)) }
						</ul>
					</div>
				</div>
			)) }
		
		</div>
	)
}