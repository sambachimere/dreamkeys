"use client"

import { ColumnDef } from "@tanstack/react-table"

import { Checkbox } from "@/components/ui/checkbox"

import { SPONSORSHIPS_STATUS, statuses } from "./data/data"
import { SponsorshipsSchema } from "./data/schema"
import { DataTableColumnHeader } from "./DataTableColumnHeader"
import { DataTableRowActions } from "./DataTableRowActions"
import React, { JSX } from "react";

enum COLUMN_ID {
	C1 = "select",
	C2 = "actions",
}

export enum TITLE  {
	T1 = "ID",
	T2 = "Nom sponsor",
	T3 = "Prénom sponsor",
	T4 = "Email sponsor",
	T5 = "Tel sponsor",
	T6 = "Nom filleul",
	T7 = "Prénom filleul",
	T8 = "Email filleul",
	T9 = "Tel filleul",
	T10 = "Crée le",
	T11 = "Traité"
}

export enum ACCESSOR_KEY {
	K1 = "id",
	K2 = "sponsor_firstname",
	K3 = "sponsor_lastname",
	K4 = "sponsor_email",
	K5 = "sponsor_phone_number",
	K6 = "filleul_firstname",
	K7 = "filleul_lastname",
	K8 = "filleul_email",
	K9 = "filleul_phone_number",
	K10 = "created_at",
	K11 = "treated",
}

