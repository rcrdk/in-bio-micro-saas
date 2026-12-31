import sharp from 'sharp'
import { beforeEach, describe, expect, it, vi } from 'vitest'

import { deleteImage } from '@/http/images'
import { updateWithImage } from '@/http/update-with-image'

const files = vi.hoisted(() => new Map<string, Buffer>())

vi.mock('@/lib/firebase', () => ({
	Storage: {
		file: (name: string) => ({
			name,
			save: async (content: Buffer) => {
				files.set(name, content)
			},
			delete: async ({ ignoreNotFound }: { ignoreNotFound?: boolean } = {}) => {
				if (!files.delete(name) && !ignoreNotFound) throw new Error('No such object')
			},
		}),
	},
}))

const OLD_PATH = 'pages/alice/old.jpg'

const createRef = (update = vi.fn()) => ({ get: async () => ({ data: () => ({ imagePath: OLD_PATH }) }), update })

const createParams = (file: File, update = vi.fn()) => ({
	ref: createRef(update) as never,
	folder: 'pages/alice',
	file,
	data: { name: 'Alice' },
})

const createImage = async ({ orientation }: { orientation?: number } = {}) => {
	const image = sharp({ create: { width: 40, height: 20, channels: 4, background: { r: 0, g: 0, b: 0, alpha: 0 } } })
	const content = orientation
		? await image.jpeg().withMetadata({ orientation }).toBuffer()
		: await image.png().toBuffer()

	return new File([new Uint8Array(content)], 'photo.png', { type: 'image/png' })
}

beforeEach(() => {
	files.clear()
	files.set(OLD_PATH, Buffer.from('old'))
})

describe('Update with image', () => {
	it('should replace the old image', async () => {
		const update = vi.fn()

		await updateWithImage(createParams(await createImage(), update))

		const { imagePath } = update.mock.calls.at(0)?.at(0)
		expect([...files.keys()]).toEqual([imagePath])
	})

	it('should keep the old image when the new file is not an image', async () => {
		const update = vi.fn()
		const file = new File(['text'], 'photo.png', { type: 'image/png' })

		await expect(updateWithImage(createParams(file, update))).rejects.toThrow()

		expect([...files.keys()]).toEqual([OLD_PATH])
		expect(update).not.toHaveBeenCalled()
	})

	it('should keep the old image when the document cannot be saved', async () => {
		const update = vi.fn().mockRejectedValue(new Error('offline'))

		await expect(updateWithImage(createParams(await createImage(), update))).rejects.toThrow('offline')

		expect([...files.keys()]).toEqual([OLD_PATH])
	})

	it('should accept a new image when the old file no longer exists', async () => {
		files.clear()

		await updateWithImage(createParams(await createImage()))

		expect(files.size).toBe(1)
	})

	it('should apply the rotation of phone photos without enlarging them', async () => {
		await updateWithImage(createParams(await createImage({ orientation: 6 })))

		const { width, height } = await sharp([...files.values()].at(0)).metadata()
		expect({ width, height }).toEqual({ width: 20, height: 40 })
	})

	it('should turn a transparent background white', async () => {
		await updateWithImage(createParams(await createImage()))

		const pixels = await sharp([...files.values()].at(0))
			.raw()
			.toBuffer()
		expect([...pixels.subarray(0, 3)]).toEqual([255, 255, 255])
	})

	it('should ignore an empty path on delete', async () => {
		await expect(deleteImage(null)).resolves.toBeUndefined()
	})
})
