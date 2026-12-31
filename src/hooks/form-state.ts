import type { FormEvent } from 'react'
import { startTransition as startTransitionFn, useState, useTransition } from 'react'
import { unstable_rethrow } from 'next/navigation'
import { requestFormReset } from 'react-dom'

import { actionsMessages } from '@/utils/actions-messages'

interface FormState {
	success: boolean
	message: string | null
	errors: Record<string, string[]> | null
}

/** A lost connection rejects the action. Without this, the error replaces the whole page. */
const runAction = async (action: (data: FormData) => Promise<FormState>, data: FormData): Promise<FormState> => {
	try {
		return await action(data)
	} catch (error) {
		unstable_rethrow(error)
		console.error(error)

		return { success: false, message: actionsMessages.errors.UNEXPECTED, errors: null }
	}
}

/**
 *
 * @param action set an form action
 * @param options initialState of form, onSuccess callback, resetFormOnSuccess, resetStateMessage for correct toast display
 * @returns
 */
export function useFormState(
	action: (data: FormData) => Promise<FormState>,
	options?: {
		initialState?: FormState
		onSuccess?: () => Promise<void> | void
		resetFormOnSuccess?: boolean
		resetStateMessage?: boolean
	},
) {
	const [isPending, startTransition] = useTransition()

	const [formState, setFormState] = useState(options?.initialState ?? { success: false, message: null, errors: null })

	async function handleSubmit(event: FormEvent<HTMLFormElement>) {
		event.preventDefault()

		const form = event.currentTarget
		const data = new FormData(form)

		startTransition(async () => {
			const state = await runAction(action, data)

			if (state.success && options?.resetFormOnSuccess) {
				startTransitionFn(() => {
					requestFormReset(form)
				})
			}

			if (state.success && options?.onSuccess) {
				await options.onSuccess()
			}

			setFormState(state)

			if (options?.resetStateMessage) {
				setTimeout(() => {
					setFormState((prev) => {
						return {
							...prev,
							message: null,
						}
					})
				}, 500)
			}
		})
	}

	return [formState, handleSubmit, isPending] as const
}
