import { z } from 'zod'

import { pageSlugSchema } from '@/schemas/page-slug'

export const projectIdSchema = z.object({
	pageSlug: pageSlugSchema,
	projectId: z.uuid('Informe o id do projeto'),
})
