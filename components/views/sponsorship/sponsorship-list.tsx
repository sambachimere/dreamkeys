import {
	Avatar,
	AvatarFallback,
	AvatarImage,
} from "@/components/ui/avatar"
import {
	Card,
	CardContent,
	CardHeader,
	CardTitle,
} from "@/components/ui/card"

interface SponsorshipListProps {
	item: {
		initial: string,
		firstname: string,
		lastname: string,
		createdAt: string
	}[]
}

export default function SponsorshipList(props: SponsorshipListProps): JSX.Element {
	return (
		<Card className={"border-none pt-4"}>
			<CardContent className="grid gap-8">
				{ props.item.map((item, key) => (
					<div key={key} className="flex items-center gap-4">
						<Avatar className="hidden h-9 w-9 sm:flex">
							<AvatarFallback className={""}>{ item.initial }</AvatarFallback>
						</Avatar>
						<div className="grid gap-1">
							<p className="text-sm font-medium leading-none ">{ item.firstname } { item.lastname }</p>
							<p className="text-sm text-muted-foreground">
								{"Compte crée le "}{ item.createdAt }
							</p>
						</div>
					</div>
				)) }
			</CardContent>
		</Card>
	)
}


