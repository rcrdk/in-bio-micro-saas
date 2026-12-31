'use client'

import { animated, useSpring } from '@react-spring/web'

import { CreateSlugForm } from '@/app/(pages)/crie-sua-pagina/components/form'
import { ProjectCardDemo } from '@/app/(pages)/crie-sua-pagina/components/project-card-demo'
import { TotalVisitsDemo } from '@/app/(pages)/crie-sua-pagina/components/total-visits-demo'
import { UserCardDemo } from '@/app/(pages)/crie-sua-pagina/components/user-card-demo'
import { Container } from '@/components/ui/container'
import { Text } from '@/components/ui/text'

const calc = (x: number, y: number) => [x - window.innerWidth / 2, y - window.innerHeight / 2]
const translationOne = (x: number, y: number) => `translate3d(${x / 30}px,${y / 30}px,0)`
const translationTwo = (x: number, y: number) => `translate3d(${x / -30}px,${y / -30}px,0)`
const translationThree = (x: number, y: number) => `translate3d(${x / -5}px,${y / -5}px,0)`

export function Hero() {
	const [parallaxProps, setTranslate] = useSpring(() => ({
		xy: [0, 0],
		config: { mass: 10, tension: 550, friction: 140 },
	}))

	function onMouseParallax(event: React.MouseEvent<HTMLDivElement>) {
		const { clientX: x, clientY: y } = event
		setTranslate({ xy: calc(x, y) })
	}

	const Animated = animated('div')

	return (
		<Container>
			<div className="flex flex-col items-center text-center lg:flex-row lg:text-left" onMouseMove={onMouseParallax}>
				<div className="flex flex-col gap-4 pt-32 pb-32 lg:pt-40 lg:pr-10 lg:pb-16">
					<Text variant="heading-lg" as="h1">
						Seus projetos e redes sociais em um único link
					</Text>

					<Text variant="body-lg" as="h2">
						Crie sua própria página de projetos e compartilhe eles com o mundo. Acompanhe o engajamento com Analytics de
						cliques.
					</Text>

					<div className="mt-8 flex w-full flex-col items-center gap-2 self-center sm:max-w-[500px] lg:mt-16 lg:max-w-full">
						<CreateSlugForm />
					</div>
				</div>

				<div className="pointer-events-none relative z-1 mb-24 flex w-full max-w-(--breakpoint-md) items-center justify-center text-left select-none sm:mb-32 lg:my-32 lg:max-w-none lg:min-w-[530px]">
					<div className="origin-right-bottom absolute -right-6 bottom-0 z-3 translate-y-1/2 scale-90 sm:right-0 sm:scale-100">
						<Animated style={{ transform: parallaxProps.xy.to(translationTwo) }}>
							<TotalVisitsDemo />
						</Animated>
					</div>

					<div className="relative z-2 w-full scale-95 sm:w-auto sm:scale-100">
						<Animated style={{ transform: parallaxProps.xy.to(translationOne) }}>
							<UserCardDemo />
						</Animated>
					</div>

					<div className="absolute top-1/2 left-1/2 -z-10 w-[600px] -translate-x-1/2 -translate-y-1/2 translate-z-0">
						<Animated style={{ transform: parallaxProps.xy.to(translationThree) }}>
							<div className="bg-accent-purple aspect-square translate-0 translate-z-0 rounded-full opacity-60 mix-blend-lighten blur-[580px] backface-hidden" />
						</Animated>
					</div>

					<div className="absolute -top-16 -left-16 z-1 origin-top-left scale-90 sm:-top-10 sm:left-0 sm:scale-100">
						<Animated style={{ transform: parallaxProps.xy.to(translationTwo) }}>
							<div className="flex flex-col gap-3 sm:gap-6">
								<div className="ml-14">
									<ProjectCardDemo variant="1" />
								</div>

								<ProjectCardDemo variant="2" />
							</div>
						</Animated>
					</div>
				</div>
			</div>
		</Container>
	)
}
