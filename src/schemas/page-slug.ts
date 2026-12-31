import { z } from 'zod'

const MAX_NEW_SLUG_LENGTH = 60

/**
 * The slug is a Firestore document id, so a slash in it would point to another document.
 */
export const pageSlugSchema = z
	.string()
	.min(1, 'Informe o link da página')
	.regex(/^[a-z0-9-]+$/, 'Use apenas letras minúsculas, números e hifens')

export const newPageSlugSchema = pageSlugSchema
	.max(MAX_NEW_SLUG_LENGTH, `Use no máximo ${MAX_NEW_SLUG_LENGTH} caracteres`)
	.regex(/[a-z0-9]/, 'Use ao menos uma letra ou um número')
