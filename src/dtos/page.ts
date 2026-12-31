export type PageCustomLinks = Record<'link1' | 'link2' | 'link3', { title: string; url: string }>

export type PageSocialMediaLinks = Record<
	'github' | 'linkedin' | 'twitter' | 'instagram' | 'youtube' | 'facebook',
	string
>

export type PageDTO = {
	name: string
	slug: string
	description: string
	imagePath: string | null
	/** Active monthly subscription. The annual plan uses "annualPlanEndsAt". */
	isPaid: boolean
	userId: string
	totalVisits: number
	trialEndsAt: number
	createdAt: number
	updatedAt: number
	/** End of a subscription that was canceled but is still paid. */
	subscriptionEndedAt: number | null
	subscriptionId?: string | null
	annualPlanEndsAt?: number | null
	/** Last annual checkout that was applied, so a repeated webhook does not extend the plan twice. */
	annualCheckoutId?: string | null
	socialMedia: PageSocialMediaLinks
	customLinks: PageCustomLinks
}
