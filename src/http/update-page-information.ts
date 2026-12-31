import 'server-only'

import { Timestamp } from 'firebase-admin/firestore'

import { updateWithImage } from '@/http/update-with-image'
import { DB } from '@/lib/firebase'

type UpdatePageInformationRequest = {
	slug: string
	name: string
	description: string
	file?: File
}

export async function updatePageInformation({ slug, name, description, file }: UpdatePageInformationRequest) {
	await updateWithImage({
		ref: DB.collection('pages').doc(slug),
		folder: `pages/${slug}`,
		file,
		data: { name, description, updatedAt: Timestamp.now().toMillis() },
	})
}
