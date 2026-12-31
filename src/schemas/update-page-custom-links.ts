import { z } from 'zod'

import { optionalLinkUrlSchema } from '@/schemas/link-url'
import { pageSlugSchema } from '@/schemas/page-slug'

const titleSchema = z.string().trim().max(60, 'Use no máximo 60 caracteres').default('')
const urlSchema = optionalLinkUrlSchema.default('')

export const pageCustomLinksSchema = z.object({
	pageSlug: pageSlugSchema,
	title1: titleSchema,
	title2: titleSchema,
	title3: titleSchema,
	url1: urlSchema,
	url2: urlSchema,
	url3: urlSchema,
})
