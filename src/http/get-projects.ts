import 'server-only'

import { cacheLife, cacheTag } from 'next/cache'

import type { ProjectDTO } from '@/dtos/projects'
import { DB } from '@/lib/firebase'

export async function getProjects(slug: string) {
	'use cache: remote'
	cacheLife('halfDay')
	cacheTag('get-projects', `get-projects-${slug}`)

	const snapshot = await DB.collection('pages').doc(slug).collection('projects').orderBy('createdAt', 'desc').get()

	return snapshot.docs.map((docs) => docs.data()) as ProjectDTO[]
}
