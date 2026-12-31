import type { Metadata } from 'next'
import { notFound, redirect } from 'next/navigation'
import { after, connection } from 'next/server'

import { CreateProjectButton } from '@/app/(pages)/in/[pageSlug]/components/create-project-button'
import { ProjectCard } from '@/app/(pages)/in/[pageSlug]/components/project-card'
import { ShareButton } from '@/app/(pages)/in/[pageSlug]/components/share-button'
import { TotalVisits } from '@/app/(pages)/in/[pageSlug]/components/total-visits'
import { UpgradeMessage } from '@/app/(pages)/in/[pageSlug]/components/upgrade-message'
import { UserCard } from '@/app/(pages)/in/[pageSlug]/components/user-card'
import { UserControls } from '@/app/(pages)/in/[pageSlug]/components/user-controls'
import { Container } from '@/components/ui/container'
import { getPageBySlug } from '@/http/get-page-by-slug'
import { getProjects } from '@/http/get-projects'
import { increasePageVisits } from '@/http/increase-page-visits'
import { auth } from '@/lib/auth'
import { env } from '@/lib/env'
import { getDownloadUrlFromPath } from '@/lib/firebase'
import { getHeadersData } from '@/lib/headers-data'
import { trackServerEvent } from '@/lib/mixpanel'
import { getSeoTags } from '@/lib/seo'
import { hasActivePlan, isPageActive } from '@/utils/page-plan'

type Props = {
	params: Promise<{ pageSlug: string }>
	searchParams: Promise<{ [key: string]: string | string[] | undefined }>
}

/** Everything here depends on the request, so a navigation waits for it. */
export const instant = false

export async function generateMetadata({ params }: Props): Promise<Metadata> {
	const { pageSlug: slug } = await params
	const data = await getPageBySlug(slug)

	if (!data) {
		return notFound()
	}

	// The plan check reads the current time.
	await connection()

	if (!isPageActive(data)) {
		return getSeoTags({
			title: 'Página indisponível na ProjectInBio',
			extraTags: { robots: { index: false } },
		})
	}

	return getSeoTags({
		title: `${data.name} - Perfil na ProjectInBio`,
		description: data.description,
		keywords: [],
		canonicalUrlRelative: `/in/${slug}`,
	})
}

export default async function Page({ params }: Props) {
	const { pageSlug: slug } = await params

	const data = await getPageBySlug(slug)

	if (!data) {
		return notFound()
	}

	// The plan check reads the current time.
	await connection()

	const session = await auth()

	const isPageOwner = data.userId === session?.user?.id

	if (!isPageActive(data)) {
		return isPageOwner ? redirect(`/in/${slug}/upgrade`) : notFound()
	}

	const [projects, { isBot }] = await Promise.all([getProjects(slug), getHeadersData()])

	const isVisit = !isPageOwner && !isBot

	if (isVisit) {
		after(() => increasePageVisits(slug))
	}

	trackServerEvent('page_view', {
		page: 'page',
		page_owner: isPageOwner,
		url: `/in/${slug}`,
	})

	const canCreateProjects = isPageOwner && projects.length < env.NEXT_PUBLIC_MAX_PROJECTS

	return (
		<div className="flex min-h-svh flex-col">
			{isPageOwner && <UpgradeMessage page={data} />}

			<Container className="grow">
				<div className="flex flex-col gap-6 pt-6 sm:gap-10 sm:pt-10 lg:flex-row lg:items-start">
					<div className="flex justify-center">
						<UserCard data={data} isOwner={isPageOwner} />
					</div>

					<div className="grid w-full grow gap-4 md:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
						{projects.map(async (project) => (
							<ProjectCard
								key={project.id}
								data={project}
								image={await getDownloadUrlFromPath(project.imagePath)}
								isOwner={isPageOwner}
							/>
						))}

						{canCreateProjects && <CreateProjectButton />}
					</div>
				</div>
			</Container>

			{isPageOwner && (
				<div className="from-background-primary/0 to-background-primary pointer-events-none sticky bottom-0 flex items-center justify-center gap-2 bg-gradient-to-b px-6 pt-6 pb-6 sm:pt-10 lg:pl-[388px]">
					<TotalVisits counter={data.totalVisits} slug={slug} />

					<UserControls isPaid={hasActivePlan(data)} />
					<ShareButton mode="sticky-bottom" pageSlug={slug} />
				</div>
			)}
		</div>
	)
}
