"use client"

import { Cross2Icon } from "@radix-ui/react-icons"
import { Table } from "@tanstack/react-table"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { DataTableViewOptions } from "./DataTableViewOptions"

import { statuses } from "./data/data"
import { DataTableFacetedFilter } from "./DataTableFacetedFilter"
import { ACCESSOR_KEY, buildItemStatus, TITLE } from "@/components/views/sponsorship/admins/DataTable/columns";
import React from "react";

interface DataTableToolbarProps<TData> {
	table: Table<TData>
}

export function DataTableToolbar<TData>(
	{
		table,
	}: DataTableToolbarProps<TData>) {
	const isFiltered = table.getState().columnFilters.length > 0

	
	return (
		<div className="flex items-center justify-between">
			<div className="flex flex-1 items-center space-x-2">
			
				{ table.getColumn(ACCESSOR_KEY.K11) && (
					<DataTableFacetedFilter
						column={ table.getColumn(ACCESSOR_KEY.K11) }
						title={ TITLE.T11 }
						options={ statuses }
					/>
				) }
				
				{ isFiltered && (
					<Button
						variant="ghost"
						onClick={ () => table.resetColumnFilters() }
						className="h-8 px-2 lg:px-3"
					>
						{ "Réinitialiser" }
						<Cross2Icon className="ml-2 h-4 w-4"/>
					</Button>
				) }
			</div>
			<DataTableViewOptions table={ table }/>
		</div>
	)
}