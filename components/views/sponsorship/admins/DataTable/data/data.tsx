import {
	StopwatchIcon,
	CheckCircledIcon,
} from "@radix-ui/react-icons"

export enum SPONSORSHIPS_STATUS {
	TREATED = "Traité",
	NO_TREATED = " Non traité"
}

export const statuses = [
	{
		value: true,
		label: SPONSORSHIPS_STATUS.TREATED,
		icon: CheckCircledIcon
	},
	{
		value: false,
		label: SPONSORSHIPS_STATUS.NO_TREATED,
		icon: StopwatchIcon
	},
]