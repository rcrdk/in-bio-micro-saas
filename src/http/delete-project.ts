import 'server-only'

import { deleteImage } from '@/http/images'
import { DB } from '@/lib/firebase'

type DeleteProjectRequest = {
	slug: string
	projectId: string
}

export async function deleteProject({ slug, projectId }: DeleteProjectRequest) {
	const ref = DB.collection('pages').doc(slug).collection('projects').doc(projectId)

	const imagePath = (await ref.get()).data()?.imagePath

	await ref.delete()
	await deleteImage(imagePath)
}
