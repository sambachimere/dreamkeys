import { GodsonsType, SponsorshipsType } from "@/services/client/sponsorship-service";
import { formatDate } from "@/lib/utils";
import { z } from "zod";

export type formatSponsorshipsDataType = {
	id: number,
	sponsor_firstname: string,
	sponsor_lastname: string,
	sponsor_email: string,
	sponsor_phone_number: string,
	filleul_firstname: string,
	filleul_lastname: string,
	filleul_email: string,
	filleul_phone_number: string,
	created_at: string,
	treated: boolean,
}

export function formatSponsorshipsData(sponsorshipsData: SponsorshipsType[]): formatSponsorshipsDataType[] {
	if(!sponsorshipsData) return []
	
	return sponsorshipsData.map(sponsorship => {
		return {
			id: sponsorship.id,
			sponsor_firstname: sponsorship.sponsor_profiles.first_name,
			sponsor_lastname: sponsorship.sponsor_profiles.last_name,
			sponsor_email: sponsorship.sponsor_profiles.email,
			sponsor_phone_number: sponsorship.sponsor_profiles.phone_number,
			filleul_firstname: sponsorship.profiles.first_name,
			filleul_lastname: sponsorship.profiles.last_name,
			filleul_email: sponsorship.profiles.email,
			filleul_phone_number: sponsorship.profiles.phone_number,
			created_at: formatDate(sponsorship.created_at),
			treated: sponsorship.treated,
		};
	});
}