import { z } from 'zod'

import { imageFileSchema } from '@/schemas/image-file'
import { pageSlugSchema } from '@/schemas/page-slug'

export const pageDataSchema = z.object({
	pageSlug: pageSlugSchema,
	name: z.string().trim().min(1, 'Informe um nome').max(100, 'Use no máximo 100 caracteres'),
	description: z.string().trim().min(1, 'Informe uma introdução').max(500, 'Use no máximo 500 caracteres'),
	file: imageFileSchema,
})
