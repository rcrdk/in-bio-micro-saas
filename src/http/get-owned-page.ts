import 'server-only'

import type { PageDTO } from '@/dtos/page'
import { DB } from '@/lib/firebase'

/** Reads without cache, because permissions and payments depend on it. */
export async function getOwnedPage(slug: string, userId?: string) {
	if (!userId) return null

	const snapshot = await DB.collection('pages').doc(slug).get()
	const page = snapshot.data() as PageDTO | undefined

	return page?.userId === userId ? page : null
}
