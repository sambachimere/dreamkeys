"use client"

import * as React from "react"
import {
	ColumnDef,
	ColumnFiltersState,
	SortingState,
	VisibilityState,
	flexRender,
	getCoreRowModel,
	getFacetedRowModel,
	getFacetedUniqueValues,
	getFilteredRowModel,
	getPaginationRowModel,
	getSortedRowModel,
	useReactTable,
	PaginationState
} from "@tanstack/react-table"

import {
	Table,
	TableBody,
	TableCell,
	TableHead,
	TableHeader,
	TableRow,
} from "@/components/ui/table"

import {
	keepPreviousData,
	useQuery,
} from '@tanstack/react-query'

import { DataTablePagination } from "./DataTablePagination"
import { DataTableToolbar } from "./DataTableToolbar"
import { sponsorshipService } from "@/services/client/sponsorship-service";
import { formatSponsorshipsData, formatSponsorshipsDataType } from "@/lib/sponsorship/formatSponsorshipsData";
import { useEffect, useState } from "react";
import { useSponsorshipsStore } from "@/stores/SponsorShipsStore";

interface DataTableProps<TData, TValue> {
	columns: ColumnDef<TData, TValue>[]
}


export function DataTable<TData, TValue>(
	{
		columns,
	}: DataTableProps<TData, TValue>) {
	
	const [rowSelection, setRowSelection] = React.useState({})
	const [columnVisibility, setColumnVisibility] = React.useState<VisibilityState>({})
	const [columnFilters, setColumnFilters] = React.useState<ColumnFiltersState>(
		[]
	)
	const [sorting, setSorting] = React.useState<SortingState>([])
	const [{ pageIndex, pageSize }, setPagination] = React.useState<PaginationState>({
		pageIndex: 0,
		pageSize: 10,
	})
	const { sponsorshipsData, setDataSponsorships } = useSponsorshipsStore()
	
	const [pageCount, setPageCount] = useState(0);
	const defaultData = React.useMemo(() => [], [])
	
	const table = useReactTable({
		data: sponsorshipsData ?? defaultData,
		pageCount,
		columns,
		state: {
			sorting,
			columnVisibility,
			rowSelection,
			columnFilters,
			pagination: { pageIndex, pageSize },
		},
		manualPagination: true,
		enableRowSelection: true,
		onRowSelectionChange: setRowSelection,
		onSortingChange: setSorting,
		onColumnFiltersChange: setColumnFilters,
		onColumnVisibilityChange: setColumnVisibility,
		getCoreRowModel: getCoreRowModel(),
		getFilteredRowModel: getFilteredRowModel(),
		getPaginationRowModel: getPaginationRowModel(),
		getSortedRowModel: getSortedRowModel(),
		getFacetedRowModel: getFacetedRowModel(),
		getFacetedUniqueValues: getFacetedUniqueValues(),
		onPaginationChange: setPagination,
		debugTable: true,
	})
	
	useEffect(() => {
		sponsorshipService.getSponsorships(pageIndex, pageSize)
			.then((sponsorships) => {
				setDataSponsorships(formatSponsorshipsData(sponsorships.data))
				setPageCount(Math.ceil(sponsorships.totalResults / pageSize))
			})
			.catch((err: any) => {
				console.error(err.message)
			})
	}, [pageIndex, pageSize])
	
	return (
		<div className="space-y-4">
			<DataTableToolbar table={ table }/>
			<div className="rounded-md border">
				<Table>
					<TableHeader>
						{ table.getHeaderGroups().map((headerGroup) => (
							<TableRow key={ headerGroup.id }>
								{ headerGroup.headers.map((header) => {
									return (
										<TableHead key={ header.id } colSpan={ header.colSpan }>
											{ header.isPlaceholder
												? null
												: flexRender(
													header.column.columnDef.header,
													header.getContext()
												) }
										</TableHead>
									)
								}) }
							</TableRow>
						)) }
					</TableHeader>
					<TableBody>
						{ table.getRowModel().rows?.length ? (
							table.getRowModel().rows.map((row) => (
								<TableRow
									key={ row.id }
									data-state={ row.getIsSelected() && "selected" }
								>
									{ row.getVisibleCells().map((cell) => (
										<TableCell key={ cell.id }>
											{ flexRender(
												cell.column.columnDef.cell,
												cell.getContext()
											) }
										</TableCell>
									)) }
								</TableRow>
							))
						) : (
							<TableRow>
								<TableCell
									colSpan={ columns.length }
									className="h-24 text-center text-sm text-slate-500"
								>
									Aucun parrainage enregistré pour le moment.
								</TableCell>
							</TableRow>
						) }
					</TableBody>
				</Table>
			</div>
			<DataTablePagination table={ table }/>
		</div>
	)
}