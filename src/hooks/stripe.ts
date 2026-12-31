import { useEffect, useState } from 'react'
import { loadStripe, type Stripe } from '@stripe/stripe-js'
import { toast } from 'sonner'

import { env } from '@/lib/env'

type CreateStripeCheckout = {
	metadata: unknown
	isSubscription: boolean
}

const postJson = async (url: string, body?: unknown) => {
	const response = await fetch(url, {
		method: 'POST',
		headers: {
			'Content-Type': 'application/json',
		},
		body: JSON.stringify(body),
	})

	if (!response.ok) throw new Error(`Request to ${url} failed with status ${response.status}`)

	return response.json()
}

export function useStripe() {
	const [stripe, setStripe] = useState<Stripe | null>(null)

	useEffect(() => {
		async function loadStripeAsync() {
			try {
				const stripeInstance = await loadStripe(env.NEXT_PUBLIC_STRIPE_PUBLIC_KEY)
				setStripe(stripeInstance)
			} catch (error) {
				console.error(error)
			}
		}

		loadStripeAsync()
	}, [])

	/** Throws on failure. The caller shows the message. */
	async function createStripeCheckout({ metadata, isSubscription }: CreateStripeCheckout) {
		if (!stripe) throw new Error('Stripe is not loaded')

		const { sessionId } = await postJson('/api/stripe/create-checkout', { metadata, isSubscription })
		const { error } = await stripe.redirectToCheckout({ sessionId })

		if (error) throw new Error(error.message)
	}

	async function createStripePortal() {
		try {
			const { url } = await postJson('/api/stripe/create-portal')

			window.location.href = url
		} catch (error) {
			console.error(error)
			toast.error('Ocorreu um erro ao abrir os pagamentos. Tente mais tarde.', { id: 'stripe-portal' })
		}
	}

	return {
		createStripeCheckout,
		createStripePortal,
	}
}
