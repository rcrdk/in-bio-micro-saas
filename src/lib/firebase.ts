import 'server-only'

import { cert, getApps, initializeApp } from 'firebase-admin/app'
import { getFirestore } from 'firebase-admin/firestore'
import { getStorage } from 'firebase-admin/storage'

import { env } from '@/lib/env'

export const firebaseCertificate = cert({
	projectId: env.FIREBASE_PROJECT_ID,
	clientEmail: env.FIREBASE_CLIENT_EMAIL,
	privateKey: env.FIREBASE_PRIVATE_KEY,
})

const isFirebaseNotInitialized = !getApps().length

if (isFirebaseNotInitialized) {
	initializeApp({
		credential: firebaseCertificate,
		storageBucket: env.FIREBASE_STORAGE_BUCKET,
	})
}

export const DB = getFirestore()
export const Storage = getStorage().bucket()

const URL_WINDOW_IN_MS = 1000 * 60 * 60 * 24 * 3

/**
 * The signature depends only on the path and the expiration. Rounding the expiration keeps the same URL for three days,
 * so browsers and the image optimizer can cache it. The URL is always valid for at least three more days.
 */
const getUrlExpiration = () => (Math.floor(Date.now() / URL_WINDOW_IN_MS) + 2) * URL_WINDOW_IN_MS

export async function getDownloadUrlFromPath(path?: string | null) {
	if (!path) return

	const file = Storage.file(path)

	const [url] = await file.getSignedUrl({
		action: 'read',
		expires: getUrlExpiration(),
	})

	return url
}
