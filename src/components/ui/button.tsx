import { Loader } from 'lucide-react'

import { cn } from '@/utils/tailwind-cn'

type Props<T extends React.ElementType> = {
	as?: T
	variant?: 'primary' | 'secondary' | 'ghost' | 'tranluscent'
	size?: 'sm' | 'md' | 'lg'
	icon?: boolean | 'rounded'
	loading?: boolean
}

export function Button<T extends React.ElementType = 'button'>({
	as,
	variant = 'primary',
	size = 'md',
	icon = false,
	loading = false,
	...props
}: Props<T> & Omit<React.ComponentPropsWithoutRef<T>, keyof Props<T>>) {
	const Component = as || 'button'

	return (
		<Component
			{...props}
			// eslint-disable-next-line react/no-children-prop
			children={loading ? <Loader className="animate-spin" /> : props.children}
			className={cn(
				'flex shrink-0 cursor-pointer items-center justify-center gap-4 rounded-xl border border-transparent text-center font-bold whitespace-nowrap text-white outline-hidden transition-all select-none',
				'hover:opacity-90',
				'active:scale-95 active:duration-75',
				'disabled:pointer-events-none disabled:opacity-50',

				variant === 'primary' &&
					'bg-accent-purple hover:bg-accent-purple-hover focus-visible:ring-accent-purple/75 focus-visible:ring-offset-background-primary focus-visible:ring-4 focus-visible:ring-offset-1',
				variant === 'secondary' &&
					'bg-button-secondary hover:bg-button-secondary-hover focus-visible:ring-button-secondary-focus focus-visible:ring-offset-background-primary focus-visible:ring-4 focus-visible:ring-offset-[2px]',
				variant === 'ghost' &&
					'border-button-ghost hover:border-button-ghost-hover focus-visible:ring-button-ghost-hover focus-visible:border-button-ghost-focus focus-visible:ring-4',
				variant === 'tranluscent' &&
					'bg-accent-purple/10 text-accent-purple-lighten hover:bg-accent-purple/15 focus-visible:ring-accent-purple-lighten/15 focus-visible:ring-4',

				size === 'sm' && !icon && 'h-10 gap-3 px-4',
				size === 'md' && !icon && 'h-12 px-6',
				size === 'lg' && !icon && 'h-14 px-8 sm:h-16 sm:text-lg',

				size === 'sm' && icon && 'size-10 px-0',
				size === 'md' && icon && 'size-12 px-0',
				size === 'lg' && icon && 'size-16 px-0',

				icon === 'rounded' && 'rounded-full',

				props.className,
			)}
		/>
	)
}
