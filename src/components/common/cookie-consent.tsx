'use client'

import { useState, useSyncExternalStore } from 'react'
import Link from 'next/link'
import { GoogleAnalytics, GoogleTagManager } from '@next/third-parties/google'

import { Button } from '@/components/ui/button'
import { Container } from '@/components/ui/container'
import { env } from '@/lib/env'

const STORAGE_KEY = '@INBIO:cookie-consent-1.0.0'

const hasAnalytics = !!(env.NEXT_PUBLIC_GOOGLE_ANALYTICS || env.NEXT_PUBLIC_GOOGLE_TAG_MANAGER)

type Consent = 'accepted' | 'rejected'

const isConsent = (value: string | null): value is Consent => value === 'accepted' || value === 'rejected'

const subscribe = () => () => undefined

const getSavedConsent = () => {
	const savedConsent = localStorage.getItem(STORAGE_KEY)

	return isConsent(savedConsent) ? savedConsent : 'pending'
}

const getServerConsent = () => 'loading' as const

function Analytics() {
	if (process.env.NODE_ENV !== 'production') return null

	return (
		<>
			{env.NEXT_PUBLIC_GOOGLE_ANALYTICS && <GoogleAnalytics gaId={env.NEXT_PUBLIC_GOOGLE_ANALYTICS} />}

			{env.NEXT_PUBLIC_GOOGLE_TAG_MANAGER && <GoogleTagManager gtmId={env.NEXT_PUBLIC_GOOGLE_TAG_MANAGER} />}
		</>
	)
}

export function CookieConsent() {
	const savedConsent = useSyncExternalStore(subscribe, getSavedConsent, getServerConsent)
	const [choice, setChoice] = useState<Consent | null>(null)
	const consent = choice ?? savedConsent

	function handleChoice(newChoice: Consent) {
		localStorage.setItem(STORAGE_KEY, newChoice)
		setChoice(newChoice)
	}

	if (!hasAnalytics) return null
	if (consent === 'accepted') return <Analytics />
	if (consent !== 'pending') return null

	return (
		<section
			aria-label="Aviso de cookies"
			className="pointer-events-none fixed right-0 bottom-4 left-0 z-[97] sm:bottom-8"
		>
			<Container>
				<div className="border-border-secondary xs:px-8 xs:py-5 pointer-events-auto mx-auto flex max-w-[1100px] flex-col items-center gap-4 rounded-xl border bg-black px-6 py-4 shadow-lg sm:flex-row sm:gap-8">
					<p className="xs:text-base grow text-center text-sm text-pretty sm:text-left">
						Usamos cookies do Google para medir o uso do site. Eles só são ativados se você aceitar. Veja a{' '}
						<Link href="/politica-de-privacidade" className="underline">
							política de privacidade
						</Link>
						.
					</p>

					<div className="flex w-full shrink-0 justify-center gap-2 sm:w-auto">
						<Button variant="ghost" type="button" onClick={() => handleChoice('rejected')}>
							Recusar
						</Button>

						<Button variant="ghost" type="button" onClick={() => handleChoice('accepted')}>
							Aceitar
						</Button>
					</div>
				</div>
			</Container>
		</section>
	)
}
