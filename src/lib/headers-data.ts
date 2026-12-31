import { headers } from 'next/headers'
import { userAgentFromString } from 'next/server'

/** Vercel encodes the city, because it can have accents. */
const decodeCity = (city: string | null) => {
	try {
		return city ? decodeURIComponent(city) : undefined
	} catch {
		return undefined
	}
}

export async function getHeadersData() {
	const headersData = await headers()
	const getUserAgentString = headersData.get('user-agent') ?? ''
	const referer = headersData.get('referer')

	const { browser, device, isBot, os } = userAgentFromString(getUserAgentString)

	return {
		$os: os.name,
		$os_version: os.version,
		$browser: browser.name,
		$browser_version: browser.version,
		$referrer: referer,
		$brand: device.vendor,
		$model: device.model,
		isBot,
		// Vercel adds the location to each request. Other hosts leave it empty.
		city: decodeCity(headersData.get('x-vercel-ip-city')),
		region: headersData.get('x-vercel-ip-country-region') ?? undefined,
		country: headersData.get('x-vercel-ip-country') ?? undefined,
	}
}
