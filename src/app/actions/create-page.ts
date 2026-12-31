'use server'

import { revalidateTag } from 'next/cache'
import dayjs from 'dayjs'
import { Timestamp } from 'firebase-admin/firestore'

import { createPage } from '@/http/create-page'
import { auth } from '@/lib/auth'
import { env } from '@/lib/env'
import { trackServerEvent } from '@/lib/mixpanel'
import { createPageSchema } from '@/schemas/create-page'
import { actionsMessages } from '@/utils/actions-messages'

const CREATE_PAGE_ERRORS = {
	'slug-in-use': actionsMessages.errors.PAGE_SLUG_IN_USE,
	'user-has-page': actionsMessages.errors.PAGE_ALREADY_CREATED,
} as const

export async function createPageAction(data: FormData) {
	const result = createPageSchema.safeParse(Object.fromEntries(data))

	if (!result.success) {
		const errors = result.error.flatten().fieldErrors

		return {
			success: false,
			message: actionsMessages.errors.PAGE_INVALID_SLUG,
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

	const { slug } = result.data

	try {
		const trialEndsAt = dayjs(Timestamp.now().toMillis()).add(env.NEXT_PUBLIC_TRIAL_DAYS, 'days').valueOf()

		const response = await createPage({
			slug,
			name: session.user.name!,
			userId: session.user.id!,
			trialEndsAt,
		})

		if (response !== 'created') {
			return {
				success: false,
				message: CREATE_PAGE_ERRORS[response],
				errors: null,
			}
		}

		trackServerEvent('page_created', {
			url: `/in/${slug}`,
		})

		// A visit before the page existed leaves "not found" in the cache.
		revalidateTag(`get-page-by-slug-${slug}`)
		revalidateTag(`get-page-by-user-id-${session.user.id}`)
	} catch (error) {
		console.error(error)

		return {
			success: false,
			message: actionsMessages.errors.PAGE_SLUG_CREATE,
			errors: null,
		}
	}

	return {
		success: true,
		message: null,
		errors: null,
	}
}
