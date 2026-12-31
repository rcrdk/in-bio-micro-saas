import Link from 'next/link'

import { Button } from '@/components/ui/button'
import { Container } from '@/components/ui/container'
import { Text } from '@/components/ui/text'

export default function NotFound() {
	return (
		<Container className="flex min-h-svh flex-col items-center justify-center gap-6 text-center">
			<Text as="h1" variant="heading-md">
				Página não encontrada
			</Text>

			<Text variant="body-lg">O endereço não existe ou a página não está mais disponível.</Text>

			<Button as={Link} href="/">
				Voltar ao início
			</Button>
		</Container>
	)
}
