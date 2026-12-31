'use client'

import { Share, Share2 } from 'lucide-react'
import { useDeviceOS } from 'react-haiku'
import { toast } from 'sonner'

import { Button } from '@/components/ui/button'
import { env } from '@/lib/env'

type Props = {
	pageSlug: string
	mode: 'sticky-bottom' | 'user-card'
}

export function ShareButton({ pageSlug: slug, mode }: Props) {
	const shareLink = `${env.NEXT_PUBLIC_APP_URL}/in/${slug}`

	const userDevice = useDeviceOS()

	const isIosOrAndroid = ['iOS', 'Android'].includes(userDevice)

	async function handleCopyUrl() {
		try {
			await navigator.clipboard.writeText(shareLink)
			toast.info('O link da página foi copiado para a área de transferência.', { id: 'toast-link' })
		} catch {
			toast.error(`Não foi possível copiar. O link da página é ${shareLink}`, { id: 'toast-link' })
		}
	}

	async function handleShare() {
		if (!isIosOrAndroid || !navigator.share) return handleCopyUrl()

		try {
			await navigator.share({ url: shareLink })
		} catch (error) {
			const isCanceled = error instanceof DOMException && error.name === 'AbortError'

			if (!isCanceled) await handleCopyUrl()
		}
	}

	if (mode === 'sticky-bottom') {
		return (
			<button
				className="border-sticky-border bg-sticky-background/85 sm:bg-sticky-background focus-themed hover:border-button-ghost-hover xs:size-14 pointer-events-auto hidden size-12 shrink-0 cursor-pointer items-center justify-center rounded-xl border shadow-lg backdrop-blur-xs transition-all select-none active:scale-95 active:duration-75 sm:flex"
				onClick={handleShare}
				aria-label="Compartilhar o link"
			>
				{isIosOrAndroid ? <Share /> : <Share2 />}
			</button>
		)
	}

	if (mode === 'user-card') {
		return (
			<Button variant="ghost" onClick={handleShare} className="sm:hidden">
				{isIosOrAndroid ? <Share /> : <Share2 />}
				Compartilhar a página
			</Button>
		)
	}
}
