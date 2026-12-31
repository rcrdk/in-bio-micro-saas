import type { Metadata } from 'next'

import { Hero } from '@/app/(pages)/(home)/components/hero'
import { Faq } from '@/components/common/faq'
import { Footer } from '@/components/common/footer'
import { Header } from '@/components/common/header'
import { Pricing } from '@/components/common/pricing'
import { TrackPageView } from '@/components/common/track-page-view'
import { VideoPresentation } from '@/components/common/video-presentation'
import { getSeoTags } from '@/lib/seo'

type Props = {
	params: Promise<{ slug: string }>
	searchParams: Promise<{ [key: string]: string | string[] | undefined }>
}

export const metadata: Metadata = getSeoTags({
	title: 'ProjectInBio: Crie Seu Portfólio e Links em Minutos',
	description:
		'Mostre seu trabalho de forma profissional e simplifique sua presença online com uma plataforma fácil e personalizável.',
	keywords: ['ProjectInBio', 'bio', 'projetos', 'redes sociais', 'link', 'página', 'profissional'],
	canonicalUrlRelative: '/',
})

export default function Home({ searchParams }: Props) {
	return (
		<>
			<TrackPageView page="home" url="/" searchParams={searchParams} />

			<Header />
			<Hero />
			<VideoPresentation />
			<Pricing />
			<Faq />
			<Footer />
		</>
	)
}
