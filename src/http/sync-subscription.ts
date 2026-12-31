import 'server-only'

import type StripePackage from 'stripe'

import { applySubscription } from '@/http/update-page-plan'
import { Stripe } from '@/lib/stripe'

// "past_due" stays active while Stripe retries the charge.
const ACTIVE_STATUSES: StripePackage.Subscription.Status[] = ['active', 'trialing', 'past_due']

/** Subscriptions created before "subscription_data" was sent have the slug only on the customer. */
const getPageSlug = async (subscription: StripePackage.Subscription) => {
	if (subscription.metadata.pageSlug) return subscription.metadata.pageSlug

	const customer = await Stripe.customers.retrieve(String(subscription.customer))

	return customer.deleted ? undefined : customer.metadata.pageSlug
}

/**
 * Reads the subscription from Stripe instead of trusting the event. Events can arrive out of order, and their format
 * follows the API version of the endpoint, not the version of the SDK.
 */
export async function syncSubscription(subscriptionId: string) {
	const subscription = await Stripe.subscriptions.retrieve(subscriptionId)
	const slug = await getPageSlug(subscription)

	if (!slug) return

	const { status, cancel_at_period_end: isCanceled, current_period_end: periodEnd, cancel_at: cancelAt } = subscription
	const endsAtInSeconds = isCanceled ? periodEnd : cancelAt

	await applySubscription({
		slug,
		subscriptionId,
		isActive: ACTIVE_STATUSES.includes(status),
		endsAt: endsAtInSeconds ? endsAtInSeconds * 1000 : null,
	})

	return slug
}
