import { DataTable } from "@/components/views/sponsorship/admins/DataTable/DataTable";
import { columns } from "@/components/views/sponsorship/admins/DataTable/columns";

export default function SponsorshipsPage() {
	
	return (
		<div className="p-4">
			<DataTable columns={ columns }/>
		</div>
	)
}