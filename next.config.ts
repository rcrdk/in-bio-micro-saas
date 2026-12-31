import type { NextConfig } from 'next'

const isDevelopment = process.env.NODE_ENV === 'development'

const contentSecurityPolicy = [
	"default-src 'self'",
	`script-src 'self' 'unsafe-inline'${isDevelopment ? " 'unsafe-eval'" : ''} https://js.stripe.com https://www.googletagmanager.com`,
	"style-src 'self' 'unsafe-inline'",
	"img-src 'self' blob: data: https://*.google-analytics.com https://www.googletagmanager.com",
	"font-src 'self'",
	"connect-src 'self' https://api.stripe.com https://*.google-analytics.com https://*.analytics.google.com https://www.googletagmanager.com",
	'frame-src https://js.stripe.com https://hooks.stripe.com https://www.googletagmanager.com',
	"object-src 'none'",
	"base-uri 'self'",
	// The sign-in form redirects to Google.
	"form-action 'self' https://accounts.google.com",
	"frame-ancestors 'none'",
].join('; ')

const nextConfig: NextConfig = {
	poweredByHeader: false,
	reactCompiler: true,
	cacheComponents: true,
	partialPrefetching: true,
	cacheLife: {
		halfDay: {
			stale: 60 * 5,
			revalidate: 60 * 60 * 12,
			expire: 60 * 60 * 24 * 7,
		},
	},
	experimental: {
		serverActions: {
			// Vercel refuses bodies above 4.5 MB. Keep in sync with "MAX_IMAGE_SIZE".
			bodySizeLimit: '4.5mb',
		},
	},
	images: {
		// Each upload gets a new file name, so a cached image is never out of date.
		minimumCacheTTL: 60 * 60 * 24,
		remotePatterns: [
			{
				protocol: 'https',
				hostname: 'github.com',
				pathname: '/rcrdk.png',
			},
			{
				protocol: 'https',
				hostname: 'storage.googleapis.com',
				pathname: `/${process.env.FIREBASE_STORAGE_BUCKET}/**`,
			},
		],
	},
	async headers() {
		return [
			{
				source: '/:path*',
				headers: [
					{ key: 'Content-Security-Policy', value: contentSecurityPolicy },
					{ key: 'X-Content-Type-Options', value: 'nosniff' },
					{ key: 'X-Frame-Options', value: 'DENY' },
					{ key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
					{ key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
				],
			},
		]
	},
}

export default nextConfig
