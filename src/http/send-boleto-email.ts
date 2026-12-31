import 'server-only'

import type StripePackage from 'stripe'

import { env } from '@/lib/env'
import { Resend } from '@/lib/resend'
import { Stripe } from '@/lib/stripe'

/** Throws when the e-mail fails, so Stripe sends the event again. */
export async function sendBoletoEmail(session: StripePackage.Checkout.Session) {
	const userEmail = session.customer_details?.email

	if (!session.payment_intent || !userEmail) return

	const paymentIntent = await Stripe.paymentIntents.retrieve(session.payment_intent.toString())
	const voucherUrl = paymentIntent.next_action?.boleto_display_details?.hosted_voucher_url

	if (!voucherUrl) return

	const { error } = await Resend.emails.send({
		from: env.RESEND_FROM_EMAIL,
		to: userEmail,
		subject: 'Seu boleto para pagamento',
		text: `Aqui está o seu boleto: ${voucherUrl}`,
	})

	if (error) throw new Error(`Failed to send boleto e-mail: ${error.name}`)
}
