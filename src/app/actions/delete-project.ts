'use server'

import { revalidateTag } from 'next/cache'

import { deleteProject } from '@/http/delete-project'
import { isPageOwner } from '@/http/is-page-owner'
import { auth } from '@/lib/auth'
import { projectIdSchema } from '@/schemas/project-id'
import { actionsMessages } from '@/utils/actions-messages'

export async function deleteProjectAction(data: FormData) {
	const result = projectIdSchema.safeParse(Object.fromEntries(data))

	if (!result.success) {
		const errors = result.error.flatten().fieldErrors

		return {
			success: false,
			message: null,
			errors,
		}
	}

	const session = await auth()

	if (!session?.user) {
		return {
			success: false,
			message: actionsMessages.errors.UNAUTHORIZED,
			errors: null,
		}
	}

	const { pageSlug: slug, projectId } = result.data

	try {
		const isOwner = await isPageOwner(slug, session.user.id)

		if (!isOwner) {
			return {
				success: false,
				message: actionsMessages.errors.UNAUTHORIZED,
				errors: null,
			}
		}

		await deleteProject({
			slug,
			projectId,
		})

		revalidateTag(`get-projects-${slug}`)
	} catch (error) {
		console.error(error)

		return {
			success: false,
			message: actionsMessages.errors.UNEXPECTED,
			errors: null,
		}
	}

	return {
		success: true,
		message: actionsMessages.success.PROJECT_DELETED,
		errors: null,
	}
}
