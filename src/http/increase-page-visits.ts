import 'server-only'

import { FieldValue } from 'firebase-admin/firestore'

import { DB } from '@/lib/firebase'

/** Runs after the response, so a failure only loses one visit. */
export async function increasePageVisits(slug: string) {
	try {
		await DB.collection('pages')
			.doc(slug)
			.update({ totalVisits: FieldValue.increment(1) })
	} catch (error) {
		console.error('Failed to count page visit', error)
	}
}
