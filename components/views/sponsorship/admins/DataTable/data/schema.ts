import { z } from "zod"

// We're keeping a simple non-relational schema here.
// IRL, you will have a schema for your data models.
export const sponsorshipsSchema = z.object({
	id: z.number(),
	sponsor_firstname: z.string(),
	sponsor_lastname: z.string(),
	sponsor_email: z.string(),
	sponsor_phone_number: z.string(),
	filleul_firstname: z.string(),
	filleul_lastname: z.string(),
	filleul_email: z.string(),
	filleul_phone_number: z.string(),
	created_at: z.string(),
	treated: z.boolean()
})

export type SponsorshipsSchema = z.infer<typeof sponsorshipsSchema>