import { z } from 'zod'

import { newPageSlugSchema } from '@/schemas/page-slug'

export const createPageSchema = z.object({
	slug: newPageSlugSchema,
})
