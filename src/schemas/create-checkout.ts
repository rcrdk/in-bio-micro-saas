import { z } from 'zod'

import { pageSlugSchema } from '@/schemas/page-slug'

export const createCheckoutSchema = z.object({
	metadata: z.object({ pageSlug: pageSlugSchema }),
	isSubscription: z.boolean(),
})
