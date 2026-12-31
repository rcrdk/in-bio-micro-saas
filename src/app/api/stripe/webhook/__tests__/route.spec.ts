import { revalidateTag } from 'next/cache'
import { NextRequest } from 'next/server'
import { beforeEach, describe, expect, it, vi } from 'vitest'

import { POST } from '@/app/api/stripe/webhook/route'
import type { PageDTO } from '@/dtos/page'
import { Resend } from '@/lib/resend'
import { Stripe } from '@/lib/stripe'
import { createPageMock } from '@/mocks/page'

const PAID_AT = Date.UTC(2026, 0, 15)
const PLAN_END = Date.UTC(2027, 0, 15)
const PERIOD_END = Date.UTC(2026, 1, 15)

const store = vi.hoisted(() => ({ page: undefined as PageDTO | undefined }))

vi.mock('next/cache', () => ({ revalidateTag: vi.fn() }))
vi.mock('@/lib/firebase', () => ({
	DB: {
		collection: () => ({ doc: () => ({}) }),
		runTransaction: (run: (transaction: unknown) => Promise<unknown>) =>
			run({
				get: async () => ({ data: () => store.page }),
				update: (_ref: unknown, changes: Partial<PageDTO>) => {
					store.page = { ...store.page!, ...changes }
				},
			}),
	},
}))

const sendEvent = (type: string, object: object, secret = 'whsec_fake') => {
	const payload = JSON.stringify({ id: 'evt_1', object: 'event', type, created: PAID_AT / 1000, data: { object } })
	const signature = Stripe.webhooks.generateTestHeaderString({ payload, secret })

	return POST(
		new NextRequest('http://localhost:3000/api/stripe/webhook', {
			method: 'POST',
			body: payload,
			headers: { 'stripe-signature': signature },
		}),
	)
}

const mockSubscription = (overrides: object = {}) => {
	const subscription = {
		id: 'sub_1',
		status: 'active',
		customer: 'cus_1',
		metadata: { pageSlug: 'alice' },
		cancel_at_period_end: false,
		cancel_at: null,
		current_period_end: PERIOD_END / 1000,
		...overrides,
	}

	vi.spyOn(Stripe.subscriptions, 'retrieve').mockResolvedValue(subscription as never)
}

const annualCheckout = { id: 'cs_1', mode: 'payment', payment_status: 'paid', metadata: { pageSlug: 'alice' } }

beforeEach(() => {
	store.page = createPageMock()
	vi.spyOn(console, 'error').mockImplementation(() => {})
})

describe('Stripe webhook', () => {
	it('should refuse an event with a wrong signature', async () => {
		const response = await sendEvent('checkout.session.completed', annualCheckout, 'whsec_other')

		expect(response.status).toBe(400)
		expect(store.page).toEqual(createPageMock())
	})

	it.each(['checkout.session.completed', 'checkout.session.async_payment_succeeded'])(
		'should give 12 months to the annual plan on "%s"',
		async (type) => {
			const response = await sendEvent(type, annualCheckout)

			expect(response.status).toBe(200)
			expect(store.page).toMatchObject({ isPaid: false, annualPlanEndsAt: PLAN_END })
			expect(revalidateTag).toHaveBeenCalledWith('get-page-by-slug-alice', { expire: 0 })
		},
	)

	it('should not extend the annual plan when Stripe repeats the event', async () => {
		await sendEvent('checkout.session.completed', annualCheckout)
		await sendEvent('checkout.session.completed', annualCheckout)

		expect(store.page?.annualPlanEndsAt).toBe(PLAN_END)
	})

	it('should e-mail the boleto and wait for the payment', async () => {
		vi.spyOn(Stripe.paymentIntents, 'retrieve').mockResolvedValue({
			next_action: { boleto_display_details: { hosted_voucher_url: 'https://example.com/boleto' } },
		} as never)
		const send = vi.spyOn(Resend.emails, 'send').mockResolvedValue({ data: { id: '1' }, error: null } as never)

		await sendEvent('checkout.session.completed', {
			...annualCheckout,
			payment_status: 'unpaid',
			payment_intent: 'pi_1',
			customer_details: { email: 'alice@example.com' },
		})

		expect(send).toHaveBeenCalledWith(expect.objectContaining({ from: 'sender@example.com', to: 'alice@example.com' }))
		expect(store.page?.annualPlanEndsAt).toBeUndefined()
	})

	it.each([
		['active', true],
		['past_due', true],
		['unpaid', false],
		['canceled', false],
	])('should follow the subscription status "%s"', async (status, isPaid) => {
		mockSubscription({ status })

		await sendEvent('customer.subscription.updated', { id: 'sub_1' })

		expect(store.page).toMatchObject({ isPaid, subscriptionId: 'sub_1' })
	})

	it('should save when a canceled subscription ends', async () => {
		mockSubscription({ cancel_at_period_end: true })

		await sendEvent('customer.subscription.updated', { id: 'sub_1' })

		expect(store.page).toMatchObject({ isPaid: true, subscriptionEndedAt: PERIOD_END })
	})

	it('should keep the annual plan when the subscription is deleted', async () => {
		store.page = createPageMock({ isPaid: true, subscriptionId: 'sub_1', annualPlanEndsAt: PLAN_END })
		mockSubscription({ status: 'canceled' })

		await sendEvent('customer.subscription.deleted', { id: 'sub_1' })

		expect(store.page).toMatchObject({ isPaid: false, annualPlanEndsAt: PLAN_END })
	})

	it('should ignore the end of an older subscription', async () => {
		store.page = createPageMock({ isPaid: true, subscriptionId: 'sub_2' })
		mockSubscription({ status: 'canceled' })

		await sendEvent('customer.subscription.deleted', { id: 'sub_1' })

		expect(store.page).toMatchObject({ isPaid: true, subscriptionId: 'sub_2' })
	})

	it('should find the page through the customer when the subscription has no slug', async () => {
		mockSubscription({ metadata: {} })
		vi.spyOn(Stripe.customers, 'retrieve').mockResolvedValue({ metadata: { pageSlug: 'alice' } } as never)

		await sendEvent('customer.subscription.updated', { id: 'sub_1' })

		expect(store.page?.isPaid).toBe(true)
	})

	it('should answer 200 when the page does not exist, so Stripe does not repeat the event', async () => {
		store.page = undefined

		const response = await sendEvent('checkout.session.completed', annualCheckout)

		expect(response.status).toBe(200)
	})
})
