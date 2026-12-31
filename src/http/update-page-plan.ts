import 'server-only'

import type { DocumentReference } from 'firebase-admin/firestore'

import type { PageDTO } from '@/dtos/page'
import { DB } from '@/lib/firebase'
import { pageSlugSchema } from '@/schemas/page-slug'
import { getAnnualPlanEnd } from '@/utils/page-plan'

type PlanData = Pick<
	Partial<PageDTO>,
	'isPaid' | 'subscriptionId' | 'subscriptionEndedAt' | 'annualPlanEndsAt' | 'annualCheckoutId'
>

type UpdatePlanParams = {
	slug: string
	getChanges: (page: PageDTO) => PlanData | null
}

/** A page that does not exist is only logged. An error would make Stripe repeat the event for days. */
const updatePlan = async ({ slug, getChanges }: Readonly<UpdatePlanParams>) => {
	if (!pageSlugSchema.safeParse(slug).success) {
		console.error('Stripe event with an invalid page slug')
		return
	}

	const ref = DB.collection('pages').doc(slug) as DocumentReference<PageDTO, PageDTO>

	await DB.runTransaction(async (transaction) => {
		const page = (await transaction.get(ref)).data()

		if (!page) {
			console.error('Stripe event for a page that does not exist', slug)
			return
		}

		const changes = getChanges(page)

		if (changes) transaction.update(ref, changes)
	})
}

type ApplyAnnualPlanParams = {
	slug: string
	checkoutId: string
	paidAt: number
}

export async function applyAnnualPlan({ slug, checkoutId, paidAt }: Readonly<ApplyAnnualPlanParams>) {
	await updatePlan({
		slug,
		getChanges: ({ annualCheckoutId, annualPlanEndsAt }) => {
			if (annualCheckoutId === checkoutId) return null

			return {
				annualCheckoutId: checkoutId,
				annualPlanEndsAt: getAnnualPlanEnd({ paidAt, currentPlanEndsAt: annualPlanEndsAt }),
			}
		},
	})
}

type ApplySubscriptionParams = {
	slug: string
	subscriptionId: string
	isActive: boolean
	endsAt: number | null
}

export async function applySubscription({ slug, subscriptionId, isActive, endsAt }: Readonly<ApplySubscriptionParams>) {
	await updatePlan({
		slug,
		getChanges: (page) => {
			const isOldSubscription = !!page.subscriptionId && page.subscriptionId !== subscriptionId

			if (!isActive && isOldSubscription) return null

			return { isPaid: isActive, subscriptionId, subscriptionEndedAt: isActive ? endsAt : null }
		},
	})
}
