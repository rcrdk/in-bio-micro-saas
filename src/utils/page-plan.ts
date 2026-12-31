import dayjs from 'dayjs'

import type { PageDTO } from '@/dtos/page'

const ANNUAL_PLAN_MONTHS = 12
const RENEWAL_WINDOW_DAYS = 30

type PagePlan = Pick<PageDTO, 'isPaid' | 'annualPlanEndsAt'>

const hasActiveAnnualPlan = ({ annualPlanEndsAt }: PagePlan) => !!annualPlanEndsAt && annualPlanEndsAt > Date.now()

export const hasActivePlan = (page: PagePlan) => page.isPaid || hasActiveAnnualPlan(page)

/** Without an active page, only the owner has access, and only to the upgrade screen. */
export const isPageActive = (page: PagePlan & Pick<PageDTO, 'trialEndsAt'>) =>
	hasActivePlan(page) || page.trialEndsAt > Date.now()

/** A second plan is refused, except to renew an annual plan that is about to end. */
export const canBuyPlan = (page: PagePlan) => {
	if (page.isPaid) return false
	if (!hasActiveAnnualPlan(page)) return true

	return dayjs(page.annualPlanEndsAt).diff(dayjs(), 'days', true) <= RENEWAL_WINDOW_DAYS
}

type GetAnnualPlanEndParams = {
	paidAt: number
	currentPlanEndsAt?: number | null
}

/** A renewal starts when the current plan ends, so no paid day is lost. */
export const getAnnualPlanEnd = ({ paidAt, currentPlanEndsAt }: Readonly<GetAnnualPlanEndParams>) =>
	dayjs(Math.max(paidAt, currentPlanEndsAt ?? 0))
		.add(ANNUAL_PLAN_MONTHS, 'months')
		.valueOf()
