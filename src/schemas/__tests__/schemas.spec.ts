import { describe, expect, it } from 'vitest'

import { imageFileSchema } from '@/schemas/image-file'
import { linkUrlSchema, optionalLinkUrlSchema } from '@/schemas/link-url'
import { newPageSlugSchema, pageSlugSchema } from '@/schemas/page-slug'
import { projectIdSchema } from '@/schemas/project-id'
import { pageSocialMediaSchema } from '@/schemas/update-page-social-media'
import { MAX_IMAGE_SIZE } from '@/utils/image-limits'

describe('Page slug schema', () => {
	it.each(['alice', 'alice-2', '-alice-'])('should accept "%s"', (slug) => {
		expect(pageSlugSchema.safeParse(slug).success).toBe(true)
	})

	it.each(['alice/projects/x', '..', '__x__', 'Alice', 'a b', 'ação', 'a?b', ''])('should refuse "%s"', (slug) => {
		expect(pageSlugSchema.safeParse(slug).success).toBe(false)
	})

	it.each([
		['only hyphens', '---'],
		['more than 60 characters', 'a'.repeat(61)],
	])('should refuse a new slug with %s', (_label, slug) => {
		expect(newPageSlugSchema.safeParse(slug).success).toBe(false)
	})
})

describe('Project id schema', () => {
	it('should refuse an id with a slash', () => {
		expect(projectIdSchema.safeParse({ pageSlug: 'alice', projectId: 'p1/other/p2' }).success).toBe(false)
	})
})

describe('Link schema', () => {
	it.each([
		['https://example.com/a?b=1', 'https://example.com/a?b=1'],
		['http://example.com', 'http://example.com'],
		['  example.com ', 'https://example.com'],
	])('should turn "%s" into "%s"', (value, expected) => {
		expect(linkUrlSchema.parse(value)).toBe(expected)
	})

	it.each(['javascript:alert(1)', 'mailto:a@example.com', 'ftp://example.com', 'texto', 'com espaço.com'])(
		'should refuse "%s"',
		(value) => {
			expect(linkUrlSchema.safeParse(value).success).toBe(false)
		},
	)

	it('should accept an empty value only when the link is optional', () => {
		expect(optionalLinkUrlSchema.parse('')).toBe('')
		expect(linkUrlSchema.safeParse('').success).toBe(false)
	})
})

describe('Social media schema', () => {
	it.each([
		['github', 'https://github.com/alice', 'alice'],
		['linkedin', 'https://www.linkedin.com/in/alice/', 'alice'],
		['instagram', 'instagram.com/alice?igsh=1', 'alice'],
		['youtube', 'https://youtube.com/@alice', '@alice'],
		['facebook', 'https://facebook.com/profile.php?id=1', 'profile.php?id=1'],
		['twitter', 'alice', 'alice'],
	] as const)('should keep only the username of "%s" from "%s"', (network, value, expected) => {
		const result = pageSocialMediaSchema.parse({ pageSlug: 'alice', [network]: value })

		expect(result[network]).toBe(expected)
	})

	it('should refuse the URL of another site', () => {
		const result = pageSocialMediaSchema.safeParse({ pageSlug: 'alice', github: 'https://example.com/alice' })

		expect(result.success).toBe(false)
	})
})

describe('Image schema', () => {
	const createFile = (size: number, type: string) => new File([new Uint8Array(size)], 'file', { type })

	it.each([
		['a PNG', createFile(10, 'image/png')],
		['an empty input', createFile(0, 'application/octet-stream')],
		['no file', undefined],
	])('should accept %s', (_label, file) => {
		expect(imageFileSchema.safeParse(file).success).toBe(true)
	})

	it.each([
		['an SVG', createFile(10, 'image/svg+xml')],
		['a PDF', createFile(10, 'application/pdf')],
		['a large file', createFile(MAX_IMAGE_SIZE + 1, 'image/png')],
		['a text', 'file'],
	])('should refuse %s', (_label, file) => {
		expect(imageFileSchema.safeParse(file).success).toBe(false)
	})
})
