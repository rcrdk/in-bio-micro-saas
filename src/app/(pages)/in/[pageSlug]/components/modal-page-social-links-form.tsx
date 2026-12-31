'use client'

import { useEffect, useRef, useState } from 'react'
import { useParams } from 'next/navigation'
import { Facebook, Github, Instagram, Linkedin, Settings, Twitter, Youtube } from 'lucide-react'
import { toast } from 'sonner'

import { updatePageSocialMediaAction } from '@/app/actions/update-page-social-media'
import { Button } from '@/components/ui/button'
import { Dialog } from '@/components/ui/dialog'
import { FormError } from '@/components/ui/form-error'
import { Input } from '@/components/ui/input'
import type { PageDTO } from '@/dtos/page'
import { useFormState } from '@/hooks/form-state'

type Props = Pick<PageDTO, 'socialMedia'>

export function ModalPageSocialLinksForm({ socialMedia }: Props) {
	const formRef = useRef<HTMLFormElement>(null)

	const [open, setOpen] = useState(false)
	const { pageSlug: slug } = useParams()

	function handleToggleModal() {
		setOpen((prev) => !prev)
	}

	const [{ success, message, errors }, handleSubmit, isSubmitting] = useFormState(updatePageSocialMediaAction, {
		onSuccess() {
			handleToggleModal()
		},
		resetStateMessage: true,
	})

	useEffect(() => {
		if (!success && message) {
			toast.error(message, { id: 'save-page-social-media' })
		}
		if (success && message) {
			toast.success(message, { id: 'save-page-social-media' })
		}
	}, [success, message, isSubmitting])

	return (
		<>
			<Button variant="ghost" onClick={handleToggleModal} aria-label="Configurar redes sociais" icon>
				<Settings />
			</Button>

			<Dialog
				title="Suas redes sociais"
				description="Apresente sua redes sociais para as pessoas te acompanharem."
				submmitButton={{
					label: 'Salvar informações',
					loading: isSubmitting,
					onClick: () => formRef.current?.requestSubmit(),
				}}
				open={open}
				onOpenChange={handleToggleModal}
			>
				<form onSubmit={handleSubmit} ref={formRef}>
					<input type="hidden" name="pageSlug" defaultValue={slug} />

					<div className="grid grid-cols-1 gap-2 sm:grid-cols-2 sm:gap-4">
						<div className="relative">
							<Github className="pointer-events-none absolute top-1/2 left-4 -translate-y-1/2" />
							<Input
								placeholder="nome de usuário"
								aria-label="Nome de usuário no GitHub"
								name="github"
								defaultValue={socialMedia.github}
								className="pl-14"
								inputMode="url"
								error={errors?.github}
							/>
							<FormError message={errors?.github} floating />
						</div>

						<div className="relative">
							<Linkedin className="pointer-events-none absolute top-1/2 left-4 -translate-y-1/2" />
							<Input
								placeholder="nome de usuário"
								aria-label="Nome de usuário no LinkedIn"
								name="linkedin"
								defaultValue={socialMedia.linkedin}
								className="pl-14"
								inputMode="url"
								error={errors?.linkedin}
							/>
							<FormError message={errors?.linkedin} floating />
						</div>

						<div className="relative">
							<Twitter className="pointer-events-none absolute top-1/2 left-4 -translate-y-1/2" />
							<Input
								placeholder="nome de usuário"
								aria-label="Nome de usuário no X"
								name="twitter"
								defaultValue={socialMedia.twitter}
								className="pl-14"
								inputMode="url"
								error={errors?.twitter}
							/>
							<FormError message={errors?.twitter} floating />
						</div>

						<div className="relative">
							<Instagram className="pointer-events-none absolute top-1/2 left-4 -translate-y-1/2" />
							<Input
								placeholder="nome de usuário"
								aria-label="Nome de usuário no Instagram"
								name="instagram"
								defaultValue={socialMedia.instagram}
								className="pl-14"
								inputMode="url"
								error={errors?.instagram}
							/>
							<FormError message={errors?.instagram} floating />
						</div>

						<div className="relative">
							<Youtube className="pointer-events-none absolute top-1/2 left-4 -translate-y-1/2" />
							<Input
								placeholder="nome de usuário"
								aria-label="Nome de usuário no YouTube"
								name="youtube"
								defaultValue={socialMedia.youtube}
								className="pl-14"
								inputMode="url"
								error={errors?.youtube}
							/>
							<FormError message={errors?.youtube} floating />
						</div>

						<div className="relative">
							<Facebook className="pointer-events-none absolute top-1/2 left-4 -translate-y-1/2" />
							<Input
								placeholder="nome de usuário"
								aria-label="Nome de usuário no Facebook"
								name="facebook"
								defaultValue={socialMedia.facebook}
								className="pl-14"
								inputMode="url"
								error={errors?.facebook}
							/>
							<FormError message={errors?.facebook} floating />
						</div>
					</div>
				</form>
			</Dialog>
		</>
	)
}
