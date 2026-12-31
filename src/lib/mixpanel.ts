import { connection } from 'next/server'
import Mixpanel from 'mixpanel'

import { auth } from '@/lib/auth'
import { env } from '@/lib/env'
import { getHeadersData } from '@/lib/headers-data'

const mixpanelEvent = env.MIXPANEL_SECRET ? Mixpanel.init(env.MIXPANEL_SECRET) : undefined

export async function trackServerEvent(eventName: string, properties: Record<string, string | number | boolean>) {
	if (process.env.NODE_ENV !== 'production' || !env.MIXPANEL_SECRET || !mixpanelEvent) {
		return
	}

	// Next.js can prerender a page again during a request. Without this, that visit is counted twice.
	await connection()

	const headersData = await getHeadersData()
	const session = await auth()

	mixpanelEvent.track(eventName, {
		$city: headersData.city,
		$region: headersData.region,
		mp_country_code: headersData.country,
		$user_id: session?.user.id,
		$os: headersData.$os,
		$os_version: headersData.$os_version,
		$browser: headersData.$browser,
		$browser_version: headersData.$browser_version,
		$brand: headersData.$brand,
		$model: headersData.$model,
		$referrer: headersData.$referrer,
		isBot: headersData.isBot,
		...properties,
		$current_url: properties.url ? `${env.NEXT_PUBLIC_APP_URL}${properties.url}` : undefined,
		url: undefined,
	})

	if (session?.user.id && mixpanelEvent) {
		mixpanelEvent.people.set_once(session.user.id, {
			$name: session.user.name,
			$email: session.user.email,
			$city: headersData.city,
			$region: headersData.region,
			mp_country_code: headersData.country,
		})
	}
}
