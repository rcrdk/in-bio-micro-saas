import { cn } from '@/utils/tailwind-cn'

interface Props<T extends React.ElementType> {
	as?: T
	variant?:
		| 'heading-xl'
		| 'heading-lg'
		| 'heading-md'
		| 'heading-sm'
		| 'heading-xs'
		| 'body-lg'
		| 'body-md'
		| 'body-sm'
		| 'card-title'
		| 'label'
}

export function Text<T extends React.ElementType = 'p'>({
	as,
	variant = 'body-md',
	...props
}: Props<T> & Omit<React.ComponentPropsWithoutRef<T>, keyof Props<T>>) {
	const Component = as || 'p'

	return (
		<Component
			{...props}
			className={cn(
				'text-balance',
				variant === 'heading-xl' &&
					'xs:text-5xl text-4xl leading-tight font-bold text-white sm:text-6xl md:text-7xl lg:leading-[1.15] xl:text-8xl',
				variant === 'heading-lg' && 'xs:text-4xl text-3xl leading-snug font-bold text-white md:text-5xl',
				variant === 'heading-md' && 'xs:text-3xl text-2xl leading-tight font-bold text-white md:text-4xl',
				variant === 'heading-sm' && 'text-lg leading-snug font-bold text-white sm:text-xl',
				variant === 'heading-xs' && 'text-base leading-snug font-bold text-white',
				variant === 'body-lg' && 'xs:text-lg text-content-body text-base leading-snug font-normal md:text-xl',
				variant === 'body-md' && 'text-content-body text-base leading-normal font-normal',
				variant === 'body-sm' && 'text-content-body text-xs leading-relaxed font-normal',
				variant === 'label' && 'text-sm leading-normal font-bold text-white',
				variant === 'card-title' && 'text-3xl leading-tight font-bold text-white',
				props.className,
			)}
		/>
	)
}
