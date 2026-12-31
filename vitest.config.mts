import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vitest/config'

const fromRoot = (path: string) => fileURLToPath(new URL(path, import.meta.url))

export default defineConfig({
	resolve: {
		alias: {
			'@': fromRoot('./src'),
			// The real package throws outside a React Server Component.
			'server-only': fromRoot('./src/mocks/server-only.ts'),
		},
	},
	test: {
		environment: 'node',
		include: ['src/**/*.spec.ts'],
		mockReset: true,
		env: {
			AUTH_SECRET: '00000000-0000-4000-8000-000000000000',
			AUTH_GOOGLE_ID: 'test',
			AUTH_GOOGLE_SECRET: 'test',
			FIREBASE_PROJECT_ID: 'test',
			FIREBASE_CLIENT_EMAIL: 'test@example.com',
			FIREBASE_PRIVATE_KEY: 'test',
			FIREBASE_STORAGE_BUCKET: 'test',
			STRIPE_SECRET_KEY: 'sk_test_fake',
			STRIPE_WEBHOOK_SECRET: 'whsec_fake',
			STRIPE_PAYMENT_PRICE_ID: 'price_payment',
			STRIPE_SUBSCRIPTION_PRICE_ID: 'price_subscription',
			RESEND_SECRET_KEY: 're_fake',
			RESEND_FROM_EMAIL: 'sender@example.com',
			NEXT_PUBLIC_APP_URL: 'http://localhost:3000',
			NEXT_PUBLIC_STRIPE_PUBLIC_KEY: 'pk_test_fake',
			NEXT_PUBLIC_TRIAL_DAYS: '3',
			NEXT_PUBLIC_MAX_PROJECTS: '2',
		},
	},
})
