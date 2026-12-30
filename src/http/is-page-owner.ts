import 'server-only'

import { DB } from '@/lib/firebase'

export async function isPageOwner(slug: string, userId?: string) {
	if (!userId) return false

	const snapshot = await DB.collection('pages').doc(slug).get()

	return snapshot.data()?.userId === userId
}
