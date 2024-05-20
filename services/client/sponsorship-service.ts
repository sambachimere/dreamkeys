import { createHash } from 'crypto';
import { createClient } from "@/lib/supabase/client";
import { User } from "@supabase/gotrue-js";
import { Profiles } from "@/services/client/profile-service";
import { Database } from "@/types/database/schema";


export enum SPONSORSHIP_PARAMS {
	REFERRAL_CODE = "referral-code"
}

enum SPONSORSHIP_URL {
	CLIENT_BASE_PATH = "/sign-up?" + SPONSORSHIP_PARAMS.REFERRAL_CODE + "="
}

const supabase = createClient();

export interface GodsonsType {
	id: number,
	user_id: string,
	created_at: string,
	profiles: {
		first_name: string,
		last_name: string,
		profile_id: string
	}
}

export interface SponsorshipsType {
	id: number,
	sponsor_id: string,
	user_id: string,
	created_at: string,
	treated: boolean,
	sponsor_profiles: {
		first_name: string,
		last_name: string,
		email: string,
		phone_number: string,
		profile_id: string
	},
	profiles: {
		first_name: string,
		last_name: string,
		email: string,
		phone_number: string,
		profile_id: string
	}
}

export type Sponsorships = Database["public"]["Tables"]["sponsorship"];

export class SponsorshipService {
	
	private readonly sponsorshipLink: string;
	//private readonly godsons: string[];
	private readonly referralCodeLength: number = 12;
	
	constructor() {
		this.sponsorshipLink = SPONSORSHIP_URL.CLIENT_BASE_PATH;
		//this.godsons = [];
	}
	
	public async add(user: User, sponsorReferralCode: string): Promise<any> {
		const {
			sponsor_id,
			sub,
			type,
		} = user.user_metadata;
		
		console.log(user.user_metadata)
		if (sub === sponsor_id) {
			throw new Error("Self-sponsorship is not possible.");
		}
		
		console.log({
			user_id: sub,
			sponsor_id,
			referral_code: sponsorReferralCode,
			sponsor_type: type,
			treated: false
		})
		
		const newSponsorship = {
			user_id: sub,
			sponsor_id,
			referral_code: sponsorReferralCode,
			sponsor_type: type,
			treated: false
		};
		
		const { data, error } = await supabase
			.from('sponsorship')
			.insert(newSponsorship)
			.select()
		
		if (error) {
			throw new Error(error.message);
		}
		
		
		if (data && data.length > 0) {
			return data[0].id;
		} else {
			return null;
		}
		
	}
	
	public async createReferralCode(firstName: string): Promise<string> {
		return new Promise<string>(async (resolve, reject) => {
			let referralCode: string;
			referralCode = await this.generateReferralCode(firstName);
			
			this.checkReferralCode(referralCode)
				.then((exists) => {
					if (exists) {
						console.warn('referral code already exist !')
						this.createReferralCode(firstName)
							.then(resolve)
							.catch(reject);
					} else {
						console.log({ referralCode })
						resolve(referralCode);
					}
				})
				.catch((error) => {
					reject(error);
				});
		});
	}
	
	public async getSponsorByReferralCode(referralCode: string | null): Promise<Profiles["Row"]> {
		
		const { data, error } = await supabase
			.from('profiles')
			.select('*')
			.eq('referral_code', referralCode);
		
		if (error) {
			throw new Error(error.message);
		}
		
		
		if (data && data.length > 0) {
			return data[0];
		} else {
			return null;
		}
	}
	
	public getLink(referralCode: string | null): string {
		if (!referralCode) return ""
		return this.sponsorshipLink + referralCode;
	}
	
	public async getGodsons(sponsorId: string): Promise<GodsonsType[] | any> {
		try {
			const { data, error } = await supabase
				.from('sponsorship')
				.select(`
					id,
					user_id,
					created_at,
					profiles:user_id(
						first_name,
						last_name,
						profile_id
					)
				`)
				.eq('sponsor_id', sponsorId)
				.order('created_at', { ascending: false });
			
			if (error) {
				throw new Error(error.message);
			}
			
			return data || [];
		} catch (error) {
			throw new Error('Erreur lors de la récupération des filleuls: ' + error.message);
		}
	}
	
	public async getSponsorships(page: number = 0, pageSize: number = 10): Promise<SponsorshipsType[] | any> {
		try {
			const from = page * pageSize;
			const to = from + pageSize - 1;
			const { data, error, count } = await supabase
				.from('sponsorship')
				.select(`
					id,
					user_id,
					sponsor_id,
					created_at,
					treated,
					profiles:user_id(
						first_name,
						last_name,
						email,
						phone_number,
						profile_id
					),
					sponsor_profiles:sponsor_id(
						first_name,
						last_name,
						email,
						phone_number,
						profile_id
					)
				`, { count: 'exact' })
				.order('treated', { ascending: true })
				.order('created_at', { ascending: false })
				.range(from, to);
			if (error) {
				throw new Error(error.message);
			}
			return { data: data || [], totalResults: count || 0 }
		} catch (error) {
			throw new Error('Erreur lors de la récupération des partenariats: ' + error.message);
		}
	}
	
	public async updateSponsorships(sponsorshipsId: number, treated: boolean): Promise<Sponsorships["Update"]> {
		try {
			
			const { data, error, status } = await supabase //
				.from("sponsorship")
				.update({
					treated,
					updated_at: new Date().toISOString()
				})
				.eq('id', sponsorshipsId)
				.select("*")
				.single();
			
			if (error) {
				throw new Error(error.message);
			}
			
			return data
		} catch (error) {
			throw new Error('Erreur lors de la récupération des partenariats: ' + error.message);
		}
	}
	
	private async generateReferralCode(firstName: string, referralCodeLength: number = this.referralCodeLength): Promise<string> {
		return new Promise<string>((resolve, reject) => {
			const randomString = Math.random().toString(36).substring(2, 15) + Math.random().toString(36).substring(2, 15);
			const combinedString = firstName + randomString;
			const hash = createHash('sha256').update(combinedString);
			const referralCode = hash.digest('hex').substring(0, referralCodeLength);
			
			console.log({ REFERRAL_CODE: referralCode })
			
			resolve(referralCode);
		});
	}
	
	private async checkReferralCode(referralCode: string | null): Promise<boolean> {
		return new Promise<boolean>((resolve, reject) => {
			supabase
				.from('profiles')
				.select('referral_code')
				.eq('referral_code', referralCode)
				.then(({ data, error }) => {
					if (error) {
						reject(error.message);
						return;
					}
					resolve(data && data.length > 0);
				})
		});
	}
	
}

export const sponsorshipService = new SponsorshipService();