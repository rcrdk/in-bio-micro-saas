import { z } from 'zod'

import { pageSlugSchema } from '@/schemas/page-slug'

const SOCIAL_URL_PREFIX =
	/^(https?:\/\/)?([a-z]+\.)?(github\.com|linkedin\.com\/in|x\.com|twitter\.com|instagram\.com|youtube\.com|facebook\.com)\//i

const removeUrlParts = (value: string) =>
	value
		.trim()
		.replace(SOCIAL_URL_PREFIX, '')
		// Facebook uses "profile.php?id=" for accounts without a username.
		.replace(/[?#](?!id=).*$/, '')
		.replace(/\/+$/, '')

const usernameSchema = z
	.string()
	.transform(removeUrlParts)
	.refine((value) => value.length <= 100, 'Use no máximo 100 caracteres')
	.refine((value) => /^[\p{L}\p{N}._@%/?=&-]*$/u.test(value), 'Informe apenas o nome de usuário')
	.default('')

export const pageSocialMediaSchema = z.object({
	pageSlug: pageSlugSchema,
	github: usernameSchema,
	linkedin: usernameSchema,
	twitter: usernameSchema,
	instagram: usernameSchema,
	youtube: usernameSchema,
	facebook: usernameSchema,
})
