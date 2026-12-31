import { afterAll, beforeAll, describe, expect, it, vi } from 'vitest'

import { createPageMock } from '@/mocks/page'
import { canBuyPlan, getAnnualPlanEnd, hasActivePlan, isPageActive } from '@/utils/page-plan'

const MOCK_TODAY = new Date('2026-01-15T12:00:00.000Z')
const inDays = (days: number) => MOCK_TODAY.getTime() + days * 24 * 60 * 60 * 1000

beforeAll(() => {
	vi.useFakeTimers()
	vi.setSystemTime(MOCK_TODAY)
})

afterAll(() => {
	vi.useRealTimers()
})

describe('Page plan', () => {
	it.each([
		['active subscription', { isPaid: true }, { active: true, plan: true, buy: false }],
		['trial', { trialEndsAt: inDays(1) }, { active: true, plan: false, buy: true }],
		['expired trial', { trialEndsAt: inDays(-1) }, { active: false, plan: false, buy: true }],
		['annual plan', { annualPlanEndsAt: inDays(31) }, { active: true, plan: true, buy: false }],
		['annual plan about to end', { annualPlanEndsAt: inDays(30) }, { active: true, plan: true, buy: true }],
		['expired annual plan', { annualPlanEndsAt: inDays(-1) }, { active: false, plan: false, buy: true }],
	])('should give the right access with: %s', (_label, overrides, expected) => {
		const page = createPageMock(overrides)

		expect({ active: isPageActive(page), plan: hasActivePlan(page), buy: canBuyPlan(page) }).toEqual(expected)
	})

	it.each([
		['the payment, on a first purchase', null, '2027-01-15T12:00:00.000Z'],
		['the payment, when the old plan has ended', '2025-06-01T12:00:00.000Z', '2027-01-15T12:00:00.000Z'],
		['the end of the current plan, on a renewal', '2026-02-01T12:00:00.000Z', '2027-02-01T12:00:00.000Z'],
	])('should add 12 months to %s', (_label, currentEnd, expected) => {
		const planEnd = getAnnualPlanEnd({
			paidAt: MOCK_TODAY.getTime(),
			currentPlanEndsAt: currentEnd ? new Date(currentEnd).getTime() : null,
		})

		expect(new Date(planEnd).toISOString()).toBe(expected)
	})
})