export const columns: ColumnDef<SponsorshipsSchema>[] = [
	{
		id: COLUMN_ID.C1,
		header: ({ table }) => (
			<Checkbox
				checked={table.getIsAllPageRowsSelected() || table.getIsSomePageRowsSelected()}
				onCheckedChange={(value) => table.toggleAllPageRowsSelected(!!value)}
				aria-label="Select all"
				className="translate-y-[2px]"
			/>
		),
		cell: ({ row }) => (
			<Checkbox
				checked={row.getIsSelected()}
				onCheckedChange={(value) => row.toggleSelected(!!value)}
				aria-label="Select row"
				className="translate-y-[2px]"
			/>
		),
		enableSorting: false,
		enableHiding: false,
	},
	{
		accessorKey: ACCESSOR_KEY.K1,
		header: ({ column }) => (
			<DataTableColumnHeader column={column} title={ TITLE.T1 } />
		),
		cell: ({ row }) => <div className="w-[80px]">{row.getValue(ACCESSOR_KEY.K1)}</div>,
		enableSorting: false,
		enableHiding: false,
	},
	{
		accessorKey: ACCESSOR_KEY.K2,
		header: ({ column }) => (
			<DataTableColumnHeader column={column} title={ TITLE.T2 } />
		),
		cell: ({ row }) => {
			
			return (
				<div className="flex space-x-2">
					<span className="max-w-[500px] truncate font-medium">
            {row.getValue(ACCESSOR_KEY.K2)}
          </span>
				</div>
			)
		},
	},
	{
		accessorKey: ACCESSOR_KEY.K3,
		header: ({ column }) => (
			<DataTableColumnHeader column={column} title={ TITLE.T3 } />
		),
		cell: ({ row }) => {
			
			return (
				<div className="flex space-x-2">
					<span className="max-w-[500px] truncate font-medium">
            {row.getValue(ACCESSOR_KEY.K3)}
          </span>
				</div>
			)
		},
	},
	{
		accessorKey: ACCESSOR_KEY.K4,
		header: ({ column }) => (
			<DataTableColumnHeader column={column} title={ TITLE.T4 } />
		),
		cell: ({ row }) => {
			
			return (
				<div className="flex space-x-2">
					<span className="max-w-[500px] truncate font-medium">
            {row.getValue(ACCESSOR_KEY.K4)}
          </span>
				</div>
			)
		},
	},
/*	{
		accessorKey: ACCESSOR_KEY.K5,
		header: ({ column }) => (
			<DataTableColumnHeader column={column} title={ TITLE.T5 } />
		),
		cell: ({ row }) => {
			const status = statuses.find(
				(status: any) => status.value === row.getValue(ACCESSOR_KEY.K5)
			)
			
			if (!status) {
				return null
			}
			
			return (
				<div className="flex w-auto items-center">
					{/!*{status.icon && (
						<status.icon className={buildItemStatusStyle(status.value)}/>
					)}*!/}
					<span className="max-w-[500px]  font-medium">
            {row.getValue(ACCESSOR_KEY.K5)}
          </span>
				</div>
			)
		},
		filterFn: (row, id, value) => {
			return value.includes(row.getValue(id))
		},
	},*/
	{
		accessorKey: ACCESSOR_KEY.K5,
		header: ({ column }) => (
			<DataTableColumnHeader column={column} title={ TITLE.T5 } />
		),
		cell: ({ row }) => {
			
			return (
				<div className="flex space-x-2">
					<span className="max-w-[500px] truncate font-medium">
            {row.getValue(ACCESSOR_KEY.K5)}
          </span>
				</div>
			)
		},
	},
	{
		accessorKey: ACCESSOR_KEY.K6,
		header: ({ column }) => (
			<DataTableColumnHeader column={column} title={ TITLE.T6 } />
		),
		cell: ({ row }) => {
			
			return (
				<div className="flex space-x-2">
					<span className="max-w-[500px] truncate font-medium">
            {row.getValue(ACCESSOR_KEY.K6)}
          </span>
				</div>
			)
		},
	},
	{
		accessorKey: ACCESSOR_KEY.K7,
		header: ({ column }) => (
			<DataTableColumnHeader column={column} title={ TITLE.T7 } />
		),
		cell: ({ row }) => {
			
			return (
				<div className="flex space-x-2">
					<span className="max-w-[500px] truncate font-medium">
            {row.getValue(ACCESSOR_KEY.K7)}
          </span>
				</div>
			)
		},
	},
	{
		accessorKey: ACCESSOR_KEY.K8,
		header: ({ column }) => (
			<DataTableColumnHeader column={column} title={ TITLE.T8 } />
		),
		cell: ({ row }) => {
			
			return (
				<div className="flex space-x-2">
					<span className="max-w-[500px] truncate font-medium">
            {row.getValue(ACCESSOR_KEY.K8)}
          </span>
				</div>
			)
		},
	},
	{
		accessorKey: ACCESSOR_KEY.K9,
		header: ({ column }) => (
			<DataTableColumnHeader column={column} title={ TITLE.T9 } />
		),
		cell: ({ row }) => {
			
			return (
				<div className="flex space-x-2">
					<span className="max-w-[500px] truncate font-medium">
            {row.getValue(ACCESSOR_KEY.K9)}
          </span>
				</div>
			)
		},
	},
	{
		accessorKey: ACCESSOR_KEY.K10,
		header: ({ column }) => (
			<DataTableColumnHeader column={column} title={ TITLE.T10 } />
		),
		cell: ({ row }) => {
			
			return (
				<div className="flex space-x-2">
					<span className="max-w-[500px] truncate font-medium">
            {row.getValue(ACCESSOR_KEY.K10)}
          </span>
				</div>
			)
		},
	},
	{
		accessorKey: ACCESSOR_KEY.K11,
		header: ({ column }) => (
			<DataTableColumnHeader column={column} title={ TITLE.T11 } />
		),
		cell: ({ row }) => {
			const status = statuses.find(
				(status: any) => status.value === row.getValue(ACCESSOR_KEY.K11)
			)
			
			if (!status) {
				return null
			}
			
			return (
				<div className="flex w-auto items-center">
					{status.icon && (
						<status.icon />
					)}
					<span className="ml-2 max-w-[800px] font-medium">
           {buildItemStatus(row.getValue(ACCESSOR_KEY.K11))}
          </span>
				</div>
			)
		},
		filterFn: (row, id, value) => {
			return value.includes(row.getValue(id))
		},
	},

	{
		id: COLUMN_ID.C2,
		cell: ({ row }) => <DataTableRowActions row={row} />,
	},
]

export const buildItemStatus = (item: boolean): string => {
	let value: string = "";
	
	switch (item) {
		case true:
			value = SPONSORSHIPS_STATUS.TREATED;
			break;
		case false:
			value = SPONSORSHIPS_STATUS.NO_TREATED;
			break;
	}
	
	return value
}