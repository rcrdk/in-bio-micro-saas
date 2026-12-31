'use client'

import 'dayjs/locale/pt-br'

import Link from 'next/link'
import { sendGTMEvent } from '@next/third-parties/google'
import dayjs from 'dayjs'

import type { PageDTO } from '@/dtos/page'
import { useStripe } from '@/hooks/stripe'
import { useTrialDays } from '@/hooks/trial-days'
import { canBuyPlan, hasActivePlan } from '@/utils/page-plan'
import { cn } from '@/utils/tailwind-cn'

type Props = {
	page: Pick<PageDTO, 'slug' | 'isPaid' | 'trialEndsAt' | 'subscriptionEndedAt' | 'annualPlanEndsAt'>
}

const BAR_CLASS_NAME =
	'border-sticky-border bg-sticky-background/85 sm:bg-sticky-background sticky top-0 right-0 left-0 z-10 gap-1 border-b px-6 py-2 text-center text-sm text-balance shadow-xs backdrop-blur-xs select-none sm:py-3 sm:text-base'

const LINK_CLASS_NAME =
	'focus-themed text-accent-green hover:text-accent-green-hover cursor-pointer font-bold transition-colors'

const formatDate = (date?: number | null) => dayjs(date).locale('pt-br').format('DD[ de ]MMMM[ de ]YYYY')

function VisibleUntil({ date }: Readonly<{ date?: number | null }>) {
	return (
		<span>
			Sua página ficará visível para todos até dia <span className="font-bold">{formatDate(date)}</span>.
		</span>
	)
}

export function UpgradeMessage({ page }: Props) {
	const { trialExpired, trialMessage } = useTrialDays(page.trialEndsAt)

	const { createStripePortal } = useStripe()

	const upgradeUrl = `/in/${page.slug}/upgrade`
	const isPaidUntilAnnualEnd = !page.isPaid && hasActivePlan(page)

	function handleCreatePortal() {
		createStripePortal()
		sendGTMEvent({ event: 'click_to_upgrade', slug: page.slug })
	}

	if (isPaidUntilAnnualEnd && !canBuyPlan(page)) return null

	if (isPaidUntilAnnualEnd) {
		return (
			<div className={BAR_CLASS_NAME}>
				<VisibleUntil date={page.annualPlanEndsAt} />{' '}
				<Link href={upgradeUrl} className={LINK_CLASS_NAME}>
					Renove seu plano!
				</Link>
			</div>
		)
	}

	if (page.isPaid && page.subscriptionEndedAt) {
		return (
			<div className={BAR_CLASS_NAME}>
				<VisibleUntil date={page.subscriptionEndedAt} />{' '}
				<button onClick={handleCreatePortal} className={LINK_CLASS_NAME}>
					Renove seu plano!
				</button>
			</div>
		)
	}

	if (page.isPaid) return null

	return (
		<div className={BAR_CLASS_NAME}>
			<span>{trialMessage}</span>{' '}
			<Link
				href={upgradeUrl}
				onClick={() => sendGTMEvent({ event: 'click_to_upgrade' })}
				className={cn(LINK_CLASS_NAME, trialExpired && 'text-red-500 hover:text-red-600')}
			>
				Faça o upgrade agora!
			</Link>
		</div>
	)
}
