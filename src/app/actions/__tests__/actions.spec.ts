import { revalidateTag } from 'next/cache'
import { beforeEach, describe, expect, it, vi } from 'vitest'

import { createPageAction } from '@/app/actions/create-page'
import { createProjectAction } from '@/app/actions/create-project'
import { refreshPageVisitsCounterAction } from '@/app/actions/refresh-page-total-count'
import { updatePageInformationAction } from '@/app/actions/update-page-information'
import { createPage } from '@/http/create-page'
import { createProject } from '@/http/create-project'
import { getOwnedPage } from '@/http/get-owned-page'
import { updatePageInformation } from '@/http/update-page-information'
import { auth } from '@/lib/auth'
import { createPageMock } from '@/mocks/page'
import { actionsMessages } from '@/utils/actions-messages'

vi.mock('next/cache', () => ({ revalidateTag: vi.fn() }))
vi.mock('@/lib/auth', () => ({ auth: vi.fn() }))
vi.mock('@/lib/mixpanel', () => ({ trackServerEvent: vi.fn() }))
vi.mock('@/http/create-page', () => ({ createPage: vi.fn() }))
vi.mock('@/http/create-project', () => ({ createProject: vi.fn() }))
vi.mock('@/http/get-owned-page', () => ({ getOwnedPage: vi.fn() }))
vi.mock('@/http/update-page-information', () => ({ updatePageInformation: vi.fn() }))

const { errors } = actionsMessages

const createForm = (values: Record<string, string>) => {
	const form = new FormData()
	Object.entries(values).forEach(([key, value]) => form.append(key, value))

	return form
}

const signIn = (user: object | null) => vi.mocked(auth).mockResolvedValue((user && { user }) as never)

const activePage = createPageMock({ isPaid: true })
const information = { pageSlug: 'alice', name: 'Alice', description: 'Oi' }
const project = { ...information, url: 'https://example.com' }

beforeEach(() => {
	signIn({ id: 'alice-id', name: 'Alice' })
	vi.mocked(getOwnedPage).mockResolvedValue(activePage)
})

describe('Create page action', () => {
	it('should refuse a slug that points inside another page', async () => {
		const result = await createPageAction(createForm({ slug: 'bob/projects/x' }))

		expect(result.success).toBe(false)
		expect(createPage).not.toHaveBeenCalled()
	})

	it.each([
		['slug-in-use', errors.PAGE_SLUG_IN_USE],
		['user-has-page', errors.PAGE_ALREADY_CREATED],
	] as const)('should explain the refusal "%s"', async (response, message) => {
		vi.mocked(createPage).mockResolvedValue(response)

		expect(await createPageAction(createForm({ slug: 'alice' }))).toMatchObject({ success: false, message })
	})

	it('should clear the "not found" cached before the page existed', async () => {
		vi.mocked(createPage).mockResolvedValue('created')

		await createPageAction(createForm({ slug: 'alice' }))

		expect(revalidateTag).toHaveBeenCalledWith('get-page-by-slug-alice')
	})
})

describe('Page editing', () => {
	it.each([
		['signed out', null, activePage, errors.UNAUTHORIZED],
		['not the owner', { id: 'bob-id' }, null, errors.UNAUTHORIZED],
		['owner of an inactive page', { id: 'alice-id' }, createPageMock(), errors.PAGE_INACTIVE],
	])('should refuse a user who is: %s', async (_label, user, page, message) => {
		signIn(user)
		vi.mocked(getOwnedPage).mockResolvedValue(page)

		expect(await updatePageInformationAction(createForm(information))).toMatchObject({ success: false, message })
		expect(updatePageInformation).not.toHaveBeenCalled()
	})

	it('should save the information of an active page', async () => {
		const result = await updatePageInformationAction(createForm(information))

		expect(result.success).toBe(true)
		expect(updatePageInformation).toHaveBeenCalledWith(expect.objectContaining({ slug: 'alice', name: 'Alice' }))
	})

	it('should explain when the project limit is reached', async () => {
		vi.mocked(createProject).mockResolvedValue('limit-reached')

		const result = await createProjectAction(createForm(project))

		expect(result).toMatchObject({ success: false, message: errors.PROJECTS_LIMIT })
		expect(createProject).toHaveBeenCalledWith(expect.objectContaining({ maxProjects: 2 }))
	})
})

describe('Refresh visits action', () => {
	it.each([
		['clear the cache for the owner', activePage, 2],
		['keep the cache for anyone else', null, 0],
	])('should %s', async (_label, page, calls) => {
		vi.mocked(getOwnedPage).mockResolvedValue(page)

		await refreshPageVisitsCounterAction('alice')

		expect(revalidateTag).toHaveBeenCalledTimes(calls)
	})
})
