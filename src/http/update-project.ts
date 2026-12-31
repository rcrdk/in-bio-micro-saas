import 'server-only'

import { Timestamp } from 'firebase-admin/firestore'

import { updateWithImage } from '@/http/update-with-image'
import { DB } from '@/lib/firebase'

type UpdateProjectRequest = {
	slug: string
	projectId: string
	name: string
	description: string
	url: string
	file?: File
}

export async function updateProject({ slug, projectId, name, description, url, file }: UpdateProjectRequest) {
	await updateWithImage({
		ref: DB.collection('pages').doc(slug).collection('projects').doc(projectId),
		folder: `projects/${slug}`,
		file,
		data: { name, description, url, updatedAt: Timestamp.now().toMillis() },
	})
}
