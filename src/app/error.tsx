'use client'

import { useEffect } from 'react'

import { Button } from '@/components/ui/button'
import { Container } from '@/components/ui/container'
import { Text } from '@/components/ui/text'

type Props = {
	error: Error & { digest?: string }
	reset: VoidFunction
}

export default function ErrorPage({ error, reset }: Props) {
	useEffect(() => {
		console.error(error)
	}, [error])

	return (
		<Container className="flex min-h-svh flex-col items-center justify-center gap-6 text-center">
			<Text as="h1" variant="heading-md">
				Algo deu errado
			</Text>

			<Text variant="body-lg">Não foi possível carregar esta página. Tente novamente.</Text>

			<Button onClick={reset}>Tentar novamente</Button>
		</Container>
	)
}
