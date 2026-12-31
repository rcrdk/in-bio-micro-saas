import { revalidateTag } from 'next/cache'
import { NextResponse, type NextRequest } from 'next/server'
import type StripePackage from 'stripe'

import { sendBoletoEmail } from '@/http/send-boleto-email'
import { syncSubscription } from '@/http/sync-subscription'
import { applyAnnualPlan } from '@/http/update-page-plan'
import { env } from '@/lib/env'
import { Stripe } from '@/lib/stripe'

type HandleCheckoutParams = {
	session: StripePackage.Checkout.Session
	paidAt: number
}

const handleCheckout = async ({ session, paidAt }: Readonly<HandleCheckoutParams>) => {
	if (session.mode === 'subscription') {
		return session.subscription ? syncSubscription(session.subscription.toString()) : undefined
	}

	if (session.payment_status !== 'paid') {
		await sendBoletoEmail(session)
		return
	}

	const slug = session.metadata?.pageSlug

	if (!slug) return

	await applyAnnualPlan({ slug, checkoutId: session.id, paidAt })

	return slug
}

/** Returns the slug of the page that changed. */
const handleEvent = async (event: StripePackage.Event) => {
	switch (event.type) {
		case 'checkout.session.completed':
		case 'checkout.session.async_payment_succeeded':
			return handleCheckout({ session: event.data.object, paidAt: event.created * 1000 })

		case 'customer.subscription.updated':
		case 'customer.subscription.deleted':
			return syncSubscription(event.data.object.id)
	}
}

const getEvent = (body: string, signature: string) => {
	try {
		return Stripe.webhooks.constructEvent(body, signature, env.STRIPE_WEBHOOK_SECRET)
	} catch {
		return null
	}
}

export async function POST(req: NextRequest) {
	const body = await req.text()
	const signature = req.headers.get('stripe-signature')

	const event = signature ? getEvent(body, signature) : null

	if (!event) {
		return new NextResponse('Invalid signature.', { status: 400 })
	}

	try {
		const slug = await handleEvent(event)

		if (slug) revalidateTag(`get-page-by-slug-${slug}`, { expire: 0 })

		return new NextResponse(null, { status: 200 })
	} catch (error) {
		console.error('Stripe webhook error', error)
		return new NextResponse('Internal server error.', { status: 500 })
	}
}
