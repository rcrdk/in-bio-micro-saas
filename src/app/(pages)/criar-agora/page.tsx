import type { Metadata } from 'next'

import { FinishCreateSlugForm } from '@/app/(pages)/criar-agora/components/form'
import { Header } from '@/components/common/header'
import { Container } from '@/components/ui/container'
import { Text } from '@/components/ui/text'
import { trackServerEvent } from '@/lib/mixpanel'
import { getSeoTags } from '@/lib/seo'

type Props = {
	params: Promise<{ slug: string }>
	searchParams: Promise<{ [key: string]: string | string[] | undefined }>
}

export const metadata: Metadata = getSeoTags({
	title: 'Finalize a criação da sua página ProjectInBio',
})

export const instant = false

export default async function CreateNow({ searchParams }: Props) {
	const { slug } = await searchParams

	if (slug) {
		trackServerEvent('page_create_intend', {})
	}

	trackServerEvent('page_view', {
		page: 'create',
		url: '/criar-agora',
	})

	return (
		<>
			<Header hidePageButton />

			<Container className="flex min-h-svh items-center py-24">
				<div className="m-auto flex w-full max-w-xl flex-col gap-4">
					<Text variant="heading-md" className="text-center">
						Finalize a criação da sua página
					</Text>

					<Text variant="body-lg" className="text-center">
						Confirme como ficará seu link e prossiga:
					</Text>

					<FinishCreateSlugForm />

					<Text variant="body-sm" className="mt-12 text-center opacity-65">
						Ao prosseguir você concorda com nossos{' '}
						<a href="/termos-de-uso" target="_blank" className="underline">
							termos de uso
						</a>{' '}
						e{' '}
						<a href="/politica-de-privacidade" target="_blank" className="underline">
							política de privacidade
						</a>
						.
					</Text>
				</div>
			</Container>
		</>
	)
}
