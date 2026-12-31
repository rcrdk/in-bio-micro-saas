import { z } from 'zod'

import { ACCEPTED_IMAGE_TYPES, IMAGE_MESSAGES, MAX_IMAGE_SIZE } from '@/utils/image-limits'

const isFile = (value: unknown) => value instanceof File

/**
 * An empty file input sends a file with size 0, which means "keep the current image".
 */
export const imageFileSchema = z
	.custom<File>(isFile, IMAGE_MESSAGES.INVALID_TYPE)
	.refine((file) => file.size === 0 || ACCEPTED_IMAGE_TYPES.includes(file.type), IMAGE_MESSAGES.INVALID_TYPE)
	.refine((file) => file.size <= MAX_IMAGE_SIZE, IMAGE_MESSAGES.TOO_LARGE)
	.optional()
