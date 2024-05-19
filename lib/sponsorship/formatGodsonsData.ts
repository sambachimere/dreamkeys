import { GodsonsType } from "@/services/client/sponsorship-service";
import { formatDate } from "@/lib/utils";

export type formatGodsonsDataType =  {
	initial: string,
	firstname: string,
	lastname: string,
	createdAt: string
}

const capitalize = (str: string) => str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();

export function formatGodsonsData(godsonsData: GodsonsType[]): formatGodsonsDataType[] {
	return godsonsData.map(godson => {
		return {
			initial: godson.profiles.first_name.charAt(0).toUpperCase() + godson.profiles.last_name.charAt(0).toUpperCase(),
			firstname: capitalize(godson.profiles.first_name),
			lastname: capitalize(godson.profiles.last_name),
			createdAt: formatDate(godson.created_at)
		};
	});
}