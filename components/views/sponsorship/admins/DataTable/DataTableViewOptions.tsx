"use client"

import { DropdownMenuTrigger } from "@radix-ui/react-dropdown-menu"
import { MixerHorizontalIcon } from "@radix-ui/react-icons"
import { Table } from "@tanstack/react-table"

import { Button } from "@/components/ui/button"
import {
	DropdownMenu,
	DropdownMenuCheckboxItem,
	DropdownMenuContent,
	DropdownMenuLabel,
	DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu"
import { ACCESSOR_KEY, TITLE } from "@/components/views/sponsorship/admins/DataTable/columns";

interface DataTableViewOptionsProps<TData> {
	table: Table<TData>
}

export function DataTableViewOptions<TData>(
	{
		table,
	}: DataTableViewOptionsProps<TData>) {
	return (
		<DropdownMenu>
			<DropdownMenuTrigger asChild>
				<Button
					variant="outline"
					size="sm"
					className="ml-auto hidden h-8 lg:flex"
				>
					<MixerHorizontalIcon className="mr-2 h-4 w-4"/>
					Voir
				</Button>
			</DropdownMenuTrigger>
			<DropdownMenuContent align="end" className="w-[150px]">
				<DropdownMenuLabel>{ "Sélectionner colonnes" }</DropdownMenuLabel>
				<DropdownMenuSeparator/>
				{ table
					.getAllColumns()
					.filter(
						(column) =>
							typeof column.accessorFn !== "undefined" && column.getCanHide()
					)
					.map((column) => {
						return (
							<DropdownMenuCheckboxItem
								key={ column.id }
								className="capitalize"
								checked={ column.getIsVisible() }
								onCheckedChange={ (value) => column.toggleVisibility(!!value) }
							>
								{ buildItemView(column.id) }
							</DropdownMenuCheckboxItem>
						)
					}) }
			</DropdownMenuContent>
		</DropdownMenu>
	)
}

const buildItemView = (item: string): string => {
	let value: string = item;
	
	switch (item) {
		case ACCESSOR_KEY.K2:
			value = TITLE.T2;
			break;
		case ACCESSOR_KEY.K3:
			value = TITLE.T3;
			break;
		case ACCESSOR_KEY.K4:
			value = TITLE.T4;
			break;
		case ACCESSOR_KEY.K5:
			value = TITLE.T5;
			break;
		case ACCESSOR_KEY.K6:
			value = TITLE.T6;
			break;
		case ACCESSOR_KEY.K7:
			value = TITLE.T7;
			break;
		case ACCESSOR_KEY.K8:
			value = TITLE.T8;
			break;
		case ACCESSOR_KEY.K9:
			value = TITLE.T9;
			break;
		case ACCESSOR_KEY.K10:
			value = TITLE.T10;
			break;
		case ACCESSOR_KEY.K11:
			value = TITLE.T11;
			break;
	}
	
	return value
}