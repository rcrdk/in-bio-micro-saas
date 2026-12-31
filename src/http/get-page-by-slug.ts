import 'server-only'

import { cacheLife, cacheTag } from 'next/cache'

import type { PageDTO } from '@/dtos/page'
import { DB } from '@/lib/firebase'
import { pageSlugSchema } from '@/schemas/page-slug'

async function getCachedPage(slug: string) {
	'use cache: remote'
	cacheLife('halfDay')
	cacheTag('get-page-by-slug', `get-page-by-slug-${slug}`)

	const snapshot = await DB.collection('pages').doc(slug).get()
	return snapshot.data() as PageDTO | undefined
}

export async function getPageBySlug(slug: string) {
	if (!pageSlugSchema.safeParse(slug).success) return undefined

	return getCachedPage(slug)
}
