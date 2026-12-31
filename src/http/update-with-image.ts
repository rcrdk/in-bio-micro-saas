import 'server-only'

import type { DocumentReference } from 'firebase-admin/firestore'

import { deleteImage, saveImage } from '@/http/images'

type UpdateWithImageParams = {
	ref: DocumentReference
	folder: string
	file?: File
	data: Record<string, string | number>
}

/** Deletes the old image only after the new one is stored and saved in the document. */
export async function updateWithImage({ ref, folder, file, data }: Readonly<UpdateWithImageParams>) {
	const hasFileSelected = file && file.size > 0

	if (!hasFileSelected) {
		await ref.update(data)
		return
	}

	const currentImagePath = (await ref.get()).data()?.imagePath
	const imagePath = await saveImage({ folder, file })

	try {
		await ref.update({ ...data, imagePath })
	} catch (error) {
		await deleteImage(imagePath)
		throw error
	}

	await deleteImage(currentImagePath)
}
