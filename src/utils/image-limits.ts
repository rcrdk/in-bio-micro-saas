export const ACCEPTED_IMAGE_TYPES = ['image/jpeg', 'image/png', 'image/webp', 'image/avif', 'image/gif']

// Vercel refuses request bodies above 4.5 MB.
export const MAX_IMAGE_SIZE = 4 * 1024 * 1024

export const IMAGE_MESSAGES = {
	INVALID_TYPE: 'Envie uma imagem JPG, PNG, WebP, AVIF ou GIF',
	TOO_LARGE: 'Envie uma imagem de até 4 MB',
} as const
