import { useState } from 'react'
import Image from 'next/image'
import { ImageIcon, Upload, User } from 'lucide-react'

import { FormError } from '@/components/ui/form-error'
import { ACCEPTED_IMAGE_TYPES, IMAGE_MESSAGES, MAX_IMAGE_SIZE } from '@/utils/image-limits'
import { cn } from '@/utils/tailwind-cn'

type Props = {
	mode: 'project' | 'user'
	currentImage?: string
	error?: string[] | string
}

const getFileError = (file: File) => {
	if (!ACCEPTED_IMAGE_TYPES.includes(file.type)) return IMAGE_MESSAGES.INVALID_TYPE
	if (file.size > MAX_IMAGE_SIZE) return IMAGE_MESSAGES.TOO_LARGE

	return null
}

export function FormImage({ mode, currentImage, error }: Props) {
	const [fileError, setFileError] = useState<string | null>(null)
	const [selectedImage, setSelectedImage] = useState<string | null>(null)

	async function handleImageInput(e: React.ChangeEvent<HTMLInputElement>) {
		const file = e.target.files?.[0]
		const currentError = file ? getFileError(file) : null

		setFileError(currentError)

		if (currentError) {
			e.target.value = ''
			setSelectedImage(null)
			return
		}

		if (file) {
			const render = new FileReader()
			render.readAsDataURL(file)

			render.onload = () => {
				const output = render.result?.toString() ?? null
				setSelectedImage(output)
			}
		} else {
			setSelectedImage(null)
		}
	}

	return (
		<div className="flex flex-col items-center gap-3">
			<label
				htmlFor="formFileInput"
				className={cn(
					'bg-image-background border-image-background hover:border-border-secondary flex size-40 shrink-0 cursor-pointer overflow-hidden border transition-colors',
					mode === 'user' ? 'rounded-full' : 'rounded-xl',
				)}
			>
				{selectedImage && (
					<Image src={selectedImage} width={500} height={500} alt="" className="size-full object-cover object-center" />
				)}

				{!selectedImage && currentImage && (
					<Image src={currentImage} width={500} height={500} alt="" className="size-full object-cover object-center" />
				)}

				{!selectedImage && !currentImage && (
					<span className="flex size-full items-center justify-center">
						{mode === 'user' && <User className="size-10 opacity-30" />}
						{mode === 'project' && <ImageIcon className="size-10 opacity-30" />}
					</span>
				)}
			</label>

			<label
				className="flex cursor-pointer items-center gap-2 text-sm text-white hover:underline"
				htmlFor="formFileInput"
			>
				<Upload className="size-4" />
				{selectedImage || currentImage ? 'Alterar imagem' : 'Adicionar imagem'}
			</label>

			<input
				type="file"
				name="file"
				id="formFileInput"
				accept={ACCEPTED_IMAGE_TYPES.join(',')}
				onChange={handleImageInput}
				className="hidden"
			/>

			<div className="max-w-40 text-center">
				<FormError message={fileError ?? error} static />
			</div>
		</div>
	)
}
