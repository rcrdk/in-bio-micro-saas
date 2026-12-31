import 'server-only'

import { Timestamp } from 'firebase-admin/firestore'

import { deleteImage, saveImage } from '@/http/images'
import { DB } from '@/lib/firebase'

type CreateProjectRequest = {
	slug: string
	userId: string
	id: string
	name: string
	description: string
	url: string
	file?: File
	maxProjects: number
}

type CreateProjectResponse = 'created' | 'limit-reached'

export async function createProject({
	slug,
	userId,
	id,
	name,
	description,
	url,
	file,
	maxProjects,
}: CreateProjectRequest): Promise<CreateProjectResponse> {
	const projects = DB.collection('pages').doc(slug).collection('projects')

	const hasFileSelected = file && file.size > 0
	const imagePath = hasFileSelected ? await saveImage({ folder: `projects/${slug}`, file }) : null

	const now = Timestamp.now().toMillis()

	try {
		const response = await DB.runTransaction(async (transaction) => {
			const currentProjects = await transaction.get(projects.limit(maxProjects))

			if (currentProjects.size >= maxProjects) return 'limit-reached'

			transaction.create(projects.doc(id), {
				id,
				userId,
				name,
				description,
				url,
				imagePath,
				totalClicks: 0,
				createdAt: now,
				updatedAt: now,
			})

			return 'created'
		})

		if (response === 'limit-reached') await deleteImage(imagePath)

		return response
	} catch (error) {
		await deleteImage(imagePath)
		throw error
	}
}
