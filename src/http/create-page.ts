import 'server-only'

import { Timestamp } from 'firebase-admin/firestore'

import type { PageDTO } from '@/dtos/page'
import { DB } from '@/lib/firebase'

type CreatePageRequest = {
	slug: string
	userId: string
	name: string
	trialEndsAt: number
}

type CreatePageResponse = 'created' | 'slug-in-use' | 'user-has-page'

export async function createPage({ slug, userId, name, trialEndsAt }: CreatePageRequest): Promise<CreatePageResponse> {
	const pages = DB.collection('pages')
	const pageRef = pages.doc(slug)

	const now = Timestamp.now().toMillis()

	const page: PageDTO = {
		userId,
		name,
		description: '',
		imagePath: null,
		totalVisits: 0,
		slug,
		isPaid: false,
		socialMedia: {
			github: '',
			linkedin: '',
			twitter: '',
			instagram: '',
			youtube: '',
			facebook: '',
		},
		customLinks: {
			link1: { title: '', url: '' },
			link2: { title: '', url: '' },
			link3: { title: '', url: '' },
		},
		trialEndsAt,
		subscriptionEndedAt: null,
		subscriptionId: null,
		annualPlanEndsAt: null,
		annualCheckoutId: null,
		createdAt: now,
		updatedAt: now,
	}

	// The transaction stops two people from taking the same slug, and one person from creating two pages.
	return DB.runTransaction(async (transaction) => {
		const [currentPage, userPages] = await Promise.all([
			transaction.get(pageRef),
			transaction.get(pages.where('userId', '==', userId).limit(1)),
		])

		if (!userPages.empty) return 'user-has-page'
		if (currentPage.exists) return 'slug-in-use'

		transaction.create(pageRef, page)

		return 'created'
	})
}
