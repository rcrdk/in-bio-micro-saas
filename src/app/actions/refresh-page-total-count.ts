'use server'

import { revalidateTag } from 'next/cache'

import { isPageOwner } from '@/http/is-page-owner'
import { auth } from '@/lib/auth'
import { pageSlugSchema } from '@/schemas/page-slug'

export async function refreshPageVisitsCounterAction(slug: string) {
	const result = pageSlugSchema.safeParse(slug)

	if (!result.success) return

	const session = await auth()
	const isOwner = await isPageOwner(result.data, session?.user?.id)

	if (!isOwner) return

	revalidateTag(`get-page-by-slug-${result.data}`)
	revalidateTag(`get-projects-${result.data}`)
}
