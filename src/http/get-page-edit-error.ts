import 'server-only'

import { getOwnedPage } from '@/http/get-owned-page'
import { actionsMessages } from '@/utils/actions-messages'
import { isPageActive } from '@/utils/page-plan'

/** Returns why the user cannot edit the page, or null when they can. */
export async function getPageEditError(slug: string, userId?: string) {
	const page = await getOwnedPage(slug, userId)

	if (!page) return actionsMessages.errors.UNAUTHORIZED
	if (!isPageActive(page)) return actionsMessages.errors.PAGE_INACTIVE

	return null
}
