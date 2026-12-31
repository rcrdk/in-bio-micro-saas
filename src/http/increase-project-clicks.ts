'use server'

import { FieldValue } from 'firebase-admin/firestore'

import { DB } from '@/lib/firebase'
import { projectIdSchema } from '@/schemas/project-id'

/** Public action: anyone who opens a page can call it. */
export async function increaseProjectClicks(slug: string, projectId: string) {
	const result = projectIdSchema.safeParse({ pageSlug: slug, projectId })

	if (!result.success) return

	const projectRef = DB.collection('pages').doc(result.data.pageSlug).collection('projects').doc(result.data.projectId)

	await DB.runTransaction(async (transaction) => {
		const project = await transaction.get(projectRef)

		if (!project.exists) return

		transaction.update(projectRef, {
			totalClicks: FieldValue.increment(1),
		})
	})
}
