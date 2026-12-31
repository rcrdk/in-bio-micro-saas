import type { Metadata } from 'next'
import { notFound } from 'next/navigation'

import { Hero } from '@/app/(pages)/recursos/[slug]/hero'
import { Faq } from '@/components/common/faq'
import { Footer } from '@/components/common/footer'
import { Header } from '@/components/common/header'
import { Pricing } from '@/components/common/pricing'
import { TrackPageView } from '@/components/common/track-page-view'
import { VideoPresentation } from '@/components/common/video-presentation'
import { getSeoTags } from '@/lib/seo'
import { getTextsBySlug, socialMedias } from '@/utils/get-texts-by-slug'

type Props = {
	params: Promise<{ slug: string }>
	searchParams: Promise<{ [key: string]: string | string[] | undefined }>
}

export function generateStaticParams() {
	return socialMedias.map((item) => ({ slug: `link-na-bio-para-${item}` }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
	const { slug } = await params
	const content = await getTextsBySlug(slug)

	if (!content) {
		return notFound()
	}

	return getSeoTags({
		title: `ProjectInBio: ${content.title}`,
		description: content.description,
		keywords: [],
		canonicalUrlRelative: `/recursos/${slug}`,
	})
}

export default async function Resources({ params, searchParams }: Props) {
	const { slug } = await params

	const content = await getTextsBySlug(slug)

	if (!content) {
		return notFound()
	}

	return (
		<>
			<TrackPageView page="resouces" url={`/recursos/${slug}`} searchParams={searchParams} />

			<Header />

			<Hero title={content.title} description={content.description} slug={slug} />

			<VideoPresentation />
			<Pricing />
			<Faq />
			<Footer />
		</>
	)
}
