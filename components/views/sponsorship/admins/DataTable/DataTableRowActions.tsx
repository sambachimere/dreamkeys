"use client"

import { DotsHorizontalIcon } from "@radix-ui/react-icons"
import { Row } from "@tanstack/react-table"

import { Button } from "@/components/ui/button"
import {
	DropdownMenu,
	DropdownMenuContent,
	DropdownMenuItem,
	DropdownMenuRadioGroup,
	DropdownMenuRadioItem,
	DropdownMenuSeparator,
	DropdownMenuShortcut,
	DropdownMenuSub,
	DropdownMenuSubContent,
	DropdownMenuSubTrigger,
	DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

import { sponsorshipsSchema } from "./data/schema"
import { Switch } from "@/components/ui/switch"
import { useEffect, useState } from "react";
import { sponsorshipService } from "@/services/client/sponsorship-service";

interface DataTableRowActionsProps<TData> {
	row: Row<TData>
}

export function DataTableRowActions<TData>(
	{
		row,
	}: DataTableRowActionsProps<TData>) {
	const sponsorships = sponsorshipsSchema.parse(row.original)
	
	const [isTreated, setIsTreated] = useState<boolean>(sponsorships.treated)
	
	useEffect(() => {
		setIsTreated(sponsorships.treated)
	}, [sponsorships.treated])
	
	
	const handleSwitchChange = async (treated: boolean) => {
		setIsTreated(treated)
		try {
			await sponsorshipService.updateSponsorships(sponsorships.id, treated)
			//console.log(`Status updated for ID: ${sponsorships.id}, Treated: ${treated}`)
		} catch (error) {
			console.error("Failed to update sponsorship status", error)
			setIsTreated(!treated)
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