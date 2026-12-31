import 'server-only'

import { randomUUID } from 'node:crypto'
import sharp from 'sharp'

import { Storage } from '@/lib/firebase'

const MAX_IMAGE_WIDTH = 1024

type SaveImageParams = {
	folder: string
	file: File
}

const compressImage = async (file: File) =>
	sharp(Buffer.from(await file.arrayBuffer()))
		// Phones store the rotation in the metadata, which is removed here.
		.rotate()
		.resize({ width: MAX_IMAGE_WIDTH, withoutEnlargement: true })
		.flatten({ background: '#ffffff' })
		.jpeg()
		.toBuffer()

export async function saveImage({ folder, file }: Readonly<SaveImageParams>) {
	const image = await compressImage(file)
	const storageRef = Storage.file(`${folder}/${randomUUID()}.jpg`)

	await storageRef.save(image, { contentType: 'image/jpeg' })

	return storageRef.name
}

/** A leftover file is harmless, so a failure here does not undo what the user saved. */
export async function deleteImage(path?: string | null) {
	if (!path) return

	try {
		await Storage.file(path).delete({ ignoreNotFound: true })
	} catch (error) {
		console.error('Failed to delete image', error)
	}
}
