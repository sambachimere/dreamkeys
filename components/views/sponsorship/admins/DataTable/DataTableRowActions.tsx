"use client"

import { Row } from "@tanstack/react-table"
import { sponsorshipsSchema } from "./data/schema"
import { Switch } from "@/components/ui/switch"
import { useEffect, useState } from "react";
import { sponsorshipService } from "@/services/client/sponsorship-service";
import { useSponsorshipsStore } from "@/stores/SponsorShipsStore";

interface DataTableRowActionsProps<TData> {
	row: Row<TData>
}

export function DataTableRowActions<TData>(
	{
		row,
	}: DataTableRowActionsProps<TData>) {
	
	const { updateSponsorshipStatus } = useSponsorshipsStore()
	const sponsorships = sponsorshipsSchema.parse(row.original)
	const [isTreated, setIsTreated] = useState<boolean>(sponsorships.treated)
	
	
	useEffect(() => {
		setIsTreated(sponsorships.treated)
	}, [sponsorships.treated])
	
	const handleSwitchChange = async (treated: boolean) => {
		setIsTreated(treated)
		row.original = {...row.original, treated}
		row._valuesCache = {...row._valuesCache, treated}
		updateSponsorshipStatus(sponsorships.id, treated)
		try {
			await sponsorshipService.updateSponsorships(sponsorships.id, treated)
			//console.log(`Status updated for ID: ${sponsorships.id}, Treated: ${treated}`)
		} catch (error) {
			console.error("Failed to update sponsorship status", error)
			updateSponsorshipStatus(sponsorships.id, !treated)
		}
	}
	
	return (
		<div className="flex items-center space-x-2">
			<Switch
				id="treated-mode"
				checked={isTreated}
				onCheckedChange={handleSwitchChange}
				className={"data-[state=checked]:bg-pinkDK"}
			/>
		</div>
	)
}