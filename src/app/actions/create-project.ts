'use server'

import { randomUUID } from 'node:crypto'
import { revalidateTag } from 'next/cache'

import { createProject } from '@/http/create-project'
import { getPageEditError } from '@/http/get-page-edit-error'
import { auth } from '@/lib/auth'
import { env } from '@/lib/env'
import { createProjectSchema } from '@/schemas/create-project'
import { actionsMessages } from '@/utils/actions-messages'

export async function createProjectAction(data: FormData) {
	const result = createProjectSchema.safeParse(Object.fromEntries(data))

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

	const { name, description, url, pageSlug: slug, file } = result.data

	try {
		const editError = await getPageEditError(slug, session.user.id)

		if (editError) {
			return {
				success: false,
				message: editError,
				errors: null,
			}
		}

		const response = await createProject({
			slug,
			userId: session.user.id!,
			id: randomUUID(),
			name,
			description,
			url,
			file,
			maxProjects: env.NEXT_PUBLIC_MAX_PROJECTS,
		})

		if (response === 'limit-reached') {
			return {
				success: false,
				message: actionsMessages.errors.PROJECTS_LIMIT,
				errors: null,
			}
		}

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
		message: actionsMessages.success.PROJECT_CREATED,
		errors: null,
	}
}
