import { z } from 'zod'

import { createProjectSchema } from '@/schemas/create-project'

export const updateProjectSchema = createProjectSchema.extend({
	projectId: z.uuid('Informe o id do projeto'),
})
