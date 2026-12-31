import { Suspense } from 'react'

import { trackServerEvent } from '@/lib/mixpanel'
import { getPageTrackParams } from '@/utils/get-page-track-params'

type Props = {
	page: string
	url: string
	searchParams: Promise<{ [key: string]: string | string[] | undefined }>
}

async function PageView({ page, url, searchParams }: Props) {
	const trackParams = getPageTrackParams(await searchParams)

	await trackServerEvent('page_view', { page, url, ...trackParams })

	return null
}

/** Tracks each request without making the page around it wait for the search params. */
export function TrackPageView(props: Props) {
	return (
		<Suspense fallback={null}>
			<PageView {...props} />
		</Suspense>
	)
}
