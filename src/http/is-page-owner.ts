import 'server-only'

import { getOwnedPage } from '@/http/get-owned-page'

export async function isPageOwner(slug: string, userId?: string) {
	const page = await getOwnedPage(slug, userId)

	return !!page
}
