import 'server-only'

import { cacheLife, cacheTag } from 'next/cache'

import type { PageDTO } from '@/dtos/page'
import { DB } from '@/lib/firebase'

export async function getPageByUserId(userId: string) {
	'use cache: remote'
	cacheLife('halfDay')
	cacheTag('get-page-by-user-id', `get-page-by-user-id-${userId}`)

	const snapshot = await DB.collection('pages').where('userId', '==', userId).limit(1).get()

	return snapshot.docs?.[0]?.data() as PageDTO | undefined
}
