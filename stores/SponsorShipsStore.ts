import { create } from "zustand";
import { formatSponsorshipsDataType } from "@/lib/sponsorship/formatSponsorshipsData";
import { devtools } from "zustand/middleware";


interface SponsorshipsState {
	sponsorshipsData: formatSponsorshipsDataType[]
	setDataSponsorships: (data: formatSponsorshipsDataType[]) => void
	updateSponsorshipStatus: (id: number, treated: boolean) => void
}

export const useSponsorshipsStore = create<SponsorshipsState>()(
	devtools(
		(set) => ({
			sponsorshipsData: [],
			
			setDataSponsorships: (data) => {
				set({ sponsorshipsData: data })
			},
			
			updateSponsorshipStatus: (id, treated) => {
				set((state) => ({
					sponsorshipsData: state.sponsorshipsData.map((item) =>
						item.id === id ? { ...item, treated } : item
					)
				}))
			}
		}), {
			name: "SponsorshipsStore"
		}
	),
)