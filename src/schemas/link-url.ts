import { z } from 'zod'

const MAX_URL_LENGTH = 2048
const INVALID_LINK_MESSAGE = 'Informe um link válido'

const addProtocol = (value: string) => {
	const url = value.trim()

	if (!url || /^[a-z][a-z\d+.-]*:\/\//i.test(url)) return url

	return `https://${url}`
}

const isWebUrl = (value: string) => {
	if (!URL.canParse(value)) return false

	const { protocol, hostname, username } = new URL(value)

	return ['http:', 'https:'].includes(protocol) && hostname.includes('.') && !username
}

export const optionalLinkUrlSchema = z
	.string()
	.max(MAX_URL_LENGTH, INVALID_LINK_MESSAGE)
	.transform(addProtocol)
	.refine((value) => !value || isWebUrl(value), INVALID_LINK_MESSAGE)

export const linkUrlSchema = z.string().trim().min(1, 'Informe um link').pipe(optionalLinkUrlSchema)
