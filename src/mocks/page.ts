import type { PageDTO } from '@/dtos/page'

const emptyLink = { title: '', url: '' }

export const createPageMock = (overrides: Partial<PageDTO> = {}): PageDTO => ({
	name: 'Alice',
	slug: 'alice',
	description: 'Oi',
	imagePath: null,
	isPaid: false,
	userId: 'alice-id',
	totalVisits: 0,
	trialEndsAt: 0,
	createdAt: 0,
	updatedAt: 0,
	subscriptionEndedAt: null,
	socialMedia: { github: '', linkedin: '', twitter: '', instagram: '', youtube: '', facebook: '' },
	customLinks: { link1: emptyLink, link2: emptyLink, link3: emptyLink },
	...overrides,
})
